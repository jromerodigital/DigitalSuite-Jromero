export type ProjectStatus = 'Activo' | 'Beta' | 'Mantenimiento';

export interface Project {
  ID: string;
  Nombre: string;
  Slug: string;
  Categoria: string;
  Descripcion: string;
  Stack: string[];
  URL_Railway: string;
  Estado: ProjectStatus;
  Orden: number;
  Metricas: number[];
}

export type SyncStatus = 'idle' | 'syncing' | 'updated' | 'error';

export type DataSourceMode = 'live' | 'cache' | 'seed';

export interface SheetsApiResponse {
  ok: boolean;
  meta?: {
    hub?: string;
    source?: string;
    total?: number;
    syncedAt?: string;
  };
  data?: RawProjectRecord[];
  error?: string;
}

export interface RawProjectRecord {
  ID?: string | number;
  Nombre?: string;
  Slug?: string;
  Categoria?: string;
  Descripcion?: string;
  Stack?: string[] | string;
  URL_Railway?: string;
  Estado?: string;
  Orden?: number | string;
  Metricas?: number[] | string;
}

export interface CachedHubPayload {
  projects: Project[];
  syncedAt: string;
  source: DataSourceMode;
}

export type ThemeMode = 'dark' | 'light';
