import { Project, ProjectStatus, RawProjectRecord } from '../types/project';

export const FALLBACK_PROJECTS: Project[] = [
  {
    ID: 'JR-001',
    Nombre: 'TeComparoCasa',
    Slug: 'tecomparocasa',
    Categoria: 'Simuladores Financieros',
    Descripcion:
      'Comparativo interactivo de fondos colectivos frente a créditos hipotecarios tradicionales para toma de decisiones inmobiliarias.',
    Stack: ['React', 'Simulador Financiero', 'Railway'],
    URL_Railway: 'https://tecomparocasa-production.up.railway.app/',
    Estado: 'Activo',
    Orden: 1,
    Metricas: [84, 86, 85, 88, 90, 92, 91, 94, 93, 95, 94, 96, 95, 93, 92, 95, 97, 98, 96, 97, 95, 97, 98, 99],
  },
  {
    ID: 'JR-002',
    Nombre: 'Resultados Fonbienesa',
    Slug: 'resultados-fonbienesa',
    Categoria: 'Analítica Comercial',
    Descripcion:
      'Análisis comercial de Fonbienes, estadísticas de adjudicación y análisis comparativo frente a la competencia en el rubro inmobiliario.',
    Stack: ['Analítica Comercial', 'BI Inmobiliario', 'GitHub Pages'],
    URL_Railway: 'https://jromerodigital.github.io/ResultadoFonBienespe/',
    Estado: 'Activo',
    Orden: 2,
    Metricas: [80, 82, 84, 83, 86, 88, 87, 90, 92, 91, 93, 94, 92, 91, 93, 95, 94, 96, 95, 96, 97, 96, 98, 98],
  },
  {
    ID: 'JR-003',
    Nombre: 'Evaluador FBI',
    Slug: 'evaluador-fbi',
    Categoria: 'Calificación & Ventas',
    Descripcion:
      'Evaluación en tiempo real a clientes para su incorporación como asociados de Fonbienes con motor de precalificación inmediata.',
    Stack: ['Scoring en Tiempo Real', 'Precalificación', 'Web App'],
    URL_Railway: 'https://jromerodigital.github.io/EvaluadorFB/',
    Estado: 'Activo',
    Orden: 3,
    Metricas: [78, 81, 83, 85, 84, 87, 89, 91, 90, 93, 92, 94, 93, 95, 94, 96, 95, 97, 96, 95, 97, 98, 97, 99],
  },
  {
    ID: 'JR-004',
    Nombre: 'Proforma FBI',
    Slug: 'proforma-fbi',
    Categoria: 'Herramientas Comerciales',
    Descripcion:
      'Generador de proforma digital de inmuebles de Fonbienes con estructuración clara de cuotas, plazos y planes de adquisición.',
    Stack: ['Cotizador Digital', 'Inmobiliario', 'Railway'],
    URL_Railway: 'https://proformacasa-fbp.up.railway.app/',
    Estado: 'Activo',
    Orden: 4,
    Metricas: [82, 84, 83, 86, 88, 89, 91, 90, 92, 94, 93, 95, 94, 92, 94, 96, 95, 97, 96, 98, 97, 98, 99, 98],
  },
  {
    ID: 'JR-005',
    Nombre: 'Seguimiento Atix',
    Slug: 'seguimiento-atix',
    Categoria: 'Herramientas Comerciales',
    Descripcion: 'Dashboard de seguimiento de Atix.',
    Stack: ['Dashboard', 'Atix'],
    URL_Railway: 'https://jromerodigital.github.io/Seguimiento-Atix/',
    Estado: 'Activo',
    Orden: 5,
    Metricas: [82, 84, 83, 86, 88, 89, 91, 90, 92, 94, 93, 95, 94, 92, 94, 96, 95, 97, 96, 98, 97, 98, 99, 98],
  },
];

