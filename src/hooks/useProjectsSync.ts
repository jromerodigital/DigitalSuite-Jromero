import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FALLBACK_PROJECTS,
  normalizeApiProjects,
} from '../data/fallbackProjects';
import {
  CachedHubPayload,
  DataSourceMode,
  Project,
  SheetsApiResponse,
  SyncStatus,
} from '../types/project';

const CACHE_STORAGE_KEY = 'jr_digital_stack_hub_cache_v2';

function isConfiguredApiUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.includes('REEMPLAZAR_CON_TU_DEPLOYMENT_ID')) return false;
  return /^https?:\/\//i.test(trimmed);
}

function readLocalCache(): CachedHubPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedHubPayload;
    if (Array.isArray(parsed?.projects) && parsed.projects.length > 0) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeLocalCache(payload: CachedHubPayload): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignorar errores de cuota de almacenamiento local
  }
}

export function useProjectsSync() {
  const apiUrl = import.meta.env.VITE_APPS_SCRIPT_URL;
  const hasLiveEndpoint = isConfiguredApiUrl(apiUrl);
  const syncIntervalMs = Number(import.meta.env.VITE_SYNC_INTERVAL_MS) || 300_000;

  // Inicialización instantánea Stale-While-Revalidate desde localStorage o catálogo base
  const [initialCache] = useState<CachedHubPayload | null>(() => readLocalCache());

  const [projects, setProjects] = useState<Project[]>(
    () => initialCache?.projects ?? FALLBACK_PROJECTS
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<string>(
    () => initialCache?.syncedAt ?? new Date().toISOString()
  );
  const [sourceMode, setSourceMode] = useState<DataSourceMode>(() => {
    if (initialCache?.source) return initialCache.source;
    return hasLiveEndpoint ? 'cache' : 'seed';
  });
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const resetTimerRef = useRef<number | null>(null);

  const scheduleIdleReset = useCallback((nextState: 'updated' | 'error') => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    setSyncStatus(nextState);
    resetTimerRef.current = window.setTimeout(() => {
      setSyncStatus('idle');
    }, 2600);
  }, []);

  const revalidate = useCallback(
    async (options?: { manual?: boolean }) => {
      const isManual = Boolean(options?.manual);
      setSyncStatus('syncing');
      setErrorMessage(null);

      const startedAt = Date.now();

      try {
        if (hasLiveEndpoint) {
          const separator = apiUrl.includes('?') ? '&' : '?';
          const endpoint = isManual
            ? `${apiUrl}${separator}nocache=1&t=${Date.now()}`
            : apiUrl;

          const response = await fetch(endpoint, {
            method: 'GET',
            headers: { Accept: 'application/json' },
            redirect: 'follow',
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status} al consultar Google Apps Script.`);
          }

          const json = (await response.json()) as SheetsApiResponse | Project[];
          const rawList = Array.isArray(json)
            ? json
            : Array.isArray(json?.data)
              ? json.data
              : null;

          if (!rawList) {
            throw new Error(
              (!Array.isArray(json) && json?.error) ||
                'Formato de respuesta no reconocido desde Google Sheets.'
            );
          }

          const normalized = normalizeApiProjects(rawList);
          const syncedAt =
            (!Array.isArray(json) && json?.meta?.syncedAt) || new Date().toISOString();

          // Garantiza retroalimentación visual fluida al sincronizar manualmente
          if (isManual) {
            const elapsed = Date.now() - startedAt;
            if (elapsed < 550) {
              await new Promise((resolve) => setTimeout(resolve, 550 - elapsed));
            }
          }

          // Si la hoja aún está vacía (solo cabeceras), conserva el catálogo inicial preconfigurado
          const effectiveProjects = normalized.length > 0 ? normalized : FALLBACK_PROJECTS;

          setProjects(effectiveProjects);
          setLastSyncedAt(syncedAt);
          setSourceMode(normalized.length > 0 ? 'live' : 'seed');
          writeLocalCache({
            projects: effectiveProjects,
            syncedAt,
            source: normalized.length > 0 ? 'live' : 'seed',
          });
          scheduleIdleReset('updated');
          return;
        }

        // Modo pre-despliegue (.env aún sin URL): simula revalidación local manteniendo persistencia SWR
        await new Promise((resolve) => setTimeout(resolve, isManual ? 650 : 320));
        const nowIso = new Date().toISOString();

        setProjects((prev) => {
          const refreshed = prev.map((proj) => {
            if (proj.Estado === 'Mantenimiento') return proj;
            const last = proj.Metricas[proj.Metricas.length - 1] ?? 90;
            const delta = Math.round((Math.random() - 0.46) * 4);
            const nextVal = Math.min(99, Math.max(60, last + delta));
            const nextSeries = [...proj.Metricas.slice(1), nextVal];
            return { ...proj, Metricas: nextSeries };
          });
          writeLocalCache({
            projects: refreshed,
            syncedAt: nowIso,
            source: 'seed',
          });
          return refreshed;
        });

        setLastSyncedAt(nowIso);
        setSourceMode('seed');
        scheduleIdleReset('updated');
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'No fue posible conectar con Google Sheets.';
        setErrorMessage(message);
        scheduleIdleReset('error');
      }
    },
    [apiUrl, hasLiveEndpoint, scheduleIdleReset]
  );

  // Revalidación silenciosa al montar + refresco periódico
  useEffect(() => {
    revalidate({ manual: false });
    const interval = window.setInterval(() => {
      revalidate({ manual: false });
    }, syncIntervalMs);

    return () => {
      window.clearInterval(interval);
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, [revalidate, syncIntervalMs]);

  // Pulso sutil de actividad cada 6.5s para mantener vivos los sparklines 24h de servicios activos
  useEffect(() => {
    const liveTicker = window.setInterval(() => {
      setProjects((current) =>
        current.map((proj) => {
          if (proj.Estado === 'Mantenimiento') return proj;
          const tail = proj.Metricas[proj.Metricas.length - 1] ?? 88;
          const drift = Math.round((Math.random() - 0.48) * 3);
          const bounded = Math.min(99, Math.max(58, tail + drift));
          if (bounded === tail) return proj;
          return {
            ...proj,
            Metricas: [...proj.Metricas.slice(1), bounded],
          };
        })
      );
    }, 6500);

    return () => window.clearInterval(liveTicker);
  }, []);

  return {
    projects,
    syncStatus,
    lastSyncedAt,
    sourceMode,
    hasLiveEndpoint,
    errorMessage,
    syncNow: () => revalidate({ manual: true }),
  };
}
