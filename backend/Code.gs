/**
 * ============================================================================
 * JORGE ROMERO — DIGITAL STACK HUB
 * Google Apps Script: Creador de Columnas + Carga de Proyectos + Backend REST
 * ============================================================================
 */

const CONFIG = {
  SHEET_NAME: 'Proyectos',
  CACHE_KEY: 'JR_DIGITAL_STACK_HUB_V1',
  CACHE_TTL_SECONDS: 90,
  DEFAULT_STATUS: 'Activo',
  HEADERS: [
    'ID',
    'Nombre',
    'Slug',
    'Categoria',
    'Descripcion',
    'Stack',
    'URL_Railway',
    'Estado',
    'Orden',
    'Metricas'
  ]
};

/**
 * 1. CREAR COLUMNAS Y FORMATO EN GOOGLE SHEETS
 */
function crearColumnasHoja() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }

  const headerRange = sheet.getRange(1, 1, 1, CONFIG.HEADERS.length);
  headerRange.setValues([CONFIG.HEADERS]);

  headerRange
    .setBackground('#090D1A')
    .setFontColor('#F9FAFB')
    .setFontWeight('bold')
    .setFontFamily('Inter')
    .setHorizontalAlignment('left')
    .setVerticalAlignment('middle');

  sheet.setRowHeight(1, 36);
  sheet.setFrozenRows(1);

  const widths = [90, 230, 190, 180, 360, 250, 320, 130, 80, 260];
  widths.forEach(function (w, index) {
    sheet.setColumnWidth(index + 1, w);
  });

  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Activo', 'Beta', 'Mantenimiento'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 8, 200, 1).setDataValidation(statusRule);

  CacheService.getScriptCache().remove(CONFIG.CACHE_KEY);
}

/**
 * 2. CARGAR TUS PROYECTOS REALES EN LA HOJA
 * Ejecuta `cargarProyectosJorge` en Apps Script para insertar o actualizar el bloque inicial.
 */
function cargarProyectosJorge() {
  crearColumnasHoja();
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);

  // Limpia filas previas debajo del encabezado manteniendo el formato
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, CONFIG.HEADERS.length).clearContent();
  }

  const proyectos = [
    [
      'JR-001',
      'TeComparoCasa',
      'tecomparocasa',
      'Simuladores Financieros',
      'Comparativo de fondos colectivos vs Créditos Hipotecarios.',
      'React, Simulador Financiero, Railway',
      'https://tecomparocasa-production.up.railway.app/',
      'Activo',
      1,
      '[84,86,85,88,90,92,91,94,93,95,94,96,95,93,92,95,97,98,96,97,95,97,98,99]'
    ],
    [
      'JR-002',
      'Resultados Fonbienesa',
      'resultados-fonbienesa',
      'Analítica Comercial',
      'Análisis comercial de Fonbienes, estadísticas de adjudicación y análisis vs la competencia en el rubro inmobiliario.',
      'Analítica Comercial, BI Inmobiliario, GitHub Pages',
      'https://jromerodigital.github.io/ResultadoFonBienespe/',
      'Activo',
      2,
      '[80,82,84,83,86,88,87,90,92,91,93,94,92,91,93,95,94,96,95,96,97,96,98,98]'
    ],
    [
      'JR-003',
      'Evaluador FBI',
      'evaluador-fbi',
      'Calificación & Ventas',
      'Evaluación en tiempo real a clientes para su incorporación como asociados de Fonbienes, precalifica.',
      'Scoring en Tiempo Real, Precalificación, Web App',
      'https://jromerodigital.github.io/EvaluadorFB/',
      'Activo',
      3,
      '[78,81,83,85,84,87,89,91,90,93,92,94,93,95,94,96,95,97,96,95,97,98,97,99]'
    ],
    [
      'JR-004',
      'Proforma FBI',
      'proforma-fbi',
      'Herramientas Comerciales',
      'Proforma digital de inmuebles de Fonbienes.',
      'Cotizador Digital, Inmobiliario, Railway',
      'https://proformacasa-fbp.up.railway.app/',
      'Activo',
      4,
      '[82,84,83,86,88,89,91,90,92,94,93,95,94,92,94,96,95,97,96,98,97,98,99,98]'
    ],
    [
      'JR-005',
      'Seguimiento Atix',
      'seguimiento-atix',
      'Herramientas Comerciales',
      'Dashboard de seguimiento de Atix',
      'Dashboard, Atix',
      'https://jromerodigital.github.io/Seguimiento-Atix/',
      'Activo',
      5,
      '[82,84,83,86,88,89,91,90,92,94,93,95,94,92,94,96,95,97,96,98,97,98,99,98]'
    ]
  ];

  sheet.getRange(2, 1, proyectos.length, CONFIG.HEADERS.length).setValues(proyectos);
  CacheService.getScriptCache().remove(CONFIG.CACHE_KEY);
}