export function generateDeterministicMetrics(seedText: string, count = 24): number[] {
  let hash = 2166136261;
  const clean = seedText || 'jr-digital-stack';
  for (let i = 0; i < clean.length; i++) {
    hash ^= clean.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const series: number[] = [];
  let state = Math.abs(hash) || 98765;
  for (let i = 0; i < count; i++) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    const wave = Math.sin((i / count) * Math.PI * 2.4 + (hash % 5)) * 13;
    const jitter = (state / 4294967296 - 0.5) * 16;
    const val = Math.round(Math.min(99, Math.max(45, 78 + wave + jitter)));
    series.push(val);
  }
  return series;
}

function normalizeStatus(raw?: string): ProjectStatus {
  const clean = String(raw || '').trim().toLowerCase();
  if (clean === 'beta' || clean === 'staging' || clean === 'preview') return 'Beta';
  if (clean === 'mantenimiento' || clean === 'maintenance' || clean === 'paused') return 'Mantenimiento';
  return 'Activo';
}

function normalizeStack(raw?: string[] | string): string[] {
  if (Array.isArray(raw)) {
    const clean = raw.map((item) => String(item).trim()).filter(Boolean);
    return clean.length ? clean : ['Producción'];
  }
  if (typeof raw === 'string' && raw.trim()) {
    const str = raw.trim();
    if (str.startsWith('[') && str.endsWith(']')) {
      try {
        const parsed = JSON.parse(str);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      } catch {
        // continúa por split
      }
    }
    return str
      .split(/[,|]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return ['Producción'];
}

function normalizeMetrics(raw: number[] | string | undefined, slug: string): number[] {
  if (Array.isArray(raw) && raw.length >= 6) {
    const nums = raw.map(Number).filter((n) => Number.isFinite(n));
    if (nums.length >= 6) return fitLength(nums, 24);
  }
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = raw.trim().startsWith('[')
        ? JSON.parse(raw.trim())
        : raw.split(',').map((n) => Number(n.trim()));
      if (Array.isArray(parsed)) {
        const nums = parsed.map(Number).filter((n) => Number.isFinite(n));
        if (nums.length >= 6) return fitLength(nums, 24);
      }
    } catch {
      // fallback determinista
    }
  }
  return generateDeterministicMetrics(slug, 24);
}

function fitLength(arr: number[], length: number): number[] {
  if (arr.length === length) return arr;
  if (arr.length > length) return arr.slice(arr.length - length);
  const copy = [...arr];
  while (copy.length < length) {
    copy.push(arr[copy.length % arr.length]);
  }
  return copy;
}

export function normalizeApiProjects(records: RawProjectRecord[]): Project[] {
  return records
    .map((item, idx): Project | null => {
      const nombre = String(item.Nombre || '').trim();
      const rawUrl = String(item.URL_Railway || '').trim();
      if (!nombre && !rawUrl) return null;

      const slug =
        String(item.Slug || nombre)
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '') || `proyecto-${idx + 1}`;

      const url = rawUrl
        ? /^https?:\/\//i.test(rawUrl)
          ? rawUrl
          : `https://${rawUrl}`
        : 'https://railway.app';

      const parsedOrder = Number(item.Orden);

      return {
        ID: String(item.ID || `JR-${String(idx + 1).padStart(3, '0')}`),
        Nombre: nombre || slug,
        Slug: slug,
        Categoria: String(item.Categoria || 'Sistemas Core').trim(),
        Descripcion: String(
          item.Descripcion || 'Aplicación productiva del ecosistema digital de Jorge Romero.'
        ).trim(),
        Stack: normalizeStack(item.Stack),
        URL_Railway: url,
        Estado: normalizeStatus(item.Estado),
        Orden: Number.isFinite(parsedOrder) && item.Orden !== '' ? parsedOrder : idx + 1,
        Metricas: normalizeMetrics(item.Metricas, slug),
      };
    })
    .filter((p): p is Project => p !== null)
    .sort((a, b) => (a.Orden !== b.Orden ? a.Orden - b.Orden : a.Nombre.localeCompare(b.Nombre)));
}
