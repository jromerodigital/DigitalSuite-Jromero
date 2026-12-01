# Jorge Romero — Digital Stack Hub

Centro de comando ejecutivo, analítica visual de actividad 24h y lanzador unificado para proyectos desplegados en **Railway**, alimentado dinámicamente desde **Google Sheets** mediante una API REST serverless en **Google Apps Script**.

---

## Arquitectura y Características Clave

- **Identidad Visual Ejecutiva (Azul Eléctrico + Morado Imperial):** Paleta corporativa con modo oscuro predeterminado (`#090D1A` / `#111827`) y modo claro de alto contraste (`#F4F6FA` / `#FFFFFF`), acentuada con degradados `#2563EB` → `#7C3AED` y efecto *blur glow* al pasar el cursor.
- **Sincronización `Stale-While-Revalidate` (`localStorage`):** Renderizado instantáneo desde caché persistente mientras revalida en segundo plano contra Google Sheets, además de botón **Sincronizar** con estados visuales (`Sincronizar` → `Sincronizando...` → `Actualizado`).
- **Telemetría Visual 24h (Sparklines SVG):** Micrográficos vectoriales de trazo fino (`< 1px`) en cada tarjeta con histórico de actividad de 24 puntos e indicadores de estado (`Activo`, `Beta`, `Mantenimiento`).
- **Navegación Rápida y Lanzador Directo:**
  - Atajo global `Cmd + K` / `Ctrl + K` para enfocar el buscador predictivo.
  - Filtros dinámicos por categoría con contadores en tiempo real.
  - Acción rápida **Copiar** con confirmación *flash* sin interrumpir el enlace principal de la tarjeta.
  - Redirección directa opcional por slug (`/?go=slug-proyecto` o `/slug-proyecto`).

---

## Estructura de Columnas en Google Sheets

En la pestaña `Proyectos` (Fila 1), utiliza las siguientes cabeceras (o ejecuta la función `inicializarHojaEjemplo()` incluida en `backend/Code.gs` para crearla automáticamente):

| Columna | Ejemplo | Descripción |
| :--- | :--- | :--- |
| `ID` | `JR-001` | Identificador único interno |
| `Nombre` | `Revenue Attribution Engine` | Título visible en la tarjeta |
| `Slug` | `revenue-attribution` | Ruta limpia mostrada como `jorgeromero.stack/slug` |
| `Categoria` | `Analítica & BI` | Agrupador dinámico para la barra de filtros |
| `Descripcion` | `Motor de atribución multicanal...` | Resumen ejecutivo del proyecto |
| `Stack` | `Next.js, TypeScript, PostgreSQL` | Tecnologías separadas por coma o arreglo JSON |
| `URL_Railway` | `https://mi-app-prod.up.railway.app` | URL de producción en Railway |
| `Estado` | `Activo` \| `Beta` \| `Mantenimiento` | Define el color e indicador pulsante |
| `Orden` | `1` | Prioridad numérica de aparición |
| `Metricas` | `[82,85,88,...,98]` *(Opcional)* | 24 valores (`0-100`). Si se deja vacío, se autogenera |

---

## Guía de Despliegue en 4 Pasos

### Paso 1: Configurar la Base de Datos en Google Sheets
1. Crea una hoja de cálculo nueva en [Google Sheets](https://sheets.new) y nómbrala `JR Digital Stack Hub — DB`.
2. Ve al menú superior **Extensiones > Apps Script**.
3. Reemplaza todo el contenido del archivo `Código.gs` con el código de `backend/Code.gs`.
4. Guarda el proyecto, selecciona la función `inicializarHojaEjemplo` en la barra superior de Apps Script y haz clic en **Ejecutar** (autoriza los permisos de tu cuenta cuando Google lo solicite). Esto creará la pestaña `Proyectos` con formato y registros base listos para editar.

### Paso 2: Publicar la API REST en Google Apps Script
1. Dentro del editor de Apps Script, haz clic en **Implementar > Nueva implementación** (*Deploy > New deployment*).
2. En **Seleccionar tipo**, elige **Aplicación web** (*Web app*).
3. Configura:
   - **Ejecutar como:** `Yo` (*Me*).
   - **Quién tiene acceso:** `Cualquier persona` (*Anyone*) — indispensable para que el frontend consuma el JSON sin bloqueo de sesión.
4. Haz clic en **Implementar** y copia la **URL de la aplicación web** generada (termina en `/exec`).

### Paso 3: Conectar Variables de Entorno y Probar en Local
1. En la raíz de este proyecto, duplica `.env.example` como `.env`:
   ```bash
   cp .env.example .env
   ```
2. Pega tu URL de Apps Script en `VITE_APPS_SCRIPT_URL` y ajusta `VITE_BRAND_DOMAIN` si deseas personalizar el dominio visual:
   ```env
   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_DE_IMPLEMENTACION/exec
   VITE_BRAND_DOMAIN=jorgeromero.stack
   VITE_SYNC_INTERVAL_MS=300000
   ```
3. Instala dependencias e inicia el entorno de desarrollo:
   ```bash
   npm install
   npm run dev
   ```

### Paso 4: Desplegar el Hub en Producción (Railway / Vercel / Cloudflare)
1. Sube este repositorio a GitHub y crea un nuevo servicio en **Railway** (*Deploy from GitHub repo*).
2. En la pestaña **Variables** del servicio en Railway, agrega `VITE_APPS_SCRIPT_URL` y `VITE_BRAND_DOMAIN`.
3. Railway detectará automáticamente Node.js, ejecutará `npm run build` y levantará el servidor de producción con `npm run start`.
4. En **Settings > Networking**, conecta tu dominio personalizado (por ejemplo `hub.jorgeromero.com`) para contar con un único punto de entrada ejecutivo hacia todo tu ecosistema `*.up.railway.app`.