/**
 * 3. BACKEND API REST (GET)
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    const bypassCache = params.nocache === '1' || params.nocache === 'true';
    const filterSlug = params.slug ? String(params.slug).trim().toLowerCase() : null;

    const cache = CacheService.getScriptCache();
    if (!bypassCache && !filterSlug) {
      const cached = cache.get(CONFIG.CACHE_KEY);
      if (cached) {
        return buildJsonResponse(JSON.parse(cached));
      }
    }

    const projects = readProjectsFromSheet();
    const filtered = filterSlug
      ? projects.filter(function (item) { return item.Slug === filterSlug; })
      : projects;

    const payload = {
      ok: true,
      meta: {
        hub: 'Jorge Romero — Digital Stack Hub',
        source: 'Google Sheets REST API',
        total: filtered.length,
        syncedAt: new Date().toISOString()
      },
      data: filtered
    };

    if (!filterSlug) {
      cache.put(CONFIG.CACHE_KEY, JSON.stringify(payload), CONFIG.CACHE_TTL_SECONDS);
    }

    return buildJsonResponse(payload);
  } catch (error) {
    return buildJsonResponse({
      ok: false,
      error: error && error.message ? error.message : 'Error al leer Google Sheets.',
      syncedAt: new Date().toISOString(),
      data: []
    });
  }
}

function readProjectsFromSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME) || ss.getSheets()[0];

  if (!sheet) {
    throw new Error('No existe la hoja "' + CONFIG.SHEET_NAME + '". Ejecuta crearColumnasHoja() primero.');
  }

  const values = sheet.getDataRange().getValues();
  if (!values || values.length <= 1) {
    return [];
  }

  const headers = values[0].map(function (h) {
    return normalizeHeader(String(h || ''));
  });

  const rows = values.slice(1);
  const projects = [];

  for (var i = 0; i < rows.length; i++) {
    const record = mapRowToObject(headers, rows[i]);
    const nombre = String(record.nombre || '').trim();
    const urlRailway = normalizeUrl(String(record.url_railway || '').trim());

    if (!nombre && !urlRailway) continue;

    const slug = sanitizeSlug(String(record.slug || nombre));

    projects.push({
      ID: String(record.id || 'JR-' + padNumber(i + 1, 3)).trim(),
      Nombre: nombre || slug,
      Slug: slug,
      Categoria: String(record.categoria || 'Sistemas Core').trim(),
      Descripcion: String(record.descripcion || 'Servicio activo del ecosistema digital.').trim(),
      Stack: parseStack(record.stack),
      URL_Railway: urlRailway,
      Estado: normalizeStatus(record.estado),
      Orden: parseOrder(record.orden, i + 1),
      Metricas: parseMetrics(record.metricas, slug)
    });
  }

  projects.sort(function (a, b) {
    if (a.Orden !== b.Orden) return a.Orden - b.Orden;
    return a.Nombre.localeCompare(b.Nombre);
  });

  return projects;
}

function buildJsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizeHeader(header) {
  return header
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');
}

function mapRowToObject(headers, row) {
  const obj = {};
  for (var j = 0; j < headers.length; j++) {
    if (headers[j]) obj[headers[j]] = row[j];
  }
  return obj;
}

function sanitizeSlug(input) {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'proyecto';
}

function normalizeUrl(url) {
  if (!url) return '';
  return /^https?:\/\//i.test(url) ? url : 'https://' + url;
}

function normalizeStatus(rawStatus) {
  const clean = String(rawStatus || '').trim().toLowerCase();
  if (clean === 'beta' || clean === 'staging' || clean === 'preview') return 'Beta';
  if (clean === 'mantenimiento' || clean === 'maintenance' || clean === 'paused') return 'Mantenimiento';
  return 'Activo';
}

function parseOrder(rawOrder, fallback) {
  const parsed = Number(rawOrder);
  return Number.isFinite(parsed) && rawOrder !== '' ? parsed : fallback;
}

function parseStack(rawStack) {
  if (Array.isArray(rawStack)) return rawStack.map(String);
  const text = String(rawStack || '').trim();
  if (!text) return ['Producción'];

  if (text.startsWith('[') && text.endsWith(']')) {
    try {
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        return parsed.map(function (s) { return String(s).trim(); }).filter(Boolean);
      }
    } catch (_) {}
  }

  return text
    .split(/[,|•]+/)
    .map(function (item) { return item.trim(); })
    .filter(Boolean);
}

function parseMetrics(rawMetrics, seedText) {
  if (rawMetrics !== undefined && rawMetrics !== null && String(rawMetrics).trim() !== '') {
    const str = String(rawMetrics).trim();
    try {
      const parsed = str.startsWith('[') ? JSON.parse(str) : str.split(',').map(Number);
      if (Array.isArray(parsed)) {
        const validNums = parsed.map(Number).filter(Number.isFinite);
        if (validNums.length >= 6) return normalizeMetricLength(validNums, 24);
      }
    } catch (_) {}
  }
  return generateDeterministicMetrics(seedText, 24);
}

function normalizeMetricLength(arr, targetLength) {
  if (arr.length === targetLength) return arr;
  if (arr.length > targetLength) return arr.slice(arr.length - targetLength);
  const result = arr.slice();
  while (result.length < targetLength) {
    result.push(arr[result.length % arr.length]);
  }
  return result;
}

function generateDeterministicMetrics(seedText, length) {
  var hash = 2166136261;
  const text = String(seedText || 'jr-hub');
  for (var i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const points = [];
  var state = Math.abs(hash) || 12345;
  for (var k = 0; k < length; k++) {
    state = (state * 1664525 + 1013904223) % 4294967296;
    const wave = Math.sin((k / length) * Math.PI * 2.5 + (hash % 7)) * 14;
    const jitter = ((state / 4294967296) - 0.5) * 18;
    const value = Math.round(Math.min(99, Math.max(42, 76 + wave + jitter)));
    points.push(value);
  }
  return points;
}

function padNumber(num, size) {
  var s = String(num);
  while (s.length < size) s = '0' + s;
  return s;
}
