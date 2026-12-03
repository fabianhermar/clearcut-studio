# ClearCut Studio — Documentación Técnica Definitiva

---

## 1. Portada, Control de Versiones, Índice y Guía de Lectura

### 1.1 Ficha de Portada y Control de Versiones del Documento

| Campo | Valor verificado |
| :--- | :--- |
| **Nombre del proyecto** | `clearcut-studio` (**ClearCut Studio**) — `package.json:2` |
| **Versión del software** | `1.1.0` — `package.json:3` |
| **Versión de esta documentación** | `1.0.0` (Base post-refactorización modular) |
| **Fecha de emisión** | 2026-12-02 |
| **Stack principal** | Next.js `16.4.6`, React `19.3.1`, TypeScript `7.0.2`, Tailwind CSS `4.3.5`, WebAssembly (`libavif`, `libwebp`, `MozJPEG`), ONNX Runtime Web (`@imgly/background-removal@1.7.0`), WebGL / Canvas 2D, PWA (`@serwist/next@9.5.13`) — `package.json:17-101` |
| **Gestor de paquetes** | `pnpm@12.21.0` (`package.json:5`), Node.js `>= 22.x` (`CONTRIBUTING.md:38`, `.github/workflows/ci.yml:35`) |
| **Licencia del software** | PolyForm Noncommercial License 1.0.0 — `LICENSE.md`, `CONTRIBUTING.md:12` |
| **Estado del software** | Producción / Desarrollo activo (`1.1.x` en rama `main`, con auditorías semanales automatizadas) — `SECURITY.md:13` |
| **Organización / Tamaño de equipo** | ⚠️ No determinado en el código proporcionado *(en `README.md` y `SECURITY.md` figura el repositorio `fabianhermar/clearcut-studio` y contacto `soporte@clearcut.studio`. Pregunta pendiente: ¿cuál es el nombre legal de la organización, sector y tamaño del equipo de ingeniería?)* |
| **Formatos de entrega** | Markdown fuente (`docs/CLEARCUT_STUDIO_DOCUMENTACION_DEFINITIVA.md`), Microsoft Word (`.docx`) y PDF (`.pdf`) |

#### Historial de versiones del documento

| Versión | Fecha | Autor / Rol | Cambios registrados |
| :--- | :--- | :--- | :--- |
| `1.0.0` | 2026-12-02 | Equipo Arquitectura, Technical Writing, SRE & Mentoría | Creación de la documentación técnica definitiva de 19 capítulos sobre el código fuente verificado de `clearcut-studio@1.1.0`, incorporando los módulos refactorizados, correcciones de bugs y guías por perfil (🟢 Junior, 🟡 Mid, 🔴 Senior). |

---

### 1.2 Índice Maestro del Documento

1. Portada, Control de Versiones, Índice y Guía de Lectura
2. Resumen Ejecutivo
3. Visión General del Sistema
4. Arquitectura del Sistema (Diagramas Mermaid + ADRs)
5. Estructura del Repositorio
6. Entorno y Puesta en Marcha desde Cero
7. Explicación del Código Módulo por Módulo (7.1 Core/Routing, 7.2 Studio/Landing/Blog, 7.3 Herramientas Locales A, 7.4 Herramientas Locales B, 7.5 BYOK AI Studio)
8. Flujos de Negocio de Extremo a Extremo
9. Datos y Almacenamiento
10. APIs e Integraciones Externas
11. Seguridad y Privacidad
12. Pruebas Automatizadas
13. CI/CD y Despliegue
14. Operación y Mantenimiento (Runbook)
15. Guía de Contribución
16. Rendimiento y Escalabilidad
17. Deuda Técnica, Riesgos y Roadmap
18. Onboarding: Plan de los Primeros 30 Días
19. FAQ, Glosario Completo y Anexos

---

### 1.3 Cómo Leer Esta Documentación Según tu Nivel

Cada tema técnico de este documento sigue un recorrido progresivo en tres capas marcadas visualmente para que cualquier persona pueda incorporarse al proyecto sin bloqueos:

- **🟢 JUNIOR (Explicación sencilla):** Parte desde cero, sin asumir conocimientos previos sobre WebAssembly, criptografía, shaders o Next.js App Router. Incluye analogías cotidianas, definición inmediata de términos técnicos y ejemplos concretos de entrada/salida.
  - *Ruta recomendada de primer contacto:* Capítulos **1, 2, 3, 5, 6, 7 (bloques 🟢), 12, 15, 18 y 19**.
- **🟡 MID (Explicación técnica detallada):** Explica el flujo completo de datos, el porqué de las decisiones de implementación, los contratos entre módulos, el manejo de errores y cómo modificar o extender una funcionalidad sin romper pruebas existentes.
  - *Ruta recomendada:* Capítulos **3, 4, 7 (bloques 🟡), 8, 9, 10, 12, 14 y 15**.
- **🔴 SENIOR (Profundización avanzada):** Analiza arquitectura, *trade-offs* (compromisos entre alternativas técnicas), seguridad en profundidad (SSRF, CWE-22, COOP/COEP, AES-GCM), rendimiento, cuellos de botella, deuda técnica y riesgos operativos.
  - *Ruta recomendada:* Capítulos **4 (ADRs), 7 (bloques 🔴), 10, 11, 13, 14, 16 y 17**.

> 📌 **Importante:** Todos los términos técnicos estándar en inglés (*endpoint*, *commit*, *pipeline*, *bundle*, *Web Worker*, *shader*, etc.) se explican la primera vez que aparecen y se recopilan en el **Capítulo 19 (Glosario Completo)**.

---

## 2. Resumen Ejecutivo

### 2.1 Qué es ClearCut Studio en Lenguaje de Negocio

🟢 **Para perfiles no técnicos y gerencia:**  
**ClearCut Studio** es una suite web gratuita de edición, optimización y generación visual que funciona directamente dentro del navegador web del usuario (como Chrome, Edge, Safari o Firefox), sin necesidad de instalar programas pesados ni crear una cuenta. Su propuesta diferencial consiste en que **las 8 herramientas de procesamiento de imágenes ejecutan todo el trabajo en la propia computadora o teléfono del usuario**: ninguna fotografía o logotipo privado se envía a servidores externos (`0 bytes` subidos), lo cual garantiza privacidad verificable y elimina por completo los costes de servidores de procesamiento por archivo (`README.md:14,47,307-308`, `SECURITY.md:52-53`).

Adicionalmente, el producto ofrece de forma opcional un módulo creativo llamado **AI Studio / Prompt Studio** (`ai-image-streamer`) que opera bajo el modelo **BYOK** (*Bring Your Own Key*, "trae tu propia llave de API"): el usuario conecta sus propias claves de proveedores de inteligencia artificial (Google Gemini, OpenAI, xAI Grok, Black Forest Labs Flux, Fal.ai, Stability AI, ElevenLabs o una API compatible) para generar lotes de imágenes, videos y audio, guardando sus credenciales cifradas únicamente en su navegador y pudiendo sincronizar los resultados con su propia cuenta de Google Drive (`lib/ai-studio/catalog/provider-meta.ts:4-100`, `lib/ai-studio/vault-crypto.ts`).

### 2.2 Problema de Mercado que Resuelve y Modelo Económico

🟡 **Contexto técnico y de producto:**  
Las herramientas web tradicionales de edición de imágenes (eliminación de fondos, compresión AVIF/WebP, limpieza de metadatos GPS, generación de favicons) obligan al usuario a subir archivos confidenciales a servidores remotos, lo que genera tres fricciones críticas:
1. **Riesgo de privacidad y cumplimiento:** fotografías con coordenadas GPS, capturas internas de producto o activos de clientes salen del dispositivo.
2. **Costes variables de infraestructura:** procesar millones de imágenes en la nube exige pagar cómputo CPU/GPU, ancho de banda y almacenamiento temporal, lo que empuja a muros de pago (*paywalls*) o marcas de agua (`components/landing/pricing-section.tsx:272-273`).
3. **Latencia de red:** el tiempo de subida y cola en servidor degrada la experiencia de edición interactiva.

ClearCut Studio invierte ese modelo trasladando los motores de cómputo al navegador mediante **WebAssembly** (código nativo compilado para ejecutarse a velocidad casi nativa dentro del navegador), **ONNX Runtime Web** (motor de ejecución local de modelos de inteligencia artificial), **Canvas 2D** y **WebGL** (aceleración gráfica en GPU). El servidor de Next.js únicamente entrega la aplicación web, sirve artículos del blog y actúa como *proxy* (intermediario de red sin almacenamiento) cuando el usuario decide activar explícitamente el módulo BYOK de IA.

### 2.3 Capacidades Clave Entregadas en la Versión `1.1.0`

| Pilar | Capacidad verificada en código | Impacto de negocio |
| :--- | :--- | :--- |
| **8 Herramientas Locales (`0 B` a red)** | Background Remover (IA local), Image Optimizer (AVIF/WebP/MozJPEG WASM), EXIF Stripper Forense, Aspect Ratio Fitter (3D WebGL), Gradient Extractor (WCAG 2.1), Favicon & PWA Generator (`.ICO` + `.ZIP`), Batch Watermarker y Mockup Generator ("Framed"). | Cero coste de servidor por archivo procesado; privacidad auditable en DevTools; funcionamiento incluso sin conexión una vez cacheados los binarios. |
| **Estudio Generativo BYOK** | 8 proveedores integrados, 64 modelos (29 imagen, 21 video, 14 audio), generación en streaming por lotes (1–8), edición con máscara, encadenamiento de escenas de video ("Flow"), bóveda `AES-256-GCM` y sincronización con Google Drive (`lib/ai-studio/`). | Capacidades generativas de vanguardia sin asumir el coste de tokens/GPU ni almacenar secretos de clientes en bases de datos propias. |
| **Experiencia Editorial y PWA** | Interfaz bilingüe (`es`/`en`), Hero interactivo con 6 lentes en vivo, Blog técnico Markdown, Manual de Marca (`/brand`) e instalabilidad como **PWA** (*Progressive Web App*, aplicación web instalable con soporte offline vía `app/sw.ts`). | Adquisición orgánica vía SEO bilingüe, retención mediante instalación local y demostración inmediata del producto sin registro. |
| **Calidad y Seguridad Automatizada** | 32 pruebas unitarias/seguridad (Vitest), 3 suites E2E (Playwright), auditoría automática de dependencias (`pnpm security:audit`) y cabeceras HTTP endurecidas (`COOP/COEP/HSTS/DENY`) en `.github/workflows/ci.yml` y `next.config.mjs`. | Reducción de regresiones y mitigación proactiva de vulnerabilidades críticas (SSRF, Path Traversal CWE-22, Clickjacking). |

### 2.4 Trade-offs Estratégicos y Madurez Operativa

🔴 **Perspectiva ejecutiva de arquitectura:**
- **Coste marginal casi nulo en herramientas core:** al no existir base de datos ni procesamiento multimedia en backend para las 8 herramientas locales, el escalado horizontal de tráfico recae en entrega de contenido estático/SSR ligero y CDN.
- **Límite heredado del entorno cliente:** el rendimiento y tamaño máximo de archivo dependen de la RAM y CPU/GPU del dispositivo del usuario (por ejemplo, el modelo ONNX de recorte de fondo requiere ~40 MB de caché inicial y los binarios WASM requieren aislamiento Cross-Origin `COOP`+`COEP`).
- **Estado de madurez:** el núcleo de 7 herramientas públicas (`STUDIO_TOOLS` en `lib/catalog/active-tools.ts`) más 2 herramientas implementadas listadas en roadmap (`mockup-generator` y `batch-watermarker`, accesibles vía `?tool=`) están operativas y cubiertas por CI; 7 herramientas adicionales de `UPCOMING_TOOLS` (`lib/catalog/upcoming-tools.ts`) son marcadores de hoja de ruta aún sin motor implementado.
- **Gobernanza y riesgos abiertos:** se identificaron 3 áreas prioritarias de endurecimiento para futuras iteraciones (migración de Google Drive OAuth de Implicit Flow a Authorization Code + PKCE, incorporación de cabecera `Content-Security-Policy` explícita y alineación de `defaultLocale` + unificación de textos i18n), detalladas en los Capítulos 11 y 17.


---

## 3. Visión General del Sistema

### 3.1 Propósito y Problema que Resuelve

🟢 **Explicación sencilla (Junior):**  
Imagina que tienes un taller de fotografía profesional en casa en lugar de enviar tus rollos a un laboratorio al otro lado de la ciudad. **ClearCut Studio** convierte una pestaña normal del navegador en ese taller: puedes quitar el fondo de una foto de producto, comprimir una imagen pesada de 2.4 MB a 200 KB en formato AVIF, borrar la ubicación GPS oculta antes de publicarla en redes, crear todos los favicons de tu sitio web o generar imágenes/videos con IA usando tus propias llaves de API — todo en una sola interfaz unificada, sin instalar programas y sin subir tus archivos privados a un servidor ajeno.

🟡 **Explicación técnica detallada (Mid):**  
El sistema resuelve la fragmentación y los riesgos de privacidad de los flujos de producción visual en web mediante una **arquitectura dual** claramente separada en el catálogo de herramientas (`lib/catalog/active-tools.ts`, `lib/catalog/upcoming-tools.ts`, `lib/tools-catalog.ts`):
1. **Instrumentos Locales (`isCloudAi` ausente / `false`):** ejecutan todo el *pipeline* (cadena secuencial de pasos de procesamiento de datos) en el navegador del cliente mediante `@imgly/background-removal` (ONNX Runtime Web + WASM), `public/workers/encoder.js` + `public/wasm/*.wasm` (`libavif`, `libwebp`, `MozJPEG`), `HTML5 Canvas 2D`, `WebGL`, `exifr`, `colorthief`, `jszip` y `html-to-image`.
2. **Estudio Generativo BYOK (`isCloudAi: true`, slug `ai-image-streamer`):** conecta los modelos generativos de 8 proveedores externos enviando la credencial cifrada del usuario desde memoria RAM hacia 4 *Route Handlers* (manejadores de rutas HTTP backend de Next.js App Router) sin estado en `app/api/ai/*`, evitando exponer llamadas directas bloqueadas por **CORS** (*Cross-Origin Resource Sharing*, política de seguridad del navegador que impide a un sitio web leer respuestas de otros dominios sin permiso explícito) y evitando *canvas tainting* (bloqueo de lectura de píxeles en Canvas sobre imágenes de orígenes externos).

🔴 **Profundización avanzada (Senior):**  
El diseño responde a una restricción arquitectónica deliberada documentada en `CONTRIBUTING.md:20-30`:
- **Principio 1 (`Local-First & Zero Uploads`):** las herramientas estándar tienen prohibido transmitir bytes del usuario por red. Esto reduce el coste operativo marginal a ~$0 por operación y convierte la privacidad en una propiedad **verificable empíricamente** en la pestaña *Network* de Chrome DevTools (`app/[lang]/privacy/page.tsx`, `components/landing/cta-section.tsx`).
- **Principio 2 (`Off-Main-Thread`):** la compresión WASM y la inferencia neuronal no deben congelar el hilo principal de React 19 (60 FPS).
- **Principio 3 (`Cross-Origin Isolation`):** las respuestas sirven `COOP: same-origin` y `COEP: require-corp` (`next.config.mjs:14-21`), lo que habilita `SharedArrayBuffer` (memoria compartida entre hilos para WASM multihilo), pero impone como *trade-off* que cualquier recurso externo incrustado debe cumplir políticas CORP/CORS estrictas.

---

### 3.2 Alcance Funcional: Inventario Completo de Capacidades

El catálogo maestro en `lib/tools-catalog.ts:9-34` agrupa **16 herramientas** en tres estados verificables en código:

#### A. Herramientas activas en portada (`STUDIO_TOOLS` — 7 herramientas en `lib/catalog/active-tools.ts`)

| # | Slug (`ToolSlug`) | Aliases (`resolveToolSlug`) | Categoría | Motor de ejecución | Formatos soportados |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `background-remover` | `remover`, `bg-remover` | `core` | ONNX Runtime Web + WASM + Canvas 2D (`components/background-remover/`) | PNG, JPG, WebP, AVIF |
| 2 | `image-optimizer` | `optimizer`, `compress` | `privacy-compression` | Web Worker + WASM (`libavif`, `libwebp`, `MozJPEG`) + Canvas PNG (`components/image-optimizer/`, `public/workers/encoder.js`) | AVIF, WebP, JPEG, PNG |
| 3 | `exif-stripper` | `exif`, `metadata` | `privacy-compression` | `exifr` + Re-codificación limpia en Canvas 2D (`components/exif-stripper/`) | JPEG, PNG, WebP, TIFF |
| 4 | `favicon-generator` | `favicon`, `favicons` | `design-social` | Canvas 2D + Empaquetador binario `.ICO` (`DataView`) + `JSZip` (`components/favicon-generator/`) | ICO, PNG, SVG, WebManifest, ZIP |
| 5 | `gradient-extractor` | `gradient`, `colors` | `design-social` | `colorthief` + Cálculo WCAG 2.1 + Cuentagotas Canvas 2D (`components/gradient-extractor/`) | CSS, Tailwind v4, SVG, PNG, JSON |
| 6 | `aspect-ratio-fitter` | `aspect-ratio`, `ratio`, `fitter` | `design-social` | Canvas 2D + Shader WebGL 3D (`webgl-quad.ts`) (`components/aspect-ratio-fitter/`) | PNG, WebP, JPG (10 proporciones + 10 marcos) |
| 7 | `ai-image-streamer` | `ai-studio`, `prompt-studio`, `streamer` | `core` (`isCloudAi: true`) | BYOK Proxy Node.js (`/api/ai/*`) + Bóveda `AES-256-GCM` + Google Drive OAuth (`components/ai-streamer/`, `lib/ai-studio/`) | Imágenes (29 modelos), Video (21 modelos), Audio (14 modelos), WebM, ZIP |

#### B. Herramientas implementadas en código pero listadas como `comingSoon: true` en `UPCOMING_TOOLS` (2 herramientas)

> 📌 **Importante (verificado en `lib/tools-catalog.ts:11-21` y `app/[lang]/home-client.tsx:35-65`):** aunque en la UI del catálogo (`lib/catalog/upcoming-tools.ts`) llevan la marca `comingSoon: true`, ambas están incluidas en `IMPLEMENTED_SLUGS` y cuentan con workspace completo accesible vía `?tool=mockup-generator` y `?tool=batch-watermarker`:

| # | Slug (`ToolSlug`) | Aliases | Motor de ejecución | Capacidad real verificada |
| :-: | :--- | :--- | :--- | :--- |
| 8 | `mockup-generator` | `mockup`, `framed` | CSS 3D DOM + `html-to-image` (`components/mockup-generator/`) | 14 estilos de marco (iPhone, iPad, Android, macOS, Browser, HD), 68 fondos, exportación 1×/2×/3× en PNG, JPG, WebP real y portapapeles. |
| 9 | `batch-watermarker` | `watermark`, `watermarker` | Canvas 2D secuencial + `JSZip` (`components/batch-watermarker/`) | Marca de agua de texto o logo PNG en rejilla de 9 puntos sobre lotes de imágenes exportados en `.zip`. |

#### C. Herramientas planificadas sin implementación (`UPCOMING_TOOLS` fuera de `IMPLEMENTED_SLUGS` — 7 entradas)

En `lib/catalog/upcoming-tools.ts` figuran 7 marcadores de hoja de ruta que **no tienen componente ni motor** y que `resolveToolSlug()` rechaza devolviendo `null`:
1. `magic-eraser` (Borrador mágico)
2. `crop-upscale` (Recorte y escalado)
3. `svg-optimizer` (Optimizador SVG)
4. `heic-converter` (Conversor HEIC)
5. `raw-converter` (Conversor RAW)
6. `responsive-images` (Imágenes responsivas)
7. `color-palette` (Generador de paletas)

#### D. Superficies editoriales, corporativas y PWA

- **Portada interactiva (`app/[lang]/page.tsx` + `home-client.tsx`):** Mesa Óptica con 6 lentes interactivos en vivo (`components/landing/hero-section.tsx`), catálogo filtrable, benchmarks de códecs, demostración Canvas de privacidad (`privacy-sandbox-animation.tsx`) y FAQ.
- **Blog técnico bilingüe (`app/[lang]/blog/`):** índice filtrable por categoría, búsqueda y orden (`BlogFilters`), artículos Markdown en `content/blog/{es,en}/`, tabla de contenidos automática y barra de accesibilidad (`AccessibilityTools`).
- **Páginas institucionales:** `/[lang]/about`, `/[lang]/pricing`, `/[lang]/brand` (con `BrandLogoPlayground` y `BrandSwatches`), `/[lang]/privacy` (matriz de auditoría de red por herramienta) y `/[lang]/terms`.
- **Soporte PWA Offline:** Service Worker compilado desde `app/sw.ts` y página de respaldo `app/~offline/page.tsx`.

---

### 3.3 Perfiles de Usuario y Casos de Uso Principales

| Perfil de usuario | Caso de uso concreto | Ruta / Herramienta involucrada |
| :--- | :--- | :--- |
| **Diseñador UI / Producto** | Extraer paletas con verificación de contraste WCAG AA/AAA y copiar variables Tailwind v4; enmarcar capturas en dispositivos; generar paquetes completos de favicons + `site.webmanifest`. | `?tool=gradient-extractor`, `?tool=mockup-generator`, `?tool=favicon-generator` |
| **Desarrollador Web / Frontend** | Comprimir imágenes *hero* a AVIF/WebP inspeccionando nitidez 2×/4× para mejorar Core Web Vitals; generar bloques `<head>` y `Metadata` de Next.js listos para pegar. | `?tool=image-optimizer`, `?tool=favicon-generator` |
| **Vendedor E-commerce / Marketing** | Quitar fondos de productos en lote o individualmente, retocar bordes con pincel de recuperación, adaptar a 1:1 / 4:5 / 9:16 sin recortar y aplicar marcas de agua. | `?tool=background-remover`, `?tool=aspect-ratio-fitter`, `?tool=batch-watermarker` |
| **Periodista / Usuario consciente de privacidad** | Auditar si una foto filtra coordenadas GPS o modelo de cámara, purgar metadatos EXIF/IPTC/XMP, anonimizar el nombre del archivo y descargar informe forense JSON. | `?tool=exif-stripper` |
| **Creador de Contenido / Director Creativo** | Generar lotes de 2 a 8 imágenes en streaming con sus propias API keys (Gemini, OpenAI, Flux, etc.), editar regiones con máscara, encadenar clips de video ("Flow"), sintetizar voz/SFX y respaldar en Google Drive. | `?tool=ai-image-streamer` |

---

### 3.4 Qué NO Hace el Sistema (Límites Explícitos Verificados)

🟢 **Explicación sencilla (Junior):**  
Es igual de importante saber qué **no** hace una aplicación para evitar malentendidos con clientes o intentar buscar carpetas que no existen en el proyecto.

🟡 **Límites funcionales y técnicos verificados en código:**
1. **NO almacena archivos de usuario en servidores propios:** ninguno de los 8 motores locales tiene *endpoint* (punto de acceso HTTP en servidor) de subida. Incluso en AI Studio (`/api/ai/*`), las imágenes/videos/audios se transmiten al proveedor externo y se devuelven al navegador como `data:` URLs sin escribirse en disco ni en ningún bucket S3/GCS propio (`app/api/ai/*/route.ts`).
2. **NO posee base de datos, sistema de cuentas, login propio ni pasarela de pagos:** no existen modelos ORM (Prisma/Drizzle), tablas SQL/NoSQL, JWT de sesión propia ni Stripe/PayPal. El apartado de precios (`components/landing/pricing-section.tsx`) ofrece uso gratuito ilimitado y un enlace externo opcional de apoyo comunitario.
3. **NO persiste las generaciones de AI Studio entre recargas del navegador:** el estado `assets: GeneratedAsset[]` vive exclusivamente en memoria RAM dentro de React (`components/ai-streamer/ai-streamer-app.tsx`). Si el usuario cierra o recarga la pestaña sin descargar ZIP o subir a Google Drive, las generaciones de la sesión desaparecen.
4. **NO almacena ni registra API keys en el backend:** las llaves se cifran en cliente (`lib/ai-studio/vault-crypto.ts`), se envían por petición en el header `x-api-key` y nunca se imprimen en logs ni se guardan en servidor (`SECURITY.md:62`).
5. **NO sustituye editores vectoriales ni de composición multicapa avanzada:** no soporta edición de nodos SVG, capas con modos de fusión tipo Photoshop/Figma ni edición de video multipista con línea de tiempo compleja.
6. **NO ejecuta todavía las 7 herramientas marcadas como futuras en `UPCOMING_TOOLS`:** (`magic-eraser`, `crop-upscale`, `svg-optimizer`, `heic-converter`, `raw-converter`, `responsive-images`, `color-palette`).

🔴 **Implicaciones operativas (Senior):**
- **Ausencia de estado en servidor (*stateless*):** permite desplegar ClearCut Studio en infraestructura *serverless* o contenedores efímeros sin migraciones de base de datos ni respaldos de almacenamiento persistente.
- **Responsabilidad de cuota y latencia en BYOK:** al operar bajo modelo BYOK, los límites de tasa (*rate limits*), errores de facturación (HTTP 402/429) y tiempos de inferencia de modelos de video/imagen dependen directamente de la cuenta del usuario en cada proveedor externo (`SECURITY.md:79`).


---

## 4. Arquitectura del Sistema

🟢 **Explicación sencilla (Junior):**  
Piensa en ClearCut Studio como un edificio con **dos alas completamente separadas**:
- **Ala Local (en el navegador del usuario):** es donde ocurren casi todas las tareas (quitar fondos, comprimir imágenes, borrar EXIF, crear favicons, marcos 3D, gradientes, marcas de agua y mockups). Tu computadora hace el trabajo directamente en su memoria RAM y el servidor ni siquiera se entera de qué imagen abriste.
- **Ala BYOK (puente sin memoria en servidor):** solo se despierta si abres *AI Studio* y agregas tu propia llave de API. Funciona como un mensajero seguro que lleva tu petición a Google Gemini, OpenAI, Flux o Google Drive, te devuelve el resultado y borra inmediatamente el mensaje de su memoria.

🟡 **Explicación técnica detallada (Mid):**  
ClearCut Studio implementa una aplicación **Next.js 16 App Router** con renderizado híbrido:
- Las rutas de contenido (`app/[lang]/page.tsx`, `about`, `pricing`, `brand`, `privacy`, `terms`, `blog`, `blog/[slug]`) son **Server Components** (*RSC*, componentes que se ejecutan en el servidor para enviar HTML ligero y cargar diccionarios/Markdown sin incluir `fs` ni `gray-matter` en el navegador).
- El enrutador interactivo (`app/[lang]/home-client.tsx`) es un **Client Component** que sincroniza el parámetro de consulta `?tool=<slug>` con la URL y carga cada una de las 9 herramientas bajo demanda mediante `next/dynamic` (*code-splitting*, división del código JavaScript en fragmentos separados que solo se descargan cuando el usuario los necesita).
- Las rutas `app/api/ai/*` y `app/api/auth/google-drive/start` son **Route Handlers** en runtime Node.js (`export const runtime = "nodejs"`).

🔴 **Profundización avanzada (Senior):**  
La frontera arquitectónica más crítica del sistema es el **Aislamiento de Origen Cruzado** (*Cross-Origin Isolation*) impuesto por `next.config.mjs:14-21` (`COOP: same-origin` + `COEP: require-corp`). Esto crea un proceso de navegador dedicado que desbloquea `SharedArrayBuffer` (imprescindible para WebAssembly multihilo SIMD en ONNX Runtime Web), pero obliga a que cualquier activo de imagen/video remoto devuelto por proveedores de IA sea convertido a `data:` URL en el servidor (`fetchRemoteMediaAsDataUrl` en `lib/ai-studio/server/network-security.ts:52-75`) para no violar `COEP: require-corp` ni contaminar el `<canvas>` del navegador.

---

### 4.1 Diagrama de Contexto

```mermaid
flowchart LR
    User["Usuario Final\n(Navegador Web / PWA)"]
    ClearCut["ClearCut Studio\n(Next.js 16 + Motores Locales WASM/ONNX/WebGL)"]
    AIProviders["8 Proveedores IA Externos\n(Gemini, OpenAI, xAI, BFL, Fal.ai, Stability, ElevenLabs, Custom)"]
    GDrive["Google OAuth 2.0 &\nGoogle Drive API v3"]
    Telemetry["Analítica de Tráfico\n(Microsoft Clarity + Vercel Analytics)"]

    User -->|"Usa 8 herramientas locales (0 B a red)"| ClearCut
    User -->|"Usa AI Studio con sus propias API Keys (BYOK)"| ClearCut
    ClearCut -->|"Proxy HTTPS + SSRF Guard (x-api-key)"| AIProviders
    ClearCut -->|"OAuth Implicit Flow + Upload multipart (drive.file)"| GDrive
    ClearCut -->|"Métricas agregadas de navegación"| Telemetry
```

**Cómo leer este diagrama:**
1. Parte desde el nodo izquierdo **Usuario Final**: toda interacción entra a **ClearCut Studio**.
2. La flecha superior hacia **ClearCut Studio** representa las 8 herramientas locales, cuyo flujo **termina dentro del navegador del usuario** (no sale hacia ningún sistema externo).
3. Solo cuando el usuario utiliza el módulo opcional BYOK (`ai-image-streamer`), ClearCut Studio establece conexiones HTTPS salientes hacia los **8 Proveedores IA Externos** (usando la llave del usuario) o hacia **Google Drive API v3** (si el usuario autoriza sincronización).
4. **Analítica de Tráfico** recibe únicamente eventos de navegación (`app/[lang]/layout.tsx:83-89`, `@vercel/analytics`), nunca archivos ni metadatos de imágenes.

---

### 4.2 Diagrama de Componentes

```mermaid
flowchart TD
    subgraph Edge["Capa de Entrada HTTP"]
        Proxy["proxy.ts\n(Negociación i18n + Cookie NEXT_LOCALE)"]
        Headers["next.config.mjs\n(COOP, COEP, HSTS, DENY + Serwist PWA)"]
    end

    subgraph AppRouter["Next.js 16 App Router (app/)"]
        RSC["Server Components\n(page.tsx, blog/*, about, pricing, brand, privacy, terms)"]
        HomeClient["HomeClient (app/[lang]/home-client.tsx)\n(Landing vs 9 workspaces vía next/dynamic)"]
        ApiAI["Route Handlers BYOK\n(/api/ai/stream, video, audio, validate)"]
        ApiAuth["OAuth Start & Callback\n(/api/auth/google-drive/start, /google-drive-callback)"]
    end

    subgraph BrowserEngines["Motores 100% Locales en Navegador"]
        WasmWorker["Web Worker (/workers/encoder.js)\n→ public/wasm/{avif,webp,mozjpeg}_enc.wasm"]
        Onnx["@imgly/background-removal\n(ONNX Runtime Web + WASM)"]
        WebGL["Aspect Ratio Fitter\n(Canvas 2D + webgl-quad.ts)"]
        CanvasTools["Favicon (.ICO+ZIP) · Gradient (ColorThief)\nEXIF (exifr) · Watermark · Mockups (html-to-image)"]
    end

    subgraph SharedLayers["Capas Compartidas (lib/ & components/studio/)"]
        Catalog["lib/catalog/* + lib/tools-catalog.ts"]
        StudioUI["WorkspaceHeader · ToolUploadShell\nStudioDropzone · DarkroomCodePanel"]
        AiClient["lib/ai-studio/{vault-crypto,client-stream,catalog/*,google-drive}"]
        AiServer["lib/ai-studio/server/{network-security,image,video,audio}-adapters"]
        BlogEngine["lib/blog.ts (CWE-22 Guard + gray-matter)"]
    end

    Proxy --> Headers --> RSC
    RSC --> BlogEngine
    RSC --> HomeClient
    HomeClient --> StudioUI
    HomeClient --> Catalog
    HomeClient --> WasmWorker
    HomeClient --> Onnx
    HomeClient --> WebGL
    HomeClient --> CanvasTools
    HomeClient --> AiClient
    AiClient -->|"x-api-key"| ApiAI
    ApiAI --> AiServer
    AiClient --> ApiAuth
```

**Cómo leer este diagrama:**
1. Lee de arriba hacia abajo: toda petición pasa primero por **Capa de Entrada HTTP** (`proxy.ts` y cabeceras de `next.config.mjs`).
2. Los **Server Components** cargan diccionarios (`lib/dictionaries.ts`) y Markdown del blog (`lib/blog.ts`), y entregan props iniciales a **`HomeClient`**.
3. Desde **`HomeClient`**, el flujo se divide en dos mundos: los **Motores 100% Locales** (bloque inferior izquierdo) y el cliente de **AI Studio (`AiClient`)**, que se comunica con **`ApiAI`** → **`AiServer`** (bloque derecho) y **`ApiAuth`**.

---

### 4.3 Diagramas de Secuencia de los Flujos Principales

#### Flujo A — Compresión WASM Off-Main-Thread (`image-optimizer`)

```mermaid
sequenceDiagram
    actor U as Usuario
    participant UI as OptimizerWorkspace (Hilo Principal)
    participant C as HTML5 Canvas 2D
    participant W as Web Worker (/workers/encoder.js)
    participant M as Binario WASM (/wasm/*_enc.wasm)

    U->>UI: Selecciona foto + formato (AVIF/WebP/JPEG) + calidad
    UI->>UI: Debounce 220 ms
    UI->>C: Dibuja imagen reescalada (100/75/50/25%)
    C-->>UI: ctx.getImageData() → ArrayBuffer
    UI->>W: postMessage({ id, format, pixelData }, [pixelBuffer]) (Zero-Copy)
    W->>M: import('/wasm/avif_enc.js') (cacheado tras 1er uso)
    M-->>W: mod.encode(pixels, w, h, options) → Uint8Array
    W-->>UI: postMessage({ id, success, buffer, mimeType }, [buffer])
    UI->>UI: Crea Blob + ObjectURL y actualiza ComparisonSlider y OptimizerStats
    UI-->>U: Muestra vista comparativa Split/Lupa y botón Descargar
```

**Cómo leer este diagrama:** cada línea vertical es un actor o módulo en el tiempo (de arriba hacia abajo). Observa que la compresión pesada ocurre entre `W` y `M` fuera del hilo principal `UI`, y las flechas con `[pixelBuffer]` y `[buffer]` indican transferencia *Zero-Copy* (sin duplicar memoria).

#### Flujo B — Generación de Imágenes en Streaming SSE (`ai-image-streamer`)

```mermaid
sequenceDiagram
    actor U as Usuario
    participant V as Vault (AES-256-GCM en RAM)
    participant P as CreateImagePanel + client-stream.ts
    participant API as POST /api/ai/stream (Pool máx. 4)
    participant EXT as Proveedor IA Externo

    U->>P: Escribe prompt, elige modelo y lote (1–8)
    P->>V: Lee apiKey descifrada en memoria RAM
    P->>API: POST /api/ai/stream (Header x-api-key + JSON)
    API-->>P: SSE event: batch_start
    par Hasta 4 slots en paralelo
        API-->>P: SSE event: slot_start (slotIndex)
        API->>EXT: HTTPS POST (validado por assertSafeExternalUrl si es Custom)
        EXT-->>API: Imagen base64 o URL remota (descargada como dataURL)
        API-->>P: SSE event: item { slotIndex, dataUrl, width, height, sizeBytes }
        P-->>U: Renderiza tarjeta en galería en vivo (sin esperar al resto)
    end
    API-->>P: SSE event: done
```

**Cómo leer este diagrama:** el bloque `par` (*parallel*) muestra que hasta 4 generaciones corren en simultáneo en el servidor (`app/api/ai/stream/route.ts`). En cuanto cualquier slot finaliza, el servidor emite un evento SSE `item` y el usuario ve esa imagen aparecer inmediatamente en pantalla.

---

### 4.4 Diagrama de Modelo de Datos / Almacenamiento Cliente (ER Conceptual)

ClearCut Studio no tiene base de datos SQL/NoSQL en servidor. Sus entidades persistentes y volátiles viven en el navegador y en archivos Markdown estáticos:

```mermaid
erDiagram
    LOCALSTORAGE_MASTER_VAULT {
        number v "Siempre 2"
        string kdf "PBKDF2-SHA256"
        number iterations "310000"
        string cipher "AES-GCM-256"
        string salt "16 bytes base64"
        string iv "12 bytes base64"
        string ciphertext "ApiKeyVault JSON cifrado"
        number configuredCount "0..8"
    }

    LOCALSTORAGE_RUNTIME_VAULT {
        number v "2"
        string iv "12 bytes base64"
        string ciphertext "ApiKeyVault cifrado con clave dispositivo"
    }

    INDEXEDDB_KEYSTORE {
        string dbName "clearcut_ai_keystore_v1"
        string storeName "keys"
        string keyId "runtime-aes-256"
        CryptoKey key "AES-GCM-256 (extractable: false)"
    }

    SESSIONSTORAGE_GDRIVE {
        string accessToken "OAuth2 Bearer Token"
        number expiresAt "Timestamp expiración"
        string folderId "ID carpeta ClearCut AI Studio"
        json user "email, name, picture"
    }

    RAM_GENERATED_ASSET {
        string id PK
        string kind "image | video | audio"
        string name
        string dataUrl "data:mime;base64,..."
        string provider "AiProviderId | local"
        string model
        string driveFileId "Opcional si sincronizado"
        string sceneChainId "Opcional para Flow video"
    }

    FILESYSTEM_BLOG_POST {
        string lang "es | en"
        string slug PK "Regex /^[a-z0-9-]+$/i"
        string title
        string date
        string category
        number readingTime "200 WPM"
        string content "Markdown"
    }

    LOCALSTORAGE_MASTER_VAULT ||--|| LOCALSTORAGE_RUNTIME_VAULT : "sincroniza al guardar/desbloquear"
    INDEXEDDB_KEYSTORE ||--|| LOCALSTORAGE_RUNTIME_VAULT : "cifra/descifra silenciosamente"
    SESSIONSTORAGE_GDRIVE ||--o{ RAM_GENERATED_ASSET : "sube y enlaza driveFileId"
```

**Cómo leer este diagrama:** cada caja representa un almacén real del sistema (`localStorage`, `IndexedDB`, `sessionStorage`, memoria RAM de React o disco `content/blog/`). Las líneas muestran cómo el sobre de ejecución (`LOCALSTORAGE_RUNTIME_VAULT`) depende de la clave no extraíble en `INDEXEDDB_KEYSTORE`, y cómo `SESSIONSTORAGE_GDRIVE` puede vincularse con 0 o muchos `RAM_GENERATED_ASSET`.

---

### 4.5 Diagrama de Despliegue

```mermaid
flowchart TB
    subgraph ClientDevice["Dispositivo del Usuario (Desktop / Mobile)"]
        Browser["Navegador Moderno\n(COOP+COEP Isolated Tab)"]
        SW["Service Worker (/sw.js)\n(Caché assets + /~offline)"]
        LocalMem["RAM + IndexedDB + localStorage\n(WASM, ONNX, Vault AES-GCM)"]
        Browser <--> SW
        Browser <--> LocalMem
    end

    subgraph Hosting["Hosting Next.js 16 (Node.js Runtime) — ⚠️ Proveedor exacto no fijado en config"]
        CDN["CDN / Edge Estático\n(public/wasm/*, public/workers/*, /_next/static/*)"]
        NodeSrv["Servidor Next.js 16\n(proxy.ts + SSR RSC + /api/ai/* + /api/auth/*)"]
    end

    subgraph ExternalClouds["Servicios Externos (Solo BYOK / OAuth)"]
        AI["APIs IA (Gemini, OpenAI, xAI, BFL, Fal, Stability, ElevenLabs)"]
        Google["Google OAuth2 & Drive v3"]
    end

    Browser -->|"HTTPS (HTML, JS chunks, WASM)"| CDN
    Browser -->|"HTTPS (SSR, Blog, BYOK /api/*)"| NodeSrv
    NodeSrv -->|"HTTPS (SSRF Guard)"| AI
    Browser -->|"OAuth Redirect / Multipart Upload"| Google
```

**Cómo leer este diagrama:** el bloque superior ocurre íntegramente en el dispositivo del usuario. El servidor de Hosting Next.js entrega estáticos/WASM vía CDN y ejecuta `proxy.ts`, Server Components y las rutas `/api/*` en runtime Node.js.

---

### 4.6 Registro de Decisiones Arquitectónicas (ADRs)

#### ADR-01: Procesamiento Local-First en Navegador (WASM / ONNX / Canvas / WebGL)
- **Contexto:** Procesar imágenes en servidor conlleva costes variables por petición, latencia de subida y riesgo legal/privacidad sobre fotos de usuarios.
- **Decisión:** Ejecutar los 8 motores estándar 100% en cliente (`public/wasm/*.wasm`, `@imgly/background-removal`, Canvas 2D y WebGL) con `0 bytes` subidos (`CONTRIBUTING.md:20-24`).
- **Alternativas consideradas:** API backend con Sharp/FFmpeg en servidor o funciones serverless con GPU.
- **Consecuencias:** (+) Coste de cómputo $0 por imagen, privacidad verificable y soporte offline. (-) El límite de resolución y velocidad depende del hardware del usuario; primera descarga de ~40 MB para el modelo ONNX y obligación de servir `COOP`+`COEP`.

#### ADR-02: Uso de `proxy.ts` en Next.js 16 en lugar de `middleware.ts`
- **Contexto:** Next.js 16 renombró la convención de Middleware a **Proxy** (`node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md`).
- **Decisión:** Implementar la negociación de idioma (`NEXT_LOCALE` + `Accept-Language`) en `proxy.ts` exportando `proxy(request: NextRequest)` y `config.matcher`.
- **Alternativas consideradas:** Mantener `middleware.ts` (deprecado en Next.js 16) o gestionar i18n solo en cliente.
- **Consecuencias:** (+) Alineación total con Next.js 16, redirecciones rápidas antes de renderizar y exclusión limpia de `/api`, `/wasm`, `/workers` y `/google-drive-callback`. (-) Requiere recordar la nueva convención al incorporar desarrolladores acostumbrados a Next.js 14/15.

#### ADR-03: Compilación con `--webpack` para Compatibilidad con `@serwist/next`
- **Contexto:** Next.js 16 usa Turbopack por defecto, pero `@serwist/next@9.5.13` inyecta un plugin de Webpack para compilar `app/sw.ts` en `public/sw.js` (`next.config.mjs:52-62`).
- **Decisión:** Configurar `"dev": "next dev --webpack"` y `"build": "next build --webpack"` en `package.json:7-8`.
- **Alternativas consideradas:** Eliminar PWA/Serwist para usar Turbopack, o escribir un Service Worker manual sin manifiesto de precaché.
- **Consecuencias:** (+) PWA funcional con precaché automático y página `/~offline`. (-) Tiempos de compilación ligeramente mayores que Turbopack (~15.8s en build de producción).

#### ADR-04: Code-Splitting Dinámico (`next/dynamic`) para los 9 Workspaces y Paneles de AI Studio
- **Contexto:** Inicialmente `app/[lang]/home-client.tsx` importaba estáticamente las 9 aplicaciones de herramientas, enviando su JavaScript a cada visitante de la portada.
- **Decisión:** Cargar dinámicamente las 9 herramientas en `app/[lang]/home-client.tsx:35-70` y los paneles secundarios en `components/ai-streamer/ai-streamer-app.tsx` usando `next/dynamic`.
- **Alternativas consideradas:** Rutas separadas por herramienta (`/tools/[slug]`) o imports estáticos.
- **Consecuencias:** (+) Reduce drásticamente el JS inicial de la portada sin romper la compatibilidad con `?tool=<slug>` ni las pruebas E2E. (-) Añade una breve transición (`ToolWorkspaceLoader`) la primera vez que se abre una herramienta.

#### ADR-05: Bóveda BYOK de Doble Sobre (`AES-256-GCM` + `PBKDF2` + `IndexedDB`)
- **Contexto:** Guardar API keys en texto plano en `localStorage` es inseguro, pero pedir la contraseña maestra en cada recarga arruina la experiencia de usuario.
- **Decisión:** Implementar en `lib/ai-studio/vault-crypto.ts` un sobre maestro cifrado con contraseña (`PBKDF2-SHA256`, 310,000 iteraciones) más un sobre de ejecución cifrado con una `CryptoKey` no extraíble (`extractable: false`) en IndexedDB, exigiendo re-autenticación *Step-Up* para revelar, reemplazar o borrar llaves.
- **Alternativas consideradas:** Guardar llaves en cookies `HttpOnly` en servidor (violaría la promesa de cero secretos en backend) o guardarlas solo en memoria RAM (se perderían en cada recarga).
- **Consecuencias:** (+) Cero texto plano en `localStorage`, cero secretos en servidor y usabilidad fluida. (-) En caso de una vulnerabilidad XSS en el mismo origen, un atacante aún podría invocar operaciones de generación mientras la sesión esté activa (mitigado por el plan de CSP en Cap. 11 y 17).

#### ADR-06: Proxy BYOK Sin Estado con Defensa SSRF y Conversión a Data URLs
- **Contexto:** Llamar directamente a OpenAI, BFL, Stability o ElevenLabs desde el navegador falla por CORS, y renderizar URLs remotas en `<canvas>` rompe `COEP: require-corp`.
- **Decisión:** Enrutar las llamadas BYOK por `app/api/ai/{stream,video,audio,validate}/route.ts` delegando a `lib/ai-studio/server/*`, validando toda URL saliente con `assertSafeExternalUrl()` y normalizando salidas a `data:<mime>;base64,...`.
- **Alternativas consideradas:** Llamadas directas desde navegador (inviable en varios proveedores por CORS/COEP).
- **Consecuencias:** (+) Compatibilidad uniforme con 8 proveedores, sin errores CORS ni *canvas tainting*. (-) El servidor transfiere el payload binario en memoria (sujeto a límites `maxDuration` de 60s/120s).

#### ADR-07: Separación de Motores de Datos/Adaptadores mediante Barrels Compatibles
- **Contexto:** Archivos como `lib/ai-studio/providers.ts` (1,793 líneas), `lib/ai-studio/server-providers.ts` (612 líneas) y `lib/tools-catalog.ts` (554 líneas) concentraban catálogos, seguridad y lógica HTTP en archivos monolíticos difíciles de mantener.
- **Decisión:** Dividir en subcarpetas por dominio (`lib/catalog/*`, `lib/ai-studio/catalog/*`, `lib/ai-studio/server/*`) manteniendo los archivos originales como *barrels* (módulos de re-exportación) de ~23–56 líneas.
- **Alternativas consideradas:** Reescribir todos los imports en todo el repositorio.
- **Consecuencias:** (+) Mantenimiento modular inmediato con cero rupturas en tests unitarios ni consumidores existentes. (-) Un nivel mínimo de indirección en los barrels.

---

> 💡 **Consejo de lectura:** Si eres 🟢 Junior y alguno de los términos de los ADRs te resulta nuevo (`SharedArrayBuffer`, `PBKDF2`, `CORS`, `SSR`), recuerda que todos se explican con analogías paso a paso en el **Capítulo 7** y en el **Glosario del Capítulo 19**.


---

## 5. Estructura del Repositorio

🟢 **Explicación sencilla (Junior):**  
Un repositorio Next.js bien ordenado se parece a una oficina con archivadores etiquetados:
- `app/` guarda las **páginas** y **rutas API** (lo que el usuario visita en la barra de direcciones).
- `components/` guarda los **bloques visuales** de React (botones, encabezados, editores, paneles).
- `lib/` guarda el **cerebro puro** en TypeScript sin botones ni HTML (criptografía, matemáticas de color, catálogos, adaptadores HTTP).
- `hooks/` guarda piezas reutilizables de estado de React (copiar al portapapeles, zoom/pan, historial undo/redo).
- `public/` guarda archivos estáticos que se sirven tal cual al navegador (binarios `.wasm`, el Web Worker `encoder.js`, logos, favicons y fotos de demostración).
- `tests/` guarda los guardianes automáticos que comprueban que nada se rompa.

🟡 **Explicación técnica detallada (Mid):**  
ClearCut Studio sigue la estrategia oficial de Next.js App Router **"Store project files outside of `app`"** (`node_modules/next/dist/docs/01-app/01-getting-started/02-project-structure.md`): mantiene `app/` enfocado en enrutamiento, layouts, metadatos y Route Handlers, mientras que la lógica de dominio y los workspaces viven aislados por *feature* (funcionalidad) dentro de `components/<tool-slug>/` y `lib/`. El alias `@/*` configurado en `tsconfig.json` apunta directamente a la raíz del proyecto (`"./*"`), permitiendo imports absolutos limpios como `@/lib/ai-studio/providers` o `@/components/studio/workspace-header`.

🔴 **Profundización avanzada (Senior):**  
Esta estructura impone límites de grafo de módulos críticos para el rendimiento del *bundle* (paquete de JavaScript entregado al navegador):
- Ningún módulo de `app/api/*` o `lib/ai-studio/server/*` debe ser importado desde Client Components (`"use client"`).
- `lib/dictionaries.ts` declara `import "server-only"` para que Next.js aborte la compilación si un archivo cliente intenta importarlo accidentalmente.
- `public/workers/encoder.js` y `public/wasm/*` permanecen fuera del grafo de Webpack intencionalmente para servirse como ES Modules y binarios WebAssembly nativos sin reescritura de rutas por el empaquetador.

---

### 5.1 Árbol Completo Comentado del Repositorio

```text
clearcut-studio/
├── .env.example                       # Plantilla de variables de entorno (GOOGLE_CLIENT_ID)
├── .github/
│   ├── workflows/ci.yml               # Pipeline GitHub Actions (typecheck, audit, unit, build, E2E)
│   ├── ISSUE_TEMPLATE/                # Plantillas de bug_report, feature_request y config.yml
│   ├── PULL_REQUEST_TEMPLATE.md       # Checklist obligatorio de PR (privacidad 0 B, i18n, tests)
│   └── CODEOWNERS                     # Propietarios de revisión del repositorio
├── AGENTS.md                          # Reglas de agente Next.js 16 (autogenerado por next dev)
├── CONTRIBUTING.md                    # Principios arquitectónicos, setup y flujo de contribución
├── LICENSE.md                         # PolyForm Noncommercial License 1.0.0
├── README.md                          # Documentación de entrada y resumen del proyecto
├── SECURITY.md                        # Política de divulgación de vulnerabilidades y arquitectura
├── next.config.mjs                    # Cabeceras COOP/COEP/HSTS/DENY + integración @serwist/next
├── package.json                       # Dependencias, pnpm@12.21.0 y scripts oficiales
├── playwright.config.ts               # Configuración E2E Playwright (puerto 3099, 2 workers)
├── postcss.config.mjs                 # Pipeline PostCSS para Tailwind CSS v4
├── proxy.ts                           # Next.js 16 Proxy: negociación de idioma y cookie NEXT_LOCALE
├── tsconfig.json                      # TypeScript 7 estricto (strict: true, alias @/*)
├── vitest.config.mts                  # Runner de pruebas unitarias Vitest (entorno node)
│
├── app/                               # Next.js 16 App Router (rutas, layouts, APIs y PWA)
│   ├── globals.css                    # Tokens @theme Tailwind v4, fuentes locales y clases Optical Atelier
│   ├── robots.ts                      # Generador dinámico de /robots.txt
│   ├── sitemap.ts                     # Generador dinámico de /sitemap.xml (rutas ES/EN + blog)
│   ├── sw.ts                          # Fuente del Service Worker Serwist (precaché + fallback /~offline)
│   ├── ~offline/                      # Layout y página offline mostrada por el Service Worker
│   ├── google-drive-callback/         # Callback OAuth Google Drive (fuera de [lang] para URI fija)
│   ├── api/
│   │   ├── ai/
│   │   │   ├── stream/route.ts        # POST SSE: generación por lotes 1–8 imágenes (pool máx. 4)
│   │   │   ├── video/route.ts         # POST delgado (36 líneas) → startVideoJob / pollVideoJob
│   │   │   ├── audio/route.ts         # POST delgado (28 líneas) → generateAudioClip
│   │   │   └── validate/route.ts      # POST: prueba rápida de API key por proveedor (timeout 10s)
│   │   └── auth/google-drive/start/route.ts  # GET: inicia OAuth 2.0 con GOOGLE_CLIENT_ID
│   └── [lang]/                        # Segmento dinámico de idioma ("es" | "en")
│       ├── layout.tsx                 # RootLayout async: <html lang>, metadata SEO, Microsoft Clarity
│       ├── page.tsx                   # Server Component portada: lee ?tool=, carga dict → HomeClient
│       ├── home-client.tsx            # Orquestador cliente: Landing vs 9 workspaces vía next/dynamic
│       ├── about/page.tsx             # Página institucional y arquitectura pública
│       ├── pricing/page.tsx           # Envoltorio Server para <PricingSection />
│       ├── brand/page.tsx             # Manual de Marca interactivo (7 secciones, 693 líneas)
│       ├── privacy/page.tsx           # Matriz de privacidad/red por herramienta y política
│       ├── terms/page.tsx             # Términos de uso (TERM 01–05)
│       └── blog/
│           ├── layout.tsx             # Layout compartido de blog (Header + Footer)
│           ├── page.tsx               # Índice de artículos con filtros server-side (?category, ?q, ?sort)
│           └── [slug]/page.tsx        # Artículo Markdown con TOC automático y relacionados
│
├── components/
│   ├── studio/                        # Primitivas compartidas por todas las herramientas
│   │   ├── workspace-header.tsx       # Barra superior adhesiva (volver, icono, badge LOCAL/BYOK, slots)
│   │   ├── studio-dropzone.tsx        # Dropzone unificado (drag-drop, Ctrl+V, muestras, specs)
│   │   ├── tool-upload-shell.tsx      # Envoltorio estándar: WorkspaceHeader + main + StudioDropzone
│   │   ├── darkroom-code-panel.tsx    # Visor Darkroom de código <pre> con pestañas y copiado
│   │   ├── clearcut-logo.tsx          # Logo SVG Bézier (full/icon/stacked) con useId()
│   │   ├── tool-icon.tsx              # Mapeo centralizado ToolSlug → icono Lucide
│   │   ├── brand-logo-playground.tsx  # Inspector interactivo SVG/PNG 4× en /[lang]/brand
│   │   └── brand-swatches.tsx         # Matriz de 9 tokens de color con contraste WCAG
│   │
│   ├── landing/                       # Portada y marketing
│   │   ├── header.tsx                 # Navegación superior, Mega Menú de herramientas y drawer móvil
│   │   ├── hero-section.tsx           # Orquestador Mesa Óptica (atajos 1–6, slider, Drag & Drop)
│   │   ├── hero/                      # Submódulos del Hero (constantes, overlay, consola y 6 lentes)
│   │   │   ├── hero-constants.ts
│   │   │   ├── hero-drag-overlay.tsx
│   │   │   ├── hero-cartridge-console.tsx
│   │   │   └── lenses/{alpha-cutout,wasm-optimizer,exif-xray,aspect-fitter,colorimeter,favicon-pwa}-lens.tsx
│   │   ├── tools-catalog-section.tsx  # Catálogo filtrable con esquemas técnicos
│   │   ├── sample-images-section.tsx  # Hoja de contacto de imágenes de muestra
│   │   ├── how-it-works-section.tsx   # Pipeline de 4 pasos locales
│   │   ├── optimizer-info-section.tsx # Benchmark interactivo AVIF/WebP/MozJPEG
│   │   ├── testimonials-section.tsx   # 4 casos de uso de producción
│   │   ├── cta-section.tsx            # AboutSection (carga perezosa PrivacySandbox) + CtaSection
│   │   ├── privacy-sandbox-animation.tsx # Simulación Canvas 2D HiDPI de firewall local (1,293 líneas)
│   │   ├── faq-section.tsx            # Acordeón técnico filtrable por categoría
│   │   ├── pricing-section.tsx        # Plan $0 local + apoyo comunitario + ApiDisclaimer
│   │   ├── api-disclaimer.tsx         # Aviso de transparencia BYOK
│   │   ├── footer.tsx                 # Pie de página Darkroom de 4 columnas
│   │   └── features-section.tsx       # ⚠️ Componente legado no montado actualmente
│   │
│   ├── blog/                          # Componentes del blog (BlogHero, BlogCard, BlogFilters, CopyUrlButton, AccessibilityTools)
│   ├── ui/                            # Primitivas Radix/shadcn (slider, dialog, tabs, button, etc.)
│   │
│   ├── background-remover/            # Herramienta 1: ONNX/WASM + editor pincel/recorte/ajustes
│   ├── image-optimizer/               # Herramienta 2: WASM Web Worker AVIF/WebP/MozJPEG + comparador
│   ├── favicon-generator/             # Herramienta 3: .ICO binario + simuladores + ZIP (modularizado)
│   ├── aspect-ratio-fitter/           # Herramienta 4: Canvas 2D + webgl-quad.ts 3D (modularizado)
│   ├── gradient-extractor/            # Herramienta 5: ColorThief + WCAG + cuentagotas (modularizado)
│   ├── exif-stripper/                 # Herramienta 6: Auditor forense exifr + X-Ray (modularizado)
│   ├── batch-watermarker/             # Herramienta 7: Marca de agua por lotes + JSZip
│   ├── mockup-generator/              # Herramienta 8: Marcos CSS 3D + html-to-image PNG/JPG/WebP
│   └── ai-streamer/                   # Herramienta 9: BYOK AI Studio (app + hooks/ + shell/ + 10 paneles)
│
├── lib/
│   ├── catalog/                       # Datos del catálogo de herramientas (types, active-tools, upcoming-tools)
│   ├── tools-catalog.ts               # Barrel (34 líneas) + resolveToolSlug() + getToolBySlug()
│   ├── ai-studio/
│   │   ├── types.ts                   # Tipos de dominio de AI Studio (proveedores, modelos, bóveda, assets)
│   │   ├── catalog/                   # Presets, provider-meta y 64 modelos (image, video, audio)
│   │   ├── providers.ts               # Barrel (52 líneas) + groupModelsByFamily + selectores
│   │   ├── server/                    # network-security (SSRF) + adaptadores HTTP (image, video, audio)
│   │   ├── server-providers.ts        # Barrel de compatibilidad (23 líneas)
│   │   ├── client-stream.ts           # Lector SSE compartido (streamAiImageBatch)
│   │   ├── vault-crypto.ts            # Cifrado AES-256-GCM + PBKDF2 310k + IndexedDB Keystore
│   │   ├── export-utils.ts            # Utilidades de exportación, resize, filtros ópticos, moodboard y WebM
│   │   └── google-drive.ts            # OAuth Google Drive, GOOGLE_OAUTH_SCOPES, subida multipart y listado
│   ├── blog.ts                        # Cargador Markdown con triple defensa CWE-22
│   ├── canvas-utils.ts                # lerp, getCanvasCoords, applyBrush, cropImageData
│   ├── image-processing.ts            # applyImageAdjustments (brillo, contraste, exposición, saturación Rec.709)
│   ├── download-utils.ts              # triggerBlobDownload, triggerDataUrlDownload, readFileAsDataUrl, fetchUrlAsFile, downloadCanvasAsImage
│   ├── dictionaries.ts                # Cargador server-only de dictionaries/{es,en}.json
│   ├── seo.ts                         # SITE_URL + buildLocalizedMetadata()
│   ├── i18n.ts                        # resolveIsEnglish() + helper t(isEn, es, en)
│   ├── constants.ts                   # Constantes de Background Remover + datos legados de portada
│   └── utils.ts                       # Helper cn() (clsx + tailwind-merge)
│
├── hooks/                             # Hooks cliente globales (use-copy-feedback, use-file-drop, use-image-history, use-zoom-pan, + shadcn use-mobile/use-toast)
├── dictionaries/                      # es.json y en.json (209 líneas c/u)
├── content/blog/{es,en}/              # Artículos Markdown bilingües con frontmatter YAML
├── public/
│   ├── wasm/                          # Binarios Emscripten: avif_enc, webp_enc, mozjpeg_enc (.wasm + .js)
│   ├── workers/encoder.js             # Web Worker ES Module para compresión WASM off-main-thread
│   ├── demos/                         # Fotos locales de prueba (cat.jpg, car.jpg, coffee.jpg, shoes.jpg, demo-original.png, demo-processed.avif)
│   ├── favicon/ & logos/              # Iconos PWA, site.webmanifest y logotipos oficiales
│   └── sw.js                          # Service Worker compilado por Serwist en producción
├── docs/                              # Capturas y documentación generada (PDF / DOCX / MD)
└── tests/
    ├── unit/                          # 8 suites Vitest (32 tests unitarios y de seguridad)
    └── e2e/                           # 3 suites Playwright (landing-hero, routes-seo-security, studio-tools)
```

---

### 5.2 Reglas de Colocación de Código Nuevo

| Si necesitas agregar… | Dónde colocarlo | Por qué |
| :--- | :--- | :--- |
| Una nueva página pública en español e inglés | `app/[lang]/<ruta>/page.tsx` | Hereda `RootLayout`, `proxy.ts` y metadatos `SITE_URL` vía `lib/seo.ts`. |
| Un nuevo endpoint backend Node.js | `app/api/<dominio>/route.ts` + lógica en `lib/<dominio>/server/` | Mantiene `route.ts` delgado (~30–60 líneas) y la lógica de negocio testeable por Vitest. |
| Una nueva herramienta local de imagen | `components/<slug>/` + registro en `lib/catalog/active-tools.ts` + import `next/dynamic` en `app/[lang]/home-client.tsx` | Aísla dependencias y garantiza que no engorde el bundle de la portada. |
| Un componente visual usado por 2 o más herramientas | `components/studio/` | Evita duplicar encabezados, dropzones o visores de código. |
| Un nuevo modelo de IA en BYOK Studio | `lib/ai-studio/catalog/{image,video,audio}-models.ts` | Se registra automáticamente en `AI_MODELS` y pasa las aserciones de `tests/unit/ai-studio.test.ts`. |
| Un binario `.wasm` o Web Worker estático | `public/wasm/` y `public/workers/` | Evita que Webpack rompa rutas relativas de Emscripten al cargar módulos en runtime. |
| Una prueba de lógica pura o seguridad | `tests/unit/<modulo>.test.ts` | Se ejecuta en <2s en Vitest dentro del job `quality-and-security` de CI. |
| Una prueba de flujo de navegador / cabeceras HTTP | `tests/e2e/<flujo>.spec.ts` | Se ejecuta contra el build real (`next start -p 3099`) en el job `build-and-e2e`. |


---

## 6. Entorno y Puesta en Marcha desde Cero

🟢 **Explicación sencilla (Junior):**  
Para correr ClearCut Studio en tu propia computadora **no necesitas instalar bases de datos, Docker ni servidores externos**. Solo necesitas **Node.js** (el motor que ejecuta JavaScript/TypeScript fuera del navegador) y **pnpm** (el gestor rápido de paquetes que descarga las librerías listadas en `package.json`). En menos de 3 minutos tendrás todas las herramientas locales y la portada corriendo en `http://localhost:3000`.

🟡 **Explicación técnica detallada (Mid):**  
El proyecto fija `"packageManager": "pnpm@12.21.0"` en `package.json:5` y exige **Node.js `>= 22.x`** (`CONTRIBUTING.md:38`, `.github/workflows/ci.yml:35`). Los scripts `dev` y `build` invocan explícitamente `--webpack` (`package.json:7-8`) porque `@serwist/next` (`next.config.mjs:52-62`) usa hooks de Webpack para generar el Service Worker `public/sw.js` en producción (en `development`, Serwist está deshabilitado con `disable: process.env.NODE_ENV === "development"`).

🔴 **Profundización avanzada (Senior):**  
En entorno local sobre `http://localhost:3000`, los navegadores consideran `localhost` como un **Secure Context** (contexto seguro equivalente a HTTPS), lo que permite probar `crypto.subtle` (WebCrypto AES-256-GCM en `lib/ai-studio/vault-crypto.ts`), `SharedArrayBuffer` (gracias a `COOP`+`COEP` de `next.config.mjs:14-21`), `navigator.clipboard` y Web Workers WASM sin necesidad de certificados TLS autofirmados. Sin embargo, si pruebas desde otro dispositivo en red LAN vía IP (`http://192.168.x.x:3000`), el navegador **desactivará** `crypto.subtle` y `SharedArrayBuffer` al no ser contexto seguro; en ese caso debes servir vía HTTPS o túnel TLS.

---

### 6.1 Prerrequisitos Verificados

| Herramienta | Versión requerida | Verificación en terminal | Notas |
| :--- | :--- | :--- | :--- |
| **Node.js** | `>= 22.x` (probado en CI con `22`, local `24.x`) | `node -v` | Necesario para `AbortSignal.any()` / `AbortSignal.timeout()` usados en `lib/ai-studio/server/*`. |
| **pnpm** | `12.21.0` (o `>= 10.x` vía Corepack) | `pnpm -v` | Si usas Corepack: `corepack enable && corepack prepare pnpm@12.21.0 --activate`. |
| **Git** | Cualquier versión reciente | `git --version` | Para clonar y gestionar ramas. |
| **Playwright Chromium / Edge** | Solo para `pnpm test:e2e` | `pnpm exec playwright --version` | En CI usa Chromium (`playwright.config.ts`); localmente en Windows soporta Edge o Chromium. |

---

### 6.2 Instalación y Ejecución Paso a Paso (Reproducible)

```bash
# 1. Clonar el repositorio y entrar al directorio
git clone https://github.com/fabianhermar/clearcut-studio.git
cd clearcut-studio

# 2. Instalar dependencias exactas del lockfile
pnpm install --frozen-lockfile
```
- **Resultado esperado:** Instalación limpia sin errores de pares (`peerDependencies`) y creación de `node_modules/`.
- **Si falla por discrepancia de lockfile en desarrollo local:** ejecuta `pnpm install` (sin `--frozen-lockfile`) y verifica que `pnpm -v` coincida con `12.x`.

```bash
# 3. (Opcional) Configurar variables de entorno solo si usarás OAuth de Google Drive
cp .env.example .env.local
# Edita .env.local y asigna GOOGLE_CLIENT_ID=<tu-client-id>.apps.googleusercontent.com
```
- **Nota:** Todas las herramientas locales y la bóveda BYOK de AI Studio funcionan con **cero variables de entorno** (`CONTRIBUTING.md:55`).

```bash
# 4. Verificar tipado estricto y pruebas unitarias antes de empezar
pnpm typecheck && pnpm test:unit
```
- **Resultado esperado:** `tsc --noEmit` termina con código `0` y Vitest reporta `Test Files 8 passed (8)` y `Tests 32 passed (32)`.

```bash
# 5. Iniciar servidor de desarrollo
pnpm dev
```
- **Resultado esperado:** Next.js 16.4.6 (`--webpack`) escucha en `http://localhost:3000`.
- **Rutas de prueba inmediata:**
  - `http://localhost:3000/` → `proxy.ts` redirige automáticamente a `/es` o `/en` según tu navegador.
  - `http://localhost:3000/es?tool=image-optimizer` → abre el Optimizador WASM.
  - `http://localhost:3000/es?tool=ai-image-streamer` → abre BYOK AI Studio.

```bash
# 6. Compilación de producción y ejecución de pruebas E2E (opcional)
pnpm exec playwright install --with-deps chromium   # Solo la primera vez
pnpm build
pnpm test:e2e
```
- **Resultado esperado:** `pnpm build` genera `.next/` y compila `public/sw.js` vía Serwist; `pnpm test:e2e` levanta `next start -p 3099` (`playwright.config.ts`) y ejecuta las 3 suites E2E.

---

### 6.3 Tabla Completa de Variables de Entorno

| Variable | Obligatoria | Dónde se lee en el código | Propósito exacto | Ejemplo |
| :--- | :---: | :--- | :--- | :--- |
| `GOOGLE_CLIENT_ID` | No *(solo para Google Drive OAuth)* | `app/api/auth/google-drive/start/route.ts:13`, `lib/ai-studio/google-drive.ts:22` | Client ID de aplicación web en Google Cloud Console para iniciar OAuth 2.0 (`drive.file`). Si falta, el endpoint redirige a `/${lang}?tool=ai-image-streamer&drive_error=not_configured`. | `1234567890-abc.apps.googleusercontent.com` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | No *(fallback opcional)* | `app/api/auth/google-drive/start/route.ts:14` | Respaldo leído en servidor si `GOOGLE_CLIENT_ID` no está definido. Prefiera `GOOGLE_CLIENT_ID` para no exponerlo innecesariamente al bundle cliente. | `1234567890-abc.apps.googleusercontent.com` |
| `NODE_ENV` | Automática | `next.config.mjs:55`, `proxy.ts:44,57` | Controla activación de Serwist (`disable` en `development`) y flag `secure: true` de la cookie `NEXT_LOCALE` en producción. | `development` / `production` |
| `CI` | Automática en CI | `playwright.config.ts` | En CI (`CI=true`), Playwright selecciona `Desktop Chrome` en lugar de `Desktop Edge` local y ajusta reintentos. | `true` |

> 📌 **Importante:** Las API keys de proveedores de IA (Gemini, OpenAI, xAI, Flux, Fal.ai, Stability, ElevenLabs, Custom) **NO son variables de entorno del servidor**; cada usuario las introduce y cifra en su propia bóveda del navegador (`lib/ai-studio/vault-crypto.ts`).

---

### 6.4 Errores Comunes de Instalación/Ejecución y Solución

| Error / Síntoma | Causa probable | Solución exacta |
| :--- | :--- | :--- |
| `Error: Cannot find module ...` o fallo al usar `npm install` / `yarn` | El proyecto usa `pnpm-lock.yaml` y `pnpm@12.21.0`. Mezclar gestores corrompe resolución de dependencias. | Elimina `node_modules` y `package-lock.json` si se creó, y ejecuta `pnpm install --frozen-lockfile`. |
| `next build` falla con error de Turbopack/Serwist | Se ejecutó `next build` directamente sin la bandera `--webpack` (`package.json:8`). | Usa siempre `pnpm build` (o `pnpm dev`), nunca `npx next build` sin `--webpack`. |
| `SharedArrayBuffer is not defined` o fallo en ONNX/WASM | Se abrió la app vía IP LAN HTTP no segura o un proxy inverso eliminó `COOP`/`COEP`. | Accede por `http://localhost:3000` o HTTPS real, y verifica en DevTools → Network que existan `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Embedder-Policy: require-corp`. |
| `crypto.subtle is undefined` al crear la Bóveda AES-256 | La página se abrió en un origen HTTP distinto de `localhost` (contexto no seguro). | Usa `http://localhost:3000` en local o HTTPS en staging/producción. |
| `pnpm test:e2e` falla indicando que falta el ejecutable de navegador | No se han descargado los binarios de Playwright. | Ejecuta `pnpm exec playwright install --with-deps chromium` y vuelve a correr `pnpm build && pnpm test:e2e`. |
| Advertencia en `pnpm build`: `ort-wasm-simd-threaded.jsep.*.wasm is 23.9 MB, and won't be precached` | Comportamiento **esperado** de Serwist: evita precachear 23.9 MB en el Service Worker al visitar la portada. | Ninguna acción requerida; el binario se descarga y cachea bajo demanda la primera vez que el usuario abre Background Remover. |
| Redirección `drive_error=not_configured` al conectar Google Drive | No se configuró `GOOGLE_CLIENT_ID` en `.env.local` o falta registrar `http://localhost:3000/google-drive-callback` en Google Cloud Console. | Configura `GOOGLE_CLIENT_ID` en `.env.local`, reinicia `pnpm dev` y autoriza el Redirect URI exacto `/google-drive-callback` en tu cliente OAuth. |


---

## 7. Explicación del Código Módulo por Módulo

### 7.1 Capa Core, Enrutamiento y Configuración

---

#### Módulo 7.1.1 — `proxy.ts` (Next.js 16 Request Proxy — Negociación i18n)

- **Propósito y responsabilidad:** Interceptar toda petición HTTP entrante antes de que llegue al App Router para garantizar que toda URL pública incluya el prefijo de idioma (`/es` o `/en`), recordando la preferencia del usuario en la cookie `NEXT_LOCALE` (`proxy.ts:1-69`).
- **Extracto real del código (`proxy.ts:7-69`):**

```ts
function getLocale(request: NextRequest) {
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && locales.includes(cookieLocale as any)) {
    return cookieLocale;
  }

  const headers = { 'accept-language': request.headers.get('accept-language') || '' };
  const languages = new Negotiator({ headers }).languages();
  return match(languages, locales, defaultLocale);
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname.startsWith('/google-drive-callback') ||
    pathname.includes('.')
  ) {
    return;
  }

  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);
    const normalizedPath = pathname.replace(/^\/+/, '');
    const suffix = normalizedPath ? `/${normalizedPath}` : '';
    const newUrl = new URL(`/${locale}${suffix}${request.nextUrl.search}`, request.url);
    const response = NextResponse.redirect(newUrl);
    response.cookies.set('NEXT_LOCALE', locale, {
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production',
    });
    return response;
  }

  const pathLocale = pathname.split('/')[1];
  if (locales.includes(pathLocale as any)) {
    const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
    if (cookieLocale !== pathLocale) {
      const response = NextResponse.next();
      response.cookies.set('NEXT_LOCALE', pathLocale, {
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      });
      return response;
    }
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|logos|demos|wasm|workers|.*\\.).*)',
  ],
};
```

- **Explicación bloque por bloque:**
  - `getLocale` (líneas 7–16): Primero respeta la cookie `NEXT_LOCALE` si contiene un idioma válido (`locales = ['en', 'es']`). Si no existe cookie, analiza la cabecera HTTP `Accept-Language` con `Negotiator` y la empareja contra `locales` con `@formatjs/intl-localematcher` (cayendo en `defaultLocale = 'en'`).
  - **Guardas de exclusión** (líneas 21–29 y `config.matcher` 64–69): Excluyen `/api`, `/_next`, `/wasm`, `/workers`, `/google-drive-callback` y rutas con extensión (`.wasm`, `.js`, `.png`). *Qué pasaría si se quita:* `/google-drive-callback` se redirigiría a `/es/google-drive-callback` rompiendo el Redirect URI registrado en Google Cloud, y los binarios `/wasm/*.wasm` darían 404.
  - **Redirección sin prefijo** (líneas 31–47): Si el usuario visita `/?tool=image-optimizer`, preserva exactamente `request.nextUrl.search` y redirige a `/es?tool=image-optimizer` fijando la cookie.
  - **Sincronización de cookie** (líneas 49–61): Si el usuario cambia de idioma manualmente navegando de `/es` a `/en`, actualiza `NEXT_LOCALE=en` en la respuesta sin redirigir.
- **Entradas / Salidas / Efectos secundarios:** Entrada: `NextRequest`. Salida: `NextResponse.redirect` (HTTP 307), `NextResponse.next()` con `Set-Cookie` o `undefined` (pasa sin cambios). Efecto secundario: escritura de cookie `NEXT_LOCALE` (`sameSite: 'lax'`, `secure` en producción).
- **Ejemplo concreto:**
  - *Entrada:* `GET /?tool=exif-stripper` con `Accept-Language: es-MX,es;q=0.9` y sin cookie.
  - *Salida:* `307 Temporary Redirect` hacia `/es?tool=exif-stripper` + `Set-Cookie: NEXT_LOCALE=es; Path=/; SameSite=Lax`.
- **Dependencias:** `lib/dictionaries.ts` (`locales`, `defaultLocale`), `negotiator`, `@formatjs/intl-localematcher`.
- 🟢 **Junior:** Es el recepcionista del edificio: si llegas sin decir en qué idioma hablas, mira tu pasaporte (`Accept-Language`) y te dirige al pasillo `/es` o `/en` dándote una pulsera (`NEXT_LOCALE`) para recordarlo la próxima vez.
- 🟡 **Mid:** Mantiene el query string intacto (`request.nextUrl.search`) para que enlaces profundos como `/?tool=favicon-generator` nunca pierdan el parámetro `?tool=`.
- 🔴 **Senior:** En Next.js 16 `proxy.ts` reemplaza `middleware.ts`. Nota un detalle sutil: `defaultLocale` en `lib/dictionaries.ts:9` es `'en'`, mientras `app/[lang]/page.tsx:30` marca `"x-default": "/es"`. Si un bot sin `Accept-Language` llega a `/`, será redirigido a `/en` pero la etiqueta SEO `x-default` apunta a `/es` (registrado en Cap. 17 como mejora de consistencia).

---

#### Módulo 7.1.2 — `next.config.mjs` (Cabeceras de Seguridad y Compilación PWA)

- **Propósito y responsabilidad:** Desactivar la cabecera `X-Powered-By`, inyectar cabeceras de seguridad HTTP y aislamiento Cross-Origin en todas las rutas `/(.*)`, y envolver la configuración con `@serwist/next` para compilar `app/sw.ts` en `public/sw.js` (`next.config.mjs:1-62`).
- **Extracto real del código (`next.config.mjs:4-62`):**

```js
const nextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
        ],
      },
    ]
  },
}

const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  globPublicPatterns: ["favicon/*", "logos/*"],
});

export default withSerwist(nextConfig);
```

- **Qué pasaría si se quita o cambia:**
  - Quitar `COOP` o `COEP` rompe `SharedArrayBuffer`, degradando el rendimiento de ONNX Runtime Web y haciendo fallar la aserción de `tests/e2e/routes-seo-security.spec.ts:60-61`.
  - Quitar `poweredByHeader: false` hace fallar `expect(headers["x-powered-by"]).toBeUndefined()` en `routes-seo-security.spec.ts:67`.
  - Cambiar `globPublicPatterns` para incluir `wasm/*` o `demos/*` inflaría la descarga inicial del Service Worker en varios megabytes.
- 🟢 **Junior:** Es el tablero de interruptores generales del edificio: activa las cerraduras de seguridad (`DENY`, `HSTS`, `nosniff`), abre el modo turbo para WebAssembly (`COOP`/`COEP`) y construye el modo offline (PWA).
- 🟡 **Mid:** `images: { unoptimized: true }` evita que Next.js procese imágenes locales vía `/_next/image` en servidor, coherente con el enfoque estático y rápido.
- 🔴 **Senior:** Falta una cabecera `Content-Security-Policy` explícita (deuda P0 en Cap. 17) y `COEP: require-corp` implica que cualquier `<script>` o `<img>` de terceros sin cabecera `Cross-Origin-Resource-Policy: cross-origin` será bloqueado por el navegador.

---

#### Módulo 7.1.3 — `lib/dictionaries.ts` y `lib/i18n.ts` (Carga de Traducciones)

- **Propósito y responsabilidad:** `lib/dictionaries.ts` carga los diccionarios JSON exclusivamente en servidor (`server-only`) con protección contra *prototype pollution*; `lib/i18n.ts` ofrece helpers ligeros para Client Components (`resolveIsEnglish`, `t`).
- **Extracto real (`lib/dictionaries.ts:1-17` y `lib/i18n.ts:9-15`):**

```ts
// lib/dictionaries.ts
import 'server-only';

const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  es: () => import('@/dictionaries/es.json').then((module) => module.default),
};

export type Locale = keyof typeof dictionaries;
export const defaultLocale: Locale = 'en';
export const locales: Locale[] = ['en', 'es'];

export const getDictionary = async (locale: Locale) => {
  if (!Object.prototype.hasOwnProperty.call(dictionaries, locale)) {
    return dictionaries[defaultLocale]();
  }
  return dictionaries[locale]();
};
```

```ts
// lib/i18n.ts
export function resolveIsEnglish(lang?: string, dict?: { header?: { features?: string } }): boolean {
  return lang === "en" || dict?.header?.features === "Features";
}

export function t(isEn: boolean, es: string, en: string): string {
  return isEn ? en : es;
}
```

- **Por qué se hizo así:** `Object.prototype.hasOwnProperty.call(dictionaries, locale)` evita que un parámetro malicioso como `/constructor` o `/__proto__` acceda a propiedades heredadas del prototipo de `Object` e intente invocarlas como función.
- **Ejemplo concreto:** `await getDictionary("fr" as Locale)` → no está en `dictionaries`, devuelve el contenido de `dictionaries/en.json`. `t(false, "Descargar", "Download")` → `"Descargar"`.
- 🟢 **Junior:** `getDictionary` abre el diccionario de español o inglés en el servidor; si le piden un idioma que no existe, entrega inglés sin fallar.
- 🟡 **Mid:** Gracias a los imports dinámicos `() => import(...)`, en cada petición solo se carga el JSON del idioma solicitado.
- 🔴 **Senior:** La directiva `import 'server-only'` impide que los 209 renglones de ambos JSON viajen duplicados al bundle cliente si alguien importa `lib/dictionaries.ts` desde un componente `"use client"`.

---

#### Módulo 7.1.4 — `app/[lang]/page.tsx` y `app/[lang]/home-client.tsx` (Portada y Lanzador Dinámico)

- **Propósito y responsabilidad:** `page.tsx` (Server Component) genera los metadatos SEO localizados, resuelve `?tool=` en el servidor y pasa `dict`, `lang` e `initialTool` a `HomeClient`. `home-client.tsx` (Client Component) sincroniza el parámetro `?tool=` con el navegador y alterna entre la Landing Page y los 9 workspaces cargados perezosamente vía `next/dynamic` (`app/[lang]/home-client.tsx:31-162`).
- **Extracto real (`app/[lang]/page.tsx:49-71` y `app/[lang]/home-client.tsx:33-80,130-161`):**

```tsx
// app/[lang]/page.tsx
export default async function Home({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{ tool?: string | string[] }>;
}) {
  const { lang } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const rawTool = Array.isArray(resolvedSearchParams?.tool)
    ? resolvedSearchParams.tool[0]
    : resolvedSearchParams?.tool;
  const initialTool = resolveToolSlug(rawTool ?? null);
  const dict = await getDictionary(lang as Locale);

  return <HomeClient dict={dict} lang={lang as Locale} initialTool={initialTool} />;
}
```

```tsx
// app/[lang]/home-client.tsx (fragmento)
const ImageOptimizerApp = dynamic(
  () => import("@/components/image-optimizer/image-optimizer-app"),
  { loading: ToolWorkspaceLoader }
);
// ... (idéntico para las otras 8 herramientas)

function ToolQuerySync({ onSync }: { onSync: (slug: ToolSlug | null) => void }) {
  const searchParams = useSearchParams();
  const resolved = resolveToolSlug(searchParams.get("tool"));
  useEffect(() => { onSync(resolved); }, [resolved, onSync]);
  return null;
}
```

- **Explicación y efectos secundarios:**
  - En `openToolWithFile(slug, file)` (`home-client.tsx:104-113`), se crea un `URL.createObjectURL(file)` para pasarlo directamente al editor y en `handleClose()` (`home-client.tsx:119-127`) se invoca `URL.revokeObjectURL(selectedImage)` cuando empieza por `blob:` para evitar fugas de memoria RAM.
  - `<ToolQuerySync />` está aislado dentro de `<Suspense fallback={null}>` (`home-client.tsx:165-167`) porque Next.js exige un límite `Suspense` alrededor de `useSearchParams()`.
- **Ejemplo concreto:**
  - *Entrada:* Usuario navega a `/es?tool=optimizer` (alias).
  - *Salida:* `resolveToolSlug("optimizer")` devuelve `"image-optimizer"`, `HomeClient` inicia con `activeTool = "image-optimizer"`, descarga únicamente el chunk `image-optimizer-app` mostrando `ToolWorkspaceLoader` y monta el workspace.
- 🟢 **Junior:** `page.tsx` prepara la mesa en el servidor; `home-client.tsx` es el control remoto en tu navegador que cambia de canal entre la portada y cada herramienta descargando solo el canal que estás viendo.
- 🟡 **Mid:** El manejo de `Array.isArray(resolvedSearchParams?.tool)` protege contra URLs repetidas como `?tool=exif&tool=optimizer`.
- 🔴 **Senior:** Pasar de 9 imports estáticos a `next/dynamic` eliminó librerías pesadas (`jszip`, `exifr`, `colorthief`, `html-to-image`, paneles de AI Studio) del bundle inicial de la portada. Como limitación SEO actual, todas las herramientas comparten el mismo `canonical: "/${lang}"` porque usan query params (`?tool=`) en lugar de segmentos de ruta propios.

---

#### Módulo 7.1.5 — `lib/tools-catalog.ts` + `lib/catalog/*` y `lib/seo.ts`

- **Propósito y responsabilidad:** `lib/tools-catalog.ts` (34 líneas) re-exporta los tipos (`lib/catalog/types.ts`), las 7 herramientas activas (`active-tools.ts`) y las 9 del roadmap (`upcoming-tools.ts`), y expone `resolveToolSlug()` y `getToolBySlug()`. `lib/seo.ts` (51 líneas) centraliza `SITE_URL = "https://studio.fabianh.me"` y `buildLocalizedMetadata()`.
- **Extracto real (`lib/tools-catalog.ts:11-34`):**

```ts
const IMPLEMENTED_SLUGS: ToolSlug[] = [
  "ai-image-streamer", "background-remover", "image-optimizer",
  "exif-stripper", "favicon-generator", "gradient-extractor",
  "aspect-ratio-fitter", "batch-watermarker", "mockup-generator",
];

export function resolveToolSlug(param: string | null): ToolSlug | null {
  if (!param) return null;
  const normalized = param.trim().toLowerCase();
  for (const tool of ALL_STUDIO_TOOLS) {
    if (
      IMPLEMENTED_SLUGS.includes(tool.slug) &&
      (tool.slug === normalized || tool.aliases.includes(normalized))
    ) {
      return tool.slug;
    }
  }
  return null;
}
```

- **Ejemplo concreto:** `resolveToolSlug("  BG-REMOVER ")` → `"background-remover"`; `resolveToolSlug("magic-eraser")` → `null` (no está en `IMPLEMENTED_SLUGS`).
- **Dependencias:** Consumido por `app/[lang]/page.tsx`, `home-client.tsx`, `Header`, `HeroSection`, `ToolsCatalogSection`, `WorkspaceHeader`, `StudioDropzone` y `tests/unit/tools-catalog.test.ts`.

---

#### Módulo 7.1.6 — `app/sw.ts`, `app/robots.ts` y `app/sitemap.ts` (PWA y Descubrimiento SEO)

- **Propósito y responsabilidad:**
  - `app/sw.ts` (31 líneas): configura `Serwist` con `precacheEntries: self.__SW_MANIFEST`, `skipWaiting: true`, `clientsClaim: true`, `navigationPreload: true`, `runtimeCaching: defaultCache` y fallback de documentos a `/~offline`.
  - `app/robots.ts` (13 líneas): permite `userAgent: "*"` en `/` y declara `sitemap: "https://studio.fabianh.me/sitemap.xml"`.
  - `app/sitemap.ts` (44 líneas): recorre `["es", "en"]` para las 7 rutas estáticas más `getBlogPosts(lang)` generando `alternates.languages` por cada ruta.
- 🟢 **Junior:** `sw.ts` es el guardia offline de tu navegador; `robots.ts` y `sitemap.ts` son el mapa que le dice a Google qué páginas existen para indexarlas.
- 🟡 **Mid:** `skipWaiting: true` + `clientsClaim: true` garantizan que una nueva versión del Service Worker tome control en cuanto se instala, evitando versiones antiguas atrapadas en caché.
- 🔴 **Senior:** `app/robots.ts` y `app/sitemap.ts` todavía tienen `"https://studio.fabianh.me"` literal; pueden importar `SITE_URL` desde `lib/seo.ts` para tener un único punto de cambio si el dominio oficial migra a `ccut.app`.


---

### 7.2 Primitivas de Estudio, Landing, Hero 6 Lentes y Blog

---

#### Módulo 7.2.1 — `components/studio/studio-dropzone.tsx` y `tool-upload-shell.tsx`

- **Propósito y responsabilidad:** Proveer una única superficie estandarizada de ingesta de archivos para las 8 herramientas locales: drag-and-drop accesible por teclado, `input[type="file"]`, pegado global `Ctrl+V`, validación de formato/peso con toasts de Sonner, muestras rápidas y pie de 3 especificaciones (`studio-dropzone.tsx:1-376`, `tool-upload-shell.tsx:1-49`).
- **Extracto real (`components/studio/studio-dropzone.tsx:108-123` y `tool-upload-shell.tsx:26-49`):**

```tsx
// components/studio/studio-dropzone.tsx
const dispatchRef = useRef(validateAndDispatch);
dispatchRef.current = validateAndDispatch;

useEffect(() => {
  const onPaste = (e: ClipboardEvent) => {
    const files = e.clipboardData?.files;
    if (files && files.length > 0) {
      dispatchRef.current(files);
    }
  };
  window.addEventListener("paste", onPaste);
  return () => window.removeEventListener("paste", onPaste);
}, []);
```

```tsx
// components/studio/tool-upload-shell.tsx
export function ToolUploadShell({
  slug, lang = "es", subtitle, onClose, errorMessage, footer, ...dropzoneProps
}: ToolUploadShellProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WorkspaceHeader slug={slug} lang={lang} onClose={onClose} subtitle={subtitle} />
      <main className="flex-1 flex flex-col items-center justify-center">
        {errorMessage && (
          <div role="alert" className="w-full max-w-2xl mt-6 mx-4 p-4 rounded-xl bg-destructive/10 border border-destructive/25 text-destructive text-sm font-medium">
            {errorMessage}
          </div>
        )}
        <StudioDropzone slug={slug} lang={lang} embedded {...dropzoneProps} />
        {footer}
      </main>
    </div>
  );
}
```

- **Por qué se hizo así:** Antes de la refactorización, `useEffect` no tenía array de dependencias y re-suscribía `window.addEventListener("paste")` en cada render; además, las 8 pantallas `upload-section.tsx` duplicaban ~40 líneas del envoltorio `WorkspaceHeader + main`. Usar `dispatchRef` con `[]` estabiliza la suscripción y `embedded` evita anidar `min-h-screen` duplicados.
- **Ejemplo concreto:** El usuario pega una captura con `Ctrl+V` → `validateAndDispatch()` valida extensión/MIME (`image/*` o `avif|webp|png|jpg|svg|bmp|gif|ico`), advierte si supera `maxSizeMB` (por defecto `25 MB`) y dispara `onFileSelect(file)` o `onFilesSelect(files)` si `multiple={true}`.
- 🟢 **Junior:** Es la "puerta de entrada" común de todas las herramientas: acepta archivos arrastrados, seleccionados o pegados desde el portapapeles.
- 🟡 **Mid:** Preserva `<input type="file">` montado en el DOM y `<header>` visible, contratos verificados por `tests/e2e/studio-tools.spec.ts:16-20`.
- 🔴 **Senior:** Centralizar la ingesta garantiza que mejoras futuras (p. ej. validación de *magic bytes* o límite duro de megapíxeles contra bombas de descompresión) se apliquen simultáneamente a las 8 herramientas.

---

#### Módulo 7.2.2 — `components/studio/darkroom-code-panel.tsx` y `hooks/use-copy-feedback.ts`

- **Propósito y responsabilidad:** `DarkroomCodePanel` (`97 líneas`) estandariza el visor oscuro de código `<pre><code>` con pestañas opcionales y botón de copiado compartido por `favicon-generator`, `gradient-extractor` y `exif-stripper`. `useCopyFeedback` (`31 líneas`) encapsula `navigator.clipboard.writeText()` con limpieza segura de `setTimeout` al desmontar.
- **Dependencias:** `lucide-react` (`Check`, `Copy`).
- **Ejemplo concreto:** En `exif-stripper`, `<DarkroomCodePanel title="FORENSIC_AUDIT_REPORT.JSON" code={forensicJsonReport} ... />` renderiza el JSON forense verificado por `tests/e2e/studio-tools.spec.ts:66`.

---

#### Módulo 7.2.3 — `components/landing/hero-section.tsx` y `components/landing/hero/*` (Mesa Óptica de 6 Lentes)

- **Propósito y responsabilidad:** Renderizar la portada interactiva "Local Optical Bench" con 6 lentes demostrativos, atajos de teclado `1–6`, control deslizante accesible (`role="slider"`), arrastrar-y-soltar global sobre toda la sección y muestreo real de píxeles en Canvas (`hero-section.tsx` + 9 módulos en `components/landing/hero/`).
- **Arquitectura modular tras la refactorización:**
  - `hero/hero-constants.ts` (117 líneas): metadatos `LENSES`, `QUALITY_PRESETS`, `RATIO_PRESETS`, `EXIF_LEAKS` y `rgbToHex()`.
  - `hero/hero-drag-overlay.tsx` (35 líneas): capa magnética al arrastrar una foto desde el sistema operativo.
  - `hero/hero-cartridge-console.tsx` (164 líneas): consola derecha de 6 cartuchos (`role="tablist"` / `role="tab"`).
  - `hero/lenses/`: 6 componentes independientes (`alpha-cutout-lens`, `wasm-optimizer-lens`, `exif-xray-lens`, `aspect-fitter-lens`, `colorimeter-lens`, `favicon-pwa-lens`).
- **Efectos secundarios y accesibilidad:**
  - El barrido automático de la lupa (`requestAnimationFrame`) se desactiva automáticamente si `window.matchMedia("(prefers-reduced-motion: reduce)").matches` o tras la primera interacción del usuario.
  - El listener global `keydown` ignora teclas cuando el foco está en `INPUT`, `TEXTAREA` o `SELECT` para no interferir con formularios.
- 🟢 **Junior:** En lugar de capturas estáticas, la portada es un banco de pruebas real donde puedes cambiar entre 6 herramientas con las teclas `1` a `6` o soltar tu foto directamente encima para abrirla.
- 🟡 **Mid:** Al soltar o pegar una foto en el Hero, `handleIncomingFile()` invoca `onLaunchToolWithFile(activeLens, file)` en `HomeClient`, abriendo inmediatamente la herramienta correspondiente con ese archivo precargado (`tests/e2e/studio-tools.spec.ts:23-37`).
- 🔴 **Senior:** La descomposición de `hero-section.tsx` (1,641 → 662 líneas) aísla cada lente de modo que un cambio en el simulador de favicons no arriesga romper el muestreo de píxeles del colorímetro ni el estado del `role="slider"`.

---

#### Módulo 7.2.4 — `components/landing/cta-section.tsx` y `privacy-sandbox-animation.tsx`

- **Propósito y responsabilidad:** `AboutSection` (en `cta-section.tsx`) combina una traza visual de DevTools (`0 B` enviados) con `DeferredPrivacySandbox`, que usa `IntersectionObserver` (`rootMargin: "260px"`) antes de montar `next/dynamic(() => import("./privacy-sandbox-animation"), { ssr: false })`. `privacy-sandbox-animation.tsx` (1,293 líneas) ejecuta una simulación HiDPI en Canvas 2D con `ResizeObserver`, `visibilitychange` (pausa al cambiar de pestaña) y soporte para `prefers-reduced-motion`.
- 🔴 **Senior (Deuda técnica identificada):** `privacy-sandbox-animation.tsx` sigue concentrando primitivas de dibujo y motor de física en un solo archivo; es candidato prioritario P1 para extraerse a `components/landing/privacy-sandbox/` (Cap. 17).

---

#### Módulo 7.2.5 — `lib/blog.ts` y `components/blog/*` (Motor Markdown Seguro contra CWE-22)

- **Propósito y responsabilidad:** Leer archivos `.md` de `content/blog/{es,en}/` en servidor usando `gray-matter`, calcular tiempo de lectura a 200 palabras/minuto y bloquear cualquier ataque de *Path Traversal* (**CWE-22**, intento de leer archivos arbitrarios del servidor mediante `../`) (`lib/blog.ts:23-111`).
- **Extracto real (`lib/blog.ts:23-25, 86-101`):**

```ts
const contentDirectory = path.resolve(process.cwd(), 'content', 'blog');
const ALLOWED_LANGS = new Set(['es', 'en']);
const VALID_SLUG_REGEX = /^[a-z0-9-]+$/i;

export function getBlogPost(lang: string, slug: string): BlogPost | null {
  if (!ALLOWED_LANGS.has(lang) || !VALID_SLUG_REGEX.test(slug)) {
    return null;
  }

  const langDirectory = path.resolve(contentDirectory, lang);
  const fullPath = path.resolve(langDirectory, `${slug}.md`);

  if (!fullPath.startsWith(langDirectory + path.sep)) {
    return null;
  }

  if (!fs.existsSync(fullPath)) {
    return null;
  }
  // ...
}
```

- **Explicación línea por línea:**
  1. Línea 87: Valida `lang` contra lista blanca `ALLOWED_LANGS` y `slug` contra `/^[a-z0-9-]+$/i` (rechaza puntos, barras `/` o `\` y secuencias codificadas).
  2. Líneas 91–96: Resuelve rutas canónicas con `path.resolve()` y comprueba que `fullPath` empiece estrictamente por `langDirectory + path.sep` (defensa en profundidad incluso si cambiara el regex).
  3. En `app/[lang]/blog/[slug]/page.tsx`, cuando `getBlogPost()` devuelve `null`, se invoca `notFound()` retornando HTTP `404`.
- **Ejemplo concreto:**
  - *Entrada válida:* `getBlogPost("es", "como-eliminar-fondos")` → devuelve `{ slug, metadata, content, readingTime }`.
  - *Entrada maliciosa:* `getBlogPost("es", "../../README")` → rechazado en línea 87 → devuelve `null` → HTTP `404` (`tests/unit/blog-security.test.ts`, `tests/e2e/routes-seo-security.spec.ts:70-81`).
- **Componentes UI asociados (`components/blog/`):** `BlogHero` (destacado), `BlogCard` (tarjeta), `BlogFilters` (filtros URL `?category`, `?q` con debounce 250ms, `?sort`), `CopyUrlButton` (toast Sonner) y `AccessibilityTools` (tamaño de fuente `prose-base..2xl` y modo `high-contrast`).
- 🟢 **Junior:** El blog lee archivos de texto `.md` del disco, pero antes de abrir cualquier archivo comprueba tres veces que el nombre pedido sea seguro y esté dentro de la carpeta del blog.
- 🟡 **Mid:** Las páginas del blog son Server Components; el filtrado de índice (`app/[lang]/blog/page.tsx`) se realiza en servidor a partir de `searchParams`.
- 🔴 **Senior:** `AccessibilityTools` inyecta actualmente una etiqueta `<style>` con `dangerouslySetInnerHTML` para `.high-contrast`; mover esas reglas a `app/globals.css` eliminaría el único `dangerouslySetInnerHTML` de ese módulo y facilitaría una CSP estricta sin `unsafe-inline`.


---

### 7.3 Herramientas Locales — Grupo A (`background-remover`, `image-optimizer`, `favicon-generator`)

---

#### Módulo 7.3.1 — `components/background-remover/` + `lib/canvas-utils.ts` + `lib/image-processing.ts`

- **Propósito y responsabilidad:** Eliminar el fondo de cualquier fotografía en el navegador con segmentación neuronal (`@imgly/background-removal` sobre ONNX Runtime Web + WASM), ofrecer edición manual de máscara con pincel radial (`applyBrush`), recorte (`cropImageData`), ajustes de color CPU (`applyImageAdjustments`), historial Undo/Redo (`hooks/use-image-history.ts`) y exportación con fondo mate opcional (`lib/download-utils.ts`).
- **Extracto real (`components/background-remover/background-remover-app.tsx:37-54` y `lib/canvas-utils.ts:24-74`):**

```ts
// components/background-remover/background-remover-app.tsx
const [{ removeBackground }, response] = await Promise.all([
  import("@imgly/background-removal"),
  fetch(imageSrc),
]);
const blob = await response.blob();

const result = await removeBackground(blob, {
  progress: (_key, current, total) => {
    if (cancelledRef.current || !total) return;
    const percentage = Math.round((current / total) * 100);
    setProgress(percentage);
  },
});

if (cancelledRef.current) return;
const url = URL.createObjectURL(result);
setProcessedImage(url);
```

```ts
// lib/canvas-utils.ts (fragmento de applyBrush)
const radius = brushSize / 2;
for (let py = Math.max(0, Math.floor(y - radius)); py < Math.min(canvasHeight, Math.ceil(y + radius)); py++) {
  for (let px = Math.max(0, Math.floor(x - radius)); px < Math.min(canvasWidth, Math.ceil(x + radius)); px++) {
    const dist = Math.sqrt((px - x) ** 2 + (py - y) ** 2);
    if (dist > radius) continue;
    const strength = 1 - dist / radius;
    const idx = (py * canvasWidth + px) * 4;
    if (tool === "recover") {
      newImageData.data[idx]     = lerp(newImageData.data[idx],     originalImageData.data[idx],     strength);
      newImageData.data[idx + 1] = lerp(newImageData.data[idx + 1], originalImageData.data[idx + 1], strength);
      newImageData.data[idx + 2] = lerp(newImageData.data[idx + 2], originalImageData.data[idx + 2], strength);
      newImageData.data[idx + 3] = lerp(newImageData.data[idx + 3], originalImageData.data[idx + 3], strength);
    } else if (tool === "erase") {
      newImageData.data[idx + 3] = lerp(newImageData.data[idx + 3], 0, strength);
    }
  }
}
```

- **Explicación bloque por bloque:**
  - `Promise.all([import("@imgly/background-removal"), fetch(imageSrc)])`: descarga la librería ONNX/WASM bajo demanda en paralelo con la lectura del archivo local, evitando cargar el runtime IA si el usuario solo abrió la pantalla de ingesta.
  - `cancelledRef`: previene *race conditions* (condiciones de carrera) si el usuario cancela o cambia de foto mientras el modelo todavía procesa.
  - `applyBrush`: recorre solo la caja delimitadora `[x - radius, x + radius]` en lugar de toda la imagen. Con `strength = 1 - dist / radius` crea un borde suave (*feathering*): `"recover"` interpola RGBA hacia la foto original y `"erase"` lleva únicamente el canal alfa (`idx + 3`) hacia `0`.
  - `applyImageAdjustments` (`lib/image-processing.ts:7-57`): omite píxeles totalmente transparentes (`if (data[i + 3] === 0) continue;`) y aplica exposición, brillo, contraste y saturación con luminancia Rec.709 (`0.2126*r + 0.7152*g + 0.0722*b`).
- **Entradas / Salidas / Errores:** Entrada: `File` o URL de muestra. Salida: PNG con canal alfa en `<ImageEditor>` descargable como PNG, WebP, AVIF o JPG (`downloadCanvasAsImage`). Si falla la inferencia o el formato, captura el error en `try/catch`, limpia `originalImage` y muestra banner accesible `role="alert"`.
- **Ejemplo concreto:** Foto `cat.jpg` (1200×900) → `removeBackground` devuelve `Blob` (`image/png`) con fondo transparente → pincel `"erase"` en `(400, 300)` con `brushSize = 40` reduce gradualmente el alfa en un círculo de radio `20px` → `downloadCanvasAsImage(canvas, "jpg", "cat")` compone automáticamente fondo `#ffffff` antes de codificar JPEG.
- 🟢 **Junior:** La IA recorta el sujeto automáticamente como unas tijeras inteligentes; si te faltó un mechón de pelo o sobró un trozo de fondo, pasas un pincel mágico que restaura o borra suavemente sin dejar bordes dentados.
- 🟡 **Mid:** `useImageHistory()` clona el `Uint8ClampedArray` en cada paso de Undo/Redo; al terminar un trazo, el editor guarda una instantánea inmutable para poder retroceder sin corrupción de estado.
- 🔴 **Senior:** La complejidad de `applyBrush` es O(r²) por evento de puntero y crea un nuevo `ImageData` completo en cada llamada (`new Uint8ClampedArray(currentImageData.data)`). En imágenes 4K (>12 MP) con arrastre rápido, mutar un buffer de trabajo durante el trazo y clonar solo en `pointerup` reduciría drásticamente la presión de recolección de basura (GC).

---

#### Módulo 7.3.2 — `components/image-optimizer/` + `public/workers/encoder.js` + `public/wasm/*.wasm`

- **Propósito y responsabilidad:** Comprimir y convertir imágenes a **AVIF (`libavif`)**, **WebP (`libwebp`)**, **MozJPEG** y **PNG** directamente en el navegador sin bloquear la UI, con comparador visual Split/Lupa (`ComparisonSlider`) y telemetría exacta de ahorro en bytes (`OptimizerStats`).
- **Extracto real (`components/image-optimizer/optimizer-workspace.tsx:47-94` y `public/workers/encoder.js:14-50,122-149`):**

```ts
// components/image-optimizer/optimizer-workspace.tsx
function getWorker(): Worker {
  if (worker) return worker;
  worker = new Worker("/workers/encoder.js", { type: "module" });
  worker.onmessage = (e) => {
    const { id, success, buffer, mimeType, error } = e.data;
    const p = pending.get(id);
    if (!p) return;
    pending.delete(id);
    if (success) p.resolve(new Blob([buffer], { type: mimeType }));
    else p.reject(new Error(error || "Encoding failed"));
  };
  return worker;
}

function encodeViaWorker(format: ImageFormat, imageData: ImageData, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const id = ++requestId;
    pending.set(id, { resolve, reject });
    const pixelBuffer = imageData.data.buffer.slice(0);
    getWorker().postMessage(
      { id, format, pixelData: pixelBuffer, width: imageData.width, height: imageData.height, quality },
      [pixelBuffer]
    );
  });
}
```

```js
// public/workers/encoder.js
const moduleCache = {};
async function loadModule(wasmJsPath) {
  if (moduleCache[wasmJsPath]) return moduleCache[wasmJsPath];
  const { default: factory } = await import(wasmJsPath);
  const mod = await factory({ noInitialRun: true });
  moduleCache[wasmJsPath] = mod;
  return mod;
}

async function encodeAvif(pixelData, width, height, quality) {
  const mod = await loadModule('/wasm/avif_enc.js');
  const result = mod.encode(pixelData, width, height, {
    quality: Math.max(0, Math.min(100, quality)), qualityAlpha: -1,
    speed: 8, subsample: 1, bitDepth: 8, lossless: false, /* ... */
  });
  if (!result) throw new Error('AVIF encoding returned null');
  return { buffer: result.buffer, mimeType: 'image/avif' };
}

self.onmessage = async (e) => {
  const { id, format, pixelData, width, height, quality } = e.data;
  try {
    const pixels = new Uint8Array(pixelData);
    // switch(format): 'avif' | 'webp' | 'jpeg'
    self.postMessage({ id, success: true, buffer: result.buffer, mimeType: result.mimeType }, [result.buffer]);
  } catch (err) {
    self.postMessage({ id, success: false, error: err.message || String(err) });
  }
};
```

- **Por qué se hizo así:**
  - Un mapa `pending = new Map<number, { resolve, reject }>()` correlaciona cada petición mediante `requestId` incremental para manejar peticiones solapadas si el usuario mueve el slider rápidamente.
  - `pixelBuffer = imageData.data.buffer.slice(0)` + transferencia `[pixelBuffer]` entrega la propiedad del buffer al Worker en O(1) sin congelar React.
  - `moduleCache` evita descargar e instanciar el `.wasm` más de una vez por sesión.
- **Ejemplo concreto:** `cat.jpg` (180 KB) → formato `avif`, `quality: 55`, escala `100%` → Worker carga `/wasm/avif_enc.js` + `/wasm/avif_enc.wasm`, comprime con `speed: 8` y YUV 4:2:0 → retorna `Blob` `image/avif` (~28 KB, `-84%`).
- 🟢 **Junior:** El Worker es un ayudante trabajando en otra habitación: le pasas la bandeja de píxeles sin hacer fotocopias, él usa su prensa profesional (WASM) y te devuelve el archivo ligero listo para descargar.
- 🟡 **Mid:** Para PNG (`WASM_FORMATS` no incluye `"png"`), `optimizer-workspace.tsx` usa directamente `canvas.toBlob("image/png")` sin invocar al Worker.
- 🔴 **Senior:** Si el usuario arrastra el slider de calidad muy rápido, el debounce de 220 ms filtra llamadas intermedias, pero una codificación AVIF pesada ya iniciada dentro del Worker no es cancelable a mitad de ejecución (Emscripten síncrono); el mapa `pending` descarta visualmente resultados obsoletos al comparar el último estado en React.

---

#### Módulo 7.3.3 — `components/favicon-generator/` (`generator.ts`, `editor-section.tsx` y 5 subcomponentes)

- **Propósito y responsabilidad:** Previsualizar un logotipo en 4 superficies reales (Chrome claro/oscuro, Google SERP, iOS Home Screen, Android Adaptive + PWA Splash) y generar un paquete `.zip` completo con PNGs de 16 a 512px, un archivo binario `.ico` multiresolución real, `site.webmanifest`, etiquetas HTML `<head>`, código Next.js `Metadata` y `browserconfig.xml`.
- **Extracto real (`components/favicon-generator/generator.ts:48-89`):**

```ts
export function encodePngsToIco(
  entries: Array<{ size: number; pngBytes: Uint8Array }>
): Uint8Array {
  const count = entries.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirTotalSize = headerSize + count * dirEntrySize;

  let totalBytes = dirTotalSize;
  for (const entry of entries) totalBytes += entry.pngBytes.byteLength;

  const buffer = new ArrayBuffer(totalBytes);
  const view = new DataView(buffer);
  const out = new Uint8Array(buffer);

  // ICONDIR header (6 bytes)
  view.setUint16(0, 0, true); // Reserved (must be 0)
  view.setUint16(2, 1, true); // Type: 1 = ICO
  view.setUint16(4, count, true); // Number of images

  let dataOffset = dirTotalSize;
  entries.forEach((entry, index) => {
    const entryOffset = headerSize + index * dirEntrySize;
    const dim = entry.size >= 256 ? 0 : entry.size;
    view.setUint8(entryOffset, dim);
    view.setUint8(entryOffset + 1, dim);
    view.setUint8(entryOffset + 2, 0);
    view.setUint8(entryOffset + 3, 0);
    view.setUint16(entryOffset + 4, 1, true);
    view.setUint16(entryOffset + 6, 32, true);
    view.setUint32(entryOffset + 8, entry.pngBytes.byteLength, true);
    view.setUint32(entryOffset + 12, dataOffset, true);

    out.set(entry.pngBytes, dataOffset);
    dataOffset += entry.pngBytes.byteLength;
  });
  return out;
}
```

- **Arquitectura modular (`components/favicon-generator/`):**
  - `editor-section.tsx` (328 líneas): orquestador de estado y generación ZIP.
  - `constants.ts` (69 líneas): presets de rutas, swatches, modos PWA y cálculo de inventario `getPlannedFiles()`.
  - `preview-icon.tsx` (62 líneas): renderizador puro de vista previa con margen, radio y fondo.
  - `favicon-sidebar.tsx` (629 líneas): pestañas `design`, `pwa` y `paths`.
  - `device-previews-grid.tsx` (403 líneas): 4 simuladores interactivos de plataformas.
  - `export-bundle-modal.tsx` (138 líneas): diálogo `role="dialog"` con desglose de bytes y descarga ZIP.
- **Seguridad incorporada:** `escapeAttr()` (`generator.ts:36-42`) escapa `&`, `"`, `<` y `>` en el nombre de app, rutas y colores para evitar inyección HTML/XML al pegar el snippet generado; `normalizePublicPath()` elimina dobles barras sin romper `https://`.
- **Ejemplo concreto:** `normalizePublicPath("assets/icons")` → `"/assets/icons/"`; `encodePngsToIco([16px, 32px, 48px])` → `Uint8Array` cuyo `DataView` lee `0, 1, 3` en los primeros 6 bytes (`tests/unit/favicon-generator.test.ts`).
- 🟢 **Junior:** En lugar de crear manualmente 14 archivos de iconos para iPhone, Android, Chrome y Windows, subes tu logo una vez y la herramienta empaqueta todo listo para copiar en `public/`.
- 🟡 **Mid:** `apple-touch-icon.png` (180×180) fuerza fondo opaco y `radius = 0` porque iOS aplica su propia máscara squircle y pinta negro si hay transparencia; `maskable-512x512` asegura mínimo 16% de padding para la zona segura de Android.
- 🔴 **Senior:** El empaquetador `.ICO` implementado en 40 líneas de `DataView` evita dependencias pesadas de Node/C++ y es 100% determinista y testeable en Vitest sin DOM.


---

### 7.4 Herramientas Locales — Grupo B (`aspect-ratio-fitter`, `gradient-extractor`, `exif-stripper`, `batch-watermarker`, `mockup-generator`)

---

#### Módulo 7.4.1 — `components/aspect-ratio-fitter/` (`fitter.ts`, `webgl-quad.ts`, `presets.ts`, `editor-section.tsx`, `fitter-sidebar.tsx`, `fitter-stage.tsx`)

- **Propósito y responsabilidad:** Adaptar fotografías o capturas a relaciones de aspecto de redes sociales (`1:1`, `4:5`, `9:16`, `16:9`, `3:2`, `4:3`, `21:9`, `2:3` o personalizadas), añadiendo fondos (desenfoque, degradado, sólido, malla, transparente), marcos editoriales/ventana, sombra dinámica de elevación y rotación con perspectiva 3D real en GPU (WebGL) con respaldo automático a Canvas 2D.
- **Extracto real (`components/aspect-ratio-fitter/webgl-quad.ts:6-48` y `components/aspect-ratio-fitter/fitter.ts:528-558`):**

```ts
// components/aspect-ratio-fitter/webgl-quad.ts
export function renderWebGL3DQuad(
  sourceCanvas: HTMLCanvasElement,
  outW: number,
  outH: number,
  centerX: number,
  centerY: number,
  cardW: number,
  cardH: number,
  rotateXDeg: number,
  rotateYDeg: number,
  rotateZDeg: number,
  offsetZ: number
): HTMLCanvasElement | null {
  try {
    const glCanvas = document.createElement("canvas");
    glCanvas.width = outW;
    glCanvas.height = outH;
    const gl = glCanvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    if (!gl) return null;

    const vsSrc = `
      attribute vec2 aPos;
      attribute vec2 aUv;
      uniform mat4 uMvp;
      varying vec2 vUv;
      void main() {
        vUv = aUv;
        gl_Position = uMvp * vec4(aPos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D uTex;
      varying vec2 vUv;
      void main() {
        gl_FragColor = texture2D(uTex, vUv);
      }
    `;
```

```ts
// components/aspect-ratio-fitter/fitter.ts (composición 3D con fallback 2D)
  if (has3D) {
    const projected = renderWebGL3DQuad(
      cardCanvas, targetWidth, targetHeight,
      centerX, centerY, cardCanvas.width, cardCanvas.height,
      settings.rotateX, settings.rotateY, settings.rotateZ, settings.offsetZ
    );

    if (projected) {
      ctx.drawImage(projected, 0, 0);
    } else {
      // Seamless Canvas 2D fallback (rotateZ + Z-depth scale + tilt foreshortening)
      const depthScale = Math.max(0.45, 1 + (settings.offsetZ / 100) * 0.72);
      const sx = Math.cos((settings.rotateY * Math.PI) / 180) * depthScale;
      const sy = Math.cos((settings.rotateX * Math.PI) / 180) * depthScale;
      ctx.translate(centerX, centerY);
      ctx.rotate((settings.rotateZ * Math.PI) / 180);
      ctx.scale(sx, sy);
      ctx.drawImage(cardCanvas, -cardCanvas.width / 2, -cardCanvas.height / 2);
    }
  } else {
    ctx.drawImage(cardCanvas, centerX - cardCanvas.width / 2, centerY - cardCanvas.height / 2);
  }
```

- **Explicación bloque por bloque:**
  1. `calculateCanvasDimensions()` (`fitter.ts:35-71`) calcula las dimensiones objetivo respetando un límite máximo de seguridad `maxDim = 2400` px para evitar desbordamientos de memoria en móviles.
  2. Si `has3D` es `true` (`rotateX`, `rotateY`, `rotateZ` u `offsetZ` distinto de 0), `renderWebGL3DQuad()` crea un contexto WebGL efímero con `preserveDrawingBuffer: true`, sube `cardCanvas` como textura 2D con filtro `gl.LINEAR`, multiplica la matriz MVP (Modelo-Vista-Proyección) en orden *column-major* y dibuja un quad de 4 vértices.
  3. Si el dispositivo no soporta WebGL (entornos *headless*, GPU bloqueada o límite de contextos excedido), retorna `null` y `fitter.ts:545-554` cae de forma transparente a una proyección afín Canvas 2D usando `cos(rotateY)` y `cos(rotateX)`.
- **Arquitectura modular:** `editor-section.tsx` (172 líneas) orquesta estado y descarga delegando en `presets.ts` (ratios, estilos y paletas), `fitter-sidebar.tsx` (controles) y `fitter-stage.tsx` (lienzo interactivo con arrastre directo).
- **Ejemplo concreto:** Imagen `1920×1080` con `ratio = "4:5"`, `rotateY = 18°`, `shadowIntensity = 60` → `calculateCanvasDimensions` produce `1920×2400` → `renderWebGL3DQuad` proyecta la tarjeta con perspectiva real → exporta `data:image/png` o `image/webp` a calidad `0.92`.
- 🟢 **Junior:** Imagina poner una foto dentro de un portarretratos flotante y poder inclinarlo en 3D sobre un fondo desenfocado para que encaje perfecto en Instagram o LinkedIn sin recortar partes importantes.
- 🟡 **Mid:** Las utilidades puras `resolveTargetRatio`, `calculateCanvasDimensions` y `normalizeGradientColors` están completamente desacopladas del DOM y cubiertas por `tests/unit/aspect-ratio-fitter.test.ts`.
- 🔴 **Senior:** `renderWebGL3DQuad` crea un nuevo `<canvas>` y contexto WebGL por cada renderizado. Los navegadores imponen un límite de ~8–16 contextos WebGL activos simultáneos; liberar explícitamente con `gl.getExtension("WEBGL_lose_context")?.loseContext()` tras `ctx.drawImage(projected, 0, 0)` o reutilizar un único contexto offscreen evitaría advertencias de pérdida de contexto durante arrastres prolongados de sliders.

---

#### Módulo 7.4.2 — `components/gradient-extractor/` (`extractor.ts`, `use-image-eyedropper.ts`, `editor-section.tsx`, `chroma-sidebar.tsx`, `gradient-stage.tsx`)

- **Propósito y responsabilidad:** Extraer automáticamente paletas armónicas desde una imagen (`colorthief` MMCQ — *Modified Median Cut Quantization*), permitir muestreo interactivo píxel a píxel con cuentagotas (`useImageEyedropper`), calcular ratios de contraste **WCAG 2.1**, construir degradados `linear`, `radial`, `conic` y `mesh`, y exportar código CSS, Tailwind v4, SVG y PNG en alta resolución.
- **Extracto real (`components/gradient-extractor/extractor.ts:71-83` y `use-image-eyedropper.ts:59-87`):**

```ts
// components/gradient-extractor/extractor.ts
function relativeLuminance(r: number, g: number, b: number): number {
  const transform = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
}

export function getContrastRatio(l1: number, l2: number): number {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(1));
}
```

```ts
// components/gradient-extractor/use-image-eyedropper.ts
const sampleAtPointer = useCallback(
  (clientX: number, clientY: number): PixelSample | null => {
    const box = sourceImgBoxRef.current;
    const canvas = samplerCanvasRef.current;
    if (!box || !canvas) return null;
    const rect = box.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    const px = Math.min(canvas.width - 1, Math.floor((xPct / 100) * canvas.width));
    const py = Math.min(canvas.height - 1, Math.floor((yPct / 100) * canvas.height));
    const d = ctx.getImageData(px, py, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], x: xPct, y: yPct };
  },
  []
);
```

- **Por qué se hizo así:**
  - `useImageEyedropper` pre-renderiza la imagen una sola vez en un lienzo *offscreen* de `300×200` con el mismo algoritmo de recorte `object-cover` que la miniatura visible y la bandera `{ willReadFrequently: true }`, lo que habilita lectura por software rápida en GPU/CPU sin provocar *readbacks* costosos de una foto 4K en cada `mousemove`.
  - `relativeLuminance()` y `getContrastRatio()` implementan la especificación oficial W3C WCAG 2.1 para indicar instantáneamente si un color cumple AA (≥4.5:1) o AAA (≥7:1) sobre texto blanco u obsidiana.
- **Ejemplo concreto:** Color `rgb(255, 196, 15)` → `rgbToHex` devuelve `#FFC40F`, `rgbToHslString` devuelve `hsl(45, 100%, 53%)`, contraste frente a negro `#0C0E12` ≈ `12.6:1` (AAA).
- 🟢 **Junior:** Subes cualquier foto y la app descubre sus colores protagonistas; además puedes pasar el ratón como una lupa cuentagotas sobre cualquier punto de la foto para agregar ese color exacto a tu degradado.
- 🟡 **Mid:** `editor-section.tsx` (408 líneas) coordina el estado de paradas (`stops`), ángulo, tipo y copia de código, mientras `chroma-sidebar.tsx` y `gradient-stage.tsx` encapsulan la presentación.
- 🔴 **Senior:** La API nativa `window.EyeDropper` solo existe en navegadores Chromium de escritorio; el enfoque de canvas offscreen `300×200` funciona universalmente en Safari, Firefox y móviles sin permisos especiales.

---

#### Módulo 7.4.3 — `components/exif-stripper/` (`stripper.ts`, `editor-section.tsx`, `forensic-sidebar.tsx`, `xray-viewport.tsx`)

- **Propósito y responsabilidad:** Realizar auditoría forense de metadatos ocultos (**EXIF, IPTC, XMP, GPS, TIFF**) mediante `exifr`, clasificar cada etiqueta por nivel de riesgo de privacidad (`high`, `medium`, `low`), purgar todos los metadatos re-codificando únicamente la matriz de píxeles en Canvas 2D y **verificar criptográficamente/analíticamente** que la salida contiene `0` etiquetas residuales.
- **Extracto real (`components/exif-stripper/stripper.ts:62-80,173-234`):**

```ts
// components/exif-stripper/stripper.ts
export function classifyTag(key: string): {
  category: ExifCategory;
  risk: "high" | "medium" | "low";
} {
  if (GPS_KEYS.has(key) || key.toLowerCase().includes("gps")) {
    return { category: "gps", risk: "high" };
  }
  if (DATE_KEYS.has(key) || key.toLowerCase().includes("date")) {
    return { category: "datetime", risk: "medium" };
  }
  if (SOFTWARE_KEYS.has(key)) {
    return { category: "software", risk: "medium" };
  }
  if (CAMERA_KEYS.has(key)) {
    const isSerial = key.toLowerCase().includes("serial");
    return { category: "camera", risk: isSerial ? "high" : "medium" };
  }
  return { category: "other", risk: "low" };
}
```

```ts
// Proceso de purga y verificación en stripExif()
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get canvas context");
  ctx.drawImage(img, 0, 0);

  const outputMime = resolveOutputMime(file.type, options.format);
  const quality = outputMime === "image/png" ? 1 : Math.max(0.7, Math.min(1, options.quality / 100));
  const cleanDataUrl = canvas.toDataURL(outputMime, quality);

  // 4. Verify sanitized output has 0 EXIF tags
  let verifiedClean = true;
  try {
    const check = await exifr.parse(cleanDataUrl);
    verifiedClean = !check || Object.keys(check).length === 0;
  } catch {
    verifiedClean = true;
  }
```

- **Explicación bloque por bloque:**
  1. `exifr.parse(file, { gps: true, iptc: true, xmp: true, tiff: true, icc: false, ... })` extrae todos los segmentos de metadatos sensibles antes de tocar la imagen.
  2. `classifyTag()` marca coordenadas GPS y números de serie de cámara/lente (`SerialNumber`, `BodySerialNumber`) como riesgo `high`.
  3. Al dibujar la imagen en un `<canvas>` y exportar con `toDataURL()`, el navegador codifica desde cero los píxeles RGB(A) descartando por diseño todos los bloques APP1/APP13 (EXIF/XMP/IPTC).
  4. Paso 4 vuelve a ejecutar `exifr.parse(cleanDataUrl)` sobre el resultado para certificar `verifiedClean === true`.
  5. `getCleanFileName(..., anonymize = true)` (`stripper.ts:259-284`) permite renombrar el archivo a `clearcut-clean-<6hex>.<ext>` para ocultar también marcas de tiempo presentes en nombres como `IMG_20260415_192201.jpg`.
- **Ejemplo concreto:** Foto de iPhone con `GPSLatitude: 19.4326`, `Make: Apple`, `DateTimeOriginal: 2026-04-01` → `assessPrivacyRisk` marca nivel `"high"` → `stripExif()` devuelve `verifiedClean: true` y nombre anonimizado `clearcut-clean-a4f9c2.jpg`.
- 🟢 **Junior:** Las fotos del teléfono guardan en secreto la dirección GPS exacta donde las tomaste y qué cámara usaste; esta herramienta te enseña esos datos ocultos con "rayos X" y crea una copia limpia solo con los píxeles de la foto.
- 🟡 **Mid:** La arquitectura está dividida en `editor-section.tsx` (282 líneas), `forensic-sidebar.tsx` (panel de riesgo y configuración de exportación) y `xray-viewport.tsx` (vista de rayos X y tabla de etiquetas). Cubierto por `tests/unit/exif-stripper.test.ts`.
- 🔴 **Senior:** Re-codificar JPEG mediante `canvas.toDataURL("image/jpeg", quality)` introduce una generación adicional de compresión con pérdida y descarta perfiles de color ICC (p. ej., Display P3 → sRGB). Una mejora futura (Cap. 17) sería ofrecer un modo *lossless* para JPEG que elimine únicamente los segmentos binarios `0xFFE1`–`0xFFED` en `ArrayBuffer` sin recomprimir bloques DCT.

---

#### Módulo 7.4.4 — `components/batch-watermarker/` (`watermarker.ts`, `editor-section.tsx`, `batch-watermarker-app.tsx`)

- **Propósito y responsabilidad:** Aplicar marcas de agua de texto (con sombra de legibilidad) o logotipo PNG/SVG en una rejilla de 9 posiciones (`top-left` a `bottom-right`) sobre múltiples imágenes simultáneamente y empaquetarlas en un `.zip` mediante `JSZip`.
- **📌 Estado en catálogo:** Implementada completamente y accesible vía `/[lang]/batch-watermarker` (`IMPLEMENTED_SLUGS`), listada actualmente en `UPCOMING_TOOLS` con `comingSoon: true` (`lib/catalog/upcoming-tools.ts`).
- **Extracto real (`components/batch-watermarker/watermarker.ts:45-93,97-120`):**

```ts
// components/batch-watermarker/watermarker.ts
export async function paintWatermark(
  ctx: CanvasRenderingContext2D,
  canvasW: number,
  canvasH: number,
  settings: WatermarkSettings
): Promise<void> {
  ctx.save();
  ctx.globalAlpha = settings.opacity;

  if (settings.type === "text") {
    const fontSize = Math.round((canvasW * settings.sizePercent) / 100);
    ctx.font = `bold ${fontSize}px ${settings.fontFamily}`;
    ctx.fillStyle = settings.color;
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = Math.round(fontSize * 0.2);
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.round(fontSize * 0.05);
    ctx.textBaseline = "top";

    const metrics = ctx.measureText(settings.text);
    const wmW = metrics.width;
    const wmH = fontSize * 1.2;
    const { x, y } = calcPosition(
      settings.position, canvasW, canvasH, wmW, wmH, settings.marginPx
    );
    ctx.fillText(settings.text, x, y);
  } else if (settings.type === "logo" && settings.logoSrc) {
    const logo = await loadImage(settings.logoSrc);
    const wmW = Math.round((canvasW * settings.sizePercent) / 100);
    const wmH = Math.round((wmW / logo.naturalWidth) * logo.naturalHeight);
    const { x, y } = calcPosition(
      settings.position, canvasW, canvasH, wmW, wmH, settings.marginPx
    );
    ctx.drawImage(logo, x, y, wmW, wmH);
  }

  ctx.restore();
}
```

- **Por qué se hizo así:** `paintWatermark` recibe `canvasW` y `canvasH` y calcula el tamaño de fuente o logotipo proporcionalmente (`canvasW * settings.sizePercent / 100`), permitiendo usar la **misma función exacta** tanto en la vista previa reducida como en la exportación a resolución completa. `applyWatermark()` revoca siempre el `objectUrl` en `finally` para evitar fugas de memoria al procesar lotes grandes.
- 🟢 **Junior:** En lugar de abrir 30 fotos una por una para pegarles tu firma o logo en la esquina, las sueltas todas juntas, eliges dónde va la marca y bajas un ZIP con todas firmadas.
- 🟡 **Mid:** `getOutputMime()` preserva PNG y WebP y usa JPEG a `0.95` para el resto de entradas.
- 🔴 **Senior:** En lotes de 50+ imágenes 4K, procesar secuencialmente en el hilo principal puede elevar el pico de memoria si todos los blobs se mantienen en RAM antes de `zip.generateAsync()`. Liberar cada canvas (`canvas.width = 0; canvas.height = 0`) tras `toBlob` ayuda a los navegadores móviles a reclamar buffers gráficos.

---

#### Módulo 7.4.5 — `components/mockup-generator/` (`editor-section.tsx`, `device-frames.tsx`, `frame-canvas.tsx`, `hd-mockups.ts`, `left-sidebar.tsx`, `right-sidebar.tsx`, `gradient-builder.tsx`)

- **Propósito y responsabilidad:** Enmarcar capturas de pantalla en marcos realistas de dispositivos y ventanas (macOS, navegador, iPhone, iPad, MacBook, marcos HD en `hd-mockups.ts`), con fondos degradados personalizables, inclinación 3D CSS (`tiltX`, `tiltY`), sombras configurables y exportación mediante `html-to-image` (`toPng`, `toJpeg`, `toCanvas`) en escalas `1×`, `2×` o `3×`, además de copia directa al portapapeles.
- **📌 Estado en catálogo:** Implementada y accesible vía `/[lang]/mockup-generator` (`IMPLEMENTED_SLUGS`), listada actualmente en `UPCOMING_TOOLS` con `comingSoon: true`.
- **Extracto real (`components/mockup-generator/editor-section.tsx:64-88`):**

```ts
// components/mockup-generator/editor-section.tsx
const handleExport = useCallback(
  async (format: ExportFormat = exportFormat, scale: ExportScale = exportScale) => {
    if (!canvasRef.current) return;
    setIsExporting(true);
    setShowExportMenu(false);
    try {
      let dataUrl: string;
      const opts = { pixelRatio: scale };
      if (format === "jpg") {
        dataUrl = await toJpeg(canvasRef.current, { ...opts, quality: 0.95 });
      } else if (format === "webp") {
        const renderedCanvas = await toCanvas(canvasRef.current, opts);
        dataUrl = renderedCanvas.toDataURL("image/webp", 0.92);
      } else {
        dataUrl = await toPng(canvasRef.current, opts);
      }
      triggerDataUrlDownload(dataUrl, `framed-${Date.now()}.${format}`);
    } catch (err) {
      console.error("Export error", err);
    } finally {
      setIsExporting(false);
    }
  },
  [exportFormat, exportScale]
);
```

- **Explicación:** A diferencia de `aspect-ratio-fitter` (que dibuja imperativamente en Canvas 2D / WebGL), `mockup-generator` renderiza marcos ricos en DOM/SVG (`device-frames.tsx`, 911 líneas) y rasteriza el subárbol DOM `canvasRef.current` al exportar usando `html-to-image`.
- 🟢 **Junior:** Tomas una captura normal de tu web o app y la metes dentro de una ventana de Mac o un iPhone elegante con fondo degradado, lista para publicar en redes o tu portafolio.
- 🟡 **Mid:** Para WebP, `html-to-image` no expone un método `toWebp()` nativo, por lo que `editor-section.tsx:74-76` convierte primero a `<canvas>` con `toCanvas()` y luego invoca `renderedCanvas.toDataURL("image/webp", 0.92)`.
- 🔴 **Senior:** `device-frames.tsx` (911 líneas) es uno de los archivos monolíticos restantes (deuda técnica P1 en Cap. 17) y debería dividirse por familia de dispositivo (`browser-frames.tsx`, `mobile-frames.tsx`, `laptop-frames.tsx`). Además, `html-to-image` depende de `SVG foreignObject`, que puede comportarse de forma distinta en Safari con filtros CSS complejos o fuentes externas no embebidas.


---

### 7.5 BYOK AI Studio (`lib/ai-studio/*` y `components/ai-streamer/*`)

---

#### Módulo 7.5.1 — `lib/ai-studio/vault-crypto.ts` (Bóveda Cifrada de Doble Sobre AES-256-GCM)

- **Propósito y responsabilidad:** Almacenar de forma cifrada las claves API del usuario (**BYOK — Bring Your Own Key**) en el navegador usando la API nativa **Web Crypto (`SubtleCrypto`)**, sin enviar jamás secretos en texto plano a bases de datos remotas ni guardarlos legibles en `localStorage`.
- **Arquitectura criptográfica de doble sobre:**
  1. **Sobre Maestro (`clearcut_ai_vault_encrypted_v2` en `localStorage`):** Cifrado con **AES-256-GCM** usando una clave derivada de la *Master Password* del usuario mediante **PBKDF2-SHA256** (`310_000` iteraciones, OWASP 2023+), *salt* aleatorio de 16 bytes e *IV* aleatorio de 12 bytes por cada escritura.
  2. **Sobre Runtime (`clearcut_ai_vault_runtime_v2` en `localStorage` + llave no exportable en IndexedDB `clearcut_ai_keystore_v1`):** Permite que la app siga generando imágenes/vídeo/audio aunque el usuario bloquee la UI de administración de la bóveda (`vaultStatus === "locked"`), mientras cualquier acción destructiva o de inspección (ver, copiar, reemplazar o eliminar una llave) exige re-autenticación (**Step-Up Auth**) contra el Sobre Maestro.
- **Extracto real (`lib/ai-studio/vault-crypto.ts:4-21,82-120`):**

```ts
export const ENCRYPTED_VAULT_STORAGE_KEY = "clearcut_ai_vault_encrypted_v2";
export const RUNTIME_VAULT_STORAGE_KEY = "clearcut_ai_vault_runtime_v2";
const DEVICE_KEY_DB_NAME = "clearcut_ai_keystore_v1";
const DEVICE_KEY_STORE_NAME = "keys";
const DEVICE_KEY_ID = "runtime-aes-256";
const PBKDF2_ITERATIONS = 310_000;

export interface EncryptedVaultEnvelope {
  v: 2;
  kdf: "PBKDF2-SHA256";
  iterations: number;
  cipher: "AES-GCM-256";
  salt: string; // base64 (16 bytes)
  iv: string; // base64 (12 bytes)
  ciphertext: string; // base64
  updatedAt: number;
  configuredCount: number;
}
```

```ts
async function deriveAesKey(
  password: string,
  salt: Uint8Array,
  iterations: number
): Promise<CryptoKey> {
  const subtle = getSubtleCrypto();
  const encoder = new TextEncoder();
  const keyMaterial = await subtle.importKey(
    "raw", encoder.encode(password), { name: "PBKDF2" }, false, ["deriveKey"]
  );
  return subtle.deriveKey(
    { name: "PBKDF2", salt: salt as unknown as BufferSource, iterations, hash: "SHA-256" },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}
```

- **Política de contraseña (`evaluatePasswordStrength`, líneas 35–49):** Exige los 5 criterios (`score === 5`): ≥10 caracteres, mayúscula, minúscula, dígito y símbolo.
- **Ejemplo concreto:** Contraseña `"C1earCut!2026"` + bóveda con 2 API keys → `encryptVaultPayload()` genera `{ v: 2, kdf: "PBKDF2-SHA256", iterations: 310000, cipher: "AES-GCM-256", salt, iv, ciphertext, configuredCount: 2 }`. Cualquier modificación de 1 bit en `ciphertext` o contraseña incorrecta hace fallar la etiqueta de autenticación GCM (`OperationError`), cubierto por `tests/unit/vault-crypto.test.ts`.
- 🟢 **Junior:** Es una caja fuerte digital dentro de tu propio navegador: tu contraseña maestra crea una llave única con 310,000 vueltas de mezcla para que nadie que abra el disco del navegador pueda leer tus claves de OpenAI o Google.
- 🟡 **Mid:** El hook `components/ai-streamer/hooks/use-encrypted-vault.ts` encapsula los estados `uninitialized | locked | unlocked` y mantiene `masterPasswordRef` únicamente en RAM (nunca en `localStorage` ni `sessionStorage`). Al hacer clic en "Bloquear", `masterPasswordRef.current = null` limpia la contraseña de memoria.
- 🔴 **Senior:** La llave de dispositivo en IndexedDB se crea con `extractable: false`, impidiendo que un script lea sus bytes crudos con `crypto.subtle.exportKey()`. No obstante, si existiera una vulnerabilidad XSS en el mismo origen, un atacante podría invocar `loadRuntimeEncryptedVault()` mientras el navegador esté abierto; por ello mantener una política estricta contra XSS (Cap. 11) es crítico.

---

#### Módulo 7.5.2 — `lib/ai-studio/providers.ts` + `lib/ai-studio/catalog/*` (Catálogo de 8 Proveedores y 64 Modelos)

- **Propósito y responsabilidad:** Centralizar la metadata de los **8 proveedores** (`openai`, `google`, `xai`, `bfl`, `replicate`, `fal`, `stability`, `elevenlabs`) y sus **64 modelos** (29 de imagen, 21 de vídeo, 14 de audio), presets de prompts y resoluciones soportadas.
- **Arquitectura modular:** `lib/ai-studio/providers.ts` (59 líneas) actúa como *barrel* que re-exporta `catalog/presets.ts`, `catalog/provider-meta.ts`, `catalog/image-models.ts`, `catalog/video-models.ts` y `catalog/audio-models.ts`, y provee funciones de consulta (`groupModelsByFamily`, `getModelsByKind`, `getEditCapableModels`, `getModelById`).
- 🟢 **Junior:** Es el menú oficial de restaurantes y platillos de IA disponibles en la app, indicando qué modelo sabe dibujar, cuál editar, cuál hacer vídeo y cuál generar voz.
- 🟡 **Mid:** Para agregar un modelo nuevo, solo se añade una entrada tipada en el archivo de su modalidad (`catalog/image-models.ts`, `video-models.ts` o `audio-models.ts`) sin tocar ningún componente UI.
- 🔴 **Senior:** Separar los modelos por modalidad permite evolución independiente del catálogo y mantiene los diffs de PRs acotados y revisables.

---

#### Módulo 7.5.3 — `lib/ai-studio/server/*` (`network-security.ts`, `image-adapters.ts`, `video-adapters.ts`, `audio-adapters.ts`)

- **Propósito y responsabilidad:** Implementar los adaptadores *stateless* del lado servidor (Next.js Route Handlers) que reciben la clave BYOK en la cabecera `x-api-key`, invocan la API oficial del proveedor seleccionado, normalizan errores y devuelven medios listos para el cliente sin persistir nada en servidor.
- **Extracto real (`lib/ai-studio/server/network-security.ts:8-51`):**

```ts
export function assertSafeExternalUrl(rawUrl: string): URL {
  let parsed: URL;
  try { parsed = new URL(rawUrl); } catch { throw new Error("Invalid URL format"); }
  if (parsed.protocol !== "https:") throw new Error("Only HTTPS URLs are permitted");

  const host = parsed.hostname.toLowerCase();
  const blockedHosts = new Set([
    "localhost", "127.0.0.1", "0.0.0.0", "::1", "[::1]",
    "metadata.google.internal", "169.254.169.254",
  ]);
  if (blockedHosts.has(host) || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Blocked internal hostname");
  }
  // Block RFC1918 & link-local IPv4 ranges (10/8, 127/8, 0/8, 169.254/16, 172.16/12, 192.168/16)
  ...
  return parsed;
}
```

- **Módulos del subdirectorio `lib/ai-studio/server/`:**
  - `network-security.ts` (108 líneas): protección **SSRF** (`assertSafeExternalUrl`), descarga segura de medios remotos (`fetchRemoteMediaAsDataUrl` con `AbortSignal.timeout(45_000)`), conversión Base64/Buffer (`stripDataUrlPrefix`, `dataUrlToBuffer`) y normalización de errores (`parseUpstreamError`).
  - `image-adapters.ts`: adaptadores para OpenAI, Google Imagen/Gemini, xAI Grok, Black Forest Labs (con polling `polling_url` autenticado con `x-key`), Replicate, fal.ai y Stability AI (tanto generación como edición *img2img*/*inpainting*).
  - `video-adapters.ts`: despacho y polling de tareas de vídeo (`POST/GET /api/ai/video`) con soporte para OpenAI Sora, Google Veo, xAI, Replicate y fal.ai.
  - `audio-adapters.ts`: síntesis de voz/audio (`POST /api/ai/audio`) incluyendo conversión de PCM crudo a WAV (`pcmToWavBase64`) para modelos Gemini TTS.
- 🟢 **Junior:** Cuando pides una imagen a un proveedor de IA, el servidor de ClearCut actúa como un mensajero sin memoria: entrega tu pedido con tu propia llave, verifica que el enlace de descarga de la imagen sea seguro y te devuelve la foto sin guardarla.
- 🟡 **Mid:** `lib/ai-studio/server-providers.ts` (23 líneas) re-exporta los 4 módulos para compatibilidad hacia atrás con las rutas API y los tests unitarios (`tests/unit/server-providers.test.ts`).
- 🔴 **Senior:** `assertSafeExternalUrl` bloquea `http://`, hosts locales, metadatos de nube (`169.254.169.254`) y rangos RFC1918 literales, pero no realiza resolución DNS previa (*DNS rebinding*). En entornos de nube de alto riesgo conviene complementar con un proxy de salida (*egress firewall*).

---

#### Módulo 7.5.4 — `lib/ai-studio/client-stream.ts`, `export-utils.ts`, `google-drive.ts` y `components/ai-streamer/*`

- **Propósito y responsabilidad:**
  - `client-stream.ts` (64 líneas): parser unificado de **Server-Sent Events (SSE)** que lee `ReadableStream` de `POST /api/ai/stream`, separa tramas `\n\n`, extrae `event:` y `data:` JSON y dispara `callbacks.onEvent(eventName, parsed)`. Usado por `create-image-panel.tsx` (lote y reintentos) y `edit-image-panel.tsx`.
  - `export-utils.ts`: conversión de salidas IA a PNG/JPG/WebP y empaquetado de galería en `.zip`.
  - `google-drive.ts` + `hooks/use-drive-sync.ts`: autenticación OAuth 2.0 (flujo implícito/token temporal con `NEXT_PUBLIC_GOOGLE_CLIENT_ID`) y respaldo opcional de activos generados en la carpeta personal de Google Drive del usuario.
  - `components/ai-streamer/ai-streamer-app.tsx` (483 líneas): orquestador del Workspace IA que carga de forma diferida (`next/dynamic`) los paneles secundarios (`EditImagePanel`, `CreateVideoPanel`, `CreateAudioPanel`, `ApiVaultPanel`, `GalleryModal`) para mantener el *bundle* inicial ligero, delegando el encabezado y rieles de navegación a `components/ai-streamer/shell/*`.
- 🟢 **Junior:** Cuando pides 4 imágenes a la vez, `client-stream.ts` va recibiendo cada imagen apenas termina —como mensajes en vivo— en lugar de hacerte esperar a que acaben las 4 juntas.
- 🟡 **Mid:** El `AbortController` de React se pasa como `signal` a `streamAiImageBatch()`, permitiendo cancelar un lote en curso inmediatamente desde la UI.
- 🔴 **Senior:** `create-video-panel.tsx` (1,187 líneas) y `api-vault-panel.tsx` (944 líneas) son candidatos prioritarios de modularización (Cap. 17) siguiendo el mismo patrón aplicado a `ai-streamer-app.tsx`.


---

## 8. Flujos de Negocio de Extremo a Extremo

Esta sección recorre los **5 procesos clave** de ClearCut Studio desde la acción del usuario en el navegador hasta el resultado final, trazando cada archivo y función que participa en la cadena.

---

### 8.1 Flujo 1: Eliminación de Fondo con IA Local (ONNX/WASM) y Edición Manual

```mermaid
sequenceDiagram
    actor U as Usuario
    participant UI as BackgroundRemoverApp
    participant DZ as StudioDropzone
    participant AI as "@imgly/background-removal (ONNX/WASM)"
    participant ED as ImageEditor + useImageHistory
    participant CV as lib/canvas-utils.ts
    participant DL as lib/download-utils.ts

    U->>DZ: Suelta o pega imagen (Ctrl+V)
    DZ->>UI: onSelectImage(objectUrl)
    UI->>AI: Promise.all([import(...), fetch(objectUrl)])
    loop Progreso de inferencia local
        AI-->>UI: callback progress(current, total)
        UI-->>U: Actualiza barra de progreso (%)
    end
    AI-->>UI: Blob image/png (fondo transparente)
    UI->>ED: Monta editor con originalImage + processedImage
    U->>ED: Pasa pincel "erase" o "recover"
    ED->>CV: applyBrush(currentData, originalData, x, y, size, tool)
    CV-->>ED: Nuevo ImageData suavizado
    ED->>ED: Guarda instantánea en useImageHistory (Undo/Redo)
    U->>ED: Pulsa Descargar (PNG/WebP/AVIF/JPG)
    ED->>DL: downloadCanvasAsImage(canvas, format, filename)
    DL-->>U: Descarga directa del navegador (0 KB subidos)
```

- **Archivos involucrados:** `components/studio/studio-dropzone.tsx`, `components/background-remover/background-remover-app.tsx`, `components/background-remover/image-editor.tsx`, `hooks/use-image-history.ts`, `lib/canvas-utils.ts`, `lib/image-processing.ts`, `lib/download-utils.ts`.
- 🟢 **Junior:** El archivo nunca sale de tu dispositivo: el navegador descarga el motor de IA una vez, recorta la foto en tu propia RAM y te permite retocar bordes antes de guardar.
- 🟡 **Mid:** Las cabeceras `COOP: same-origin` y `COEP: credentialless` (`next.config.mjs`) habilitan `SharedArrayBuffer`, acelerando la inferencia multihilo de ONNX Runtime Web.
- 🔴 **Senior:** `cancelledRef` evita que una inferencia lenta sobreescriba el estado si el usuario cancela o cambia de foto; el consumo pico de RAM depende tanto de los pesos ONNX (~40–80 MB) como de la pila de instantáneas `Uint8ClampedArray` en `useImageHistory`.

---

### 8.2 Flujo 2: Compresión de Imágenes en Hilo Secundario (Web Worker + WASM)

```mermaid
sequenceDiagram
    actor U as Usuario
    participant WS as OptimizerWorkspace
    participant W as "Worker (/workers/encoder.js)"
    participant WASM as "public/wasm/{avif,webp,mozjpeg}_enc.wasm"

    U->>WS: Sube imagen y ajusta formato (AVIF) y calidad (55)
    WS->>WS: Debounce 220ms -> extrae ImageData del Canvas
    WS->>W: postMessage({ id, format, pixelData, width, height, quality }, [pixelBuffer])
    alt Primer uso del códec
        W->>WASM: import('/wasm/avif_enc.js') -> moduleCache
    end
    W->>WASM: mod.encode(pixels, width, height, opts)
    WASM-->>W: Uint8Array comprimido
    W-->>WS: postMessage({ id, success: true, buffer, mimeType }, [result.buffer])
    WS->>WS: Resuelve Promise en pending.get(id) y calcula ahorro (%)
    WS-->>U: Actualiza ComparisonSlider (Split/Lupa) y OptimizerStats
```

- **Archivos involucrados:** `components/image-optimizer/optimizer-workspace.tsx`, `components/image-optimizer/comparison-slider.tsx`, `components/image-optimizer/optimizer-stats.tsx`, `public/workers/encoder.js`, `public/wasm/*`.
- 🟢 **Junior:** La compresión pesada ocurre en segundo plano para que puedas mover la lupa comparadora a 60 FPS sin tirones.
- 🟡 **Mid:** Transferir `ArrayBuffer` mediante la lista `[pixelBuffer]` y `[result.buffer]` evita duplicar megabytes de memoria al cruzar la frontera hilo principal ↔ Worker.
- 🔴 **Senior:** Si se seleccionan formatos PNG, el flujo omite el Worker y utiliza `canvas.toBlob("image/png")` nativo.

---

### 8.3 Flujo 3: Generación de Lotes IA por Streaming SSE con Bóveda BYOK

```mermaid
sequenceDiagram
    actor U as Usuario
    participant V as useEncryptedVault + vault-crypto.ts
    participant CP as CreateImagePanel
    participant CS as lib/ai-studio/client-stream.ts
    participant API as POST /api/ai/stream
    participant ADP as lib/ai-studio/server/image-adapters.ts
    participant SEC as assertSafeExternalUrl (network-security.ts)
    participant EXT as Proveedor IA Externo (OpenAI/Google/BFL/...)

    U->>CP: Escribe prompt y elige count=4, modelo y proveedor
    CP->>V: Lee API key descifrada en RAM (desde sobre Runtime o Maestro)
    CP->>CS: streamAiImageBatch({ apiKey, body, signal })
    CS->>API: POST /api/ai/stream (Header x-api-key)
    API-->>CS: event: batch_start { count: 4 }
    par Pool de concurrencia (máx. 4 slots simultáneos)
        API-->>CS: event: slot_start { slotIndex }
        API->>ADP: generateSingleImage({ provider, apiKey, ... })
        ADP->>EXT: HTTP POST con la API key del usuario
        EXT-->>ADP: Imagen base64 o URL firmada
        opt Si el proveedor devuelve URL remota
            ADP->>SEC: assertSafeExternalUrl(remoteUrl) + fetchRemoteMediaAsDataUrl()
            SEC-->>ADP: Data URL verificada
        end
        ADP-->>API: Resultado normalizado
        API-->>CS: event: slot_done { slotIndex, dataUrl, ... }
        CS-->>CP: onEvent("slot_done", payload) -> pinta tarjeta en vivo
    end
    API-->>CS: event: batch_done
```

- **Archivos involucrados:** `lib/ai-studio/vault-crypto.ts`, `components/ai-streamer/hooks/use-encrypted-vault.ts`, `components/ai-streamer/create-image-panel.tsx`, `lib/ai-studio/client-stream.ts`, `app/api/ai/stream/route.ts`, `lib/ai-studio/server/image-adapters.ts`, `lib/ai-studio/server/network-security.ts`.
- 🟢 **Junior:** En lugar de esperar 40 segundos viendo una pantalla en blanco, cada imagen aparece en tu galería en el segundo exacto en que el proveedor de IA termina de dibujarla.
- 🟡 **Mid:** `app/api/ai/stream/route.ts:68` limita la concurrencia del servidor a `Math.min(4, count)` (con `count` acotado entre `1` y `8`) y respeta `req.signal.aborted` para detener el trabajo si el usuario pulsa Cancelar.
- 🔴 **Senior:** El servidor es 100% *stateless* (`runtime = "nodejs"`, `maxDuration = 120`): la cabecera `x-api-key` vive únicamente en el *stack* de la petición HTTP y nunca se registra en disco ni en logs.

---

### 8.4 Flujo 4: Auditoría Forense, Purga y Verificación EXIF

```mermaid
sequenceDiagram
    actor U as Usuario
    participant ES as ExifStripper EditorSection
    participant ST as components/exif-stripper/stripper.ts
    participant EX as exifr

    U->>ES: Carga fotografía original
    ES->>ST: stripExif(file, options)
    ST->>EX: exifr.parse(file, { gps: true, iptc: true, xmp: true, tiff: true })
    EX-->>ST: Diccionario bruto de etiquetas
    ST->>ST: classifyTag() + assessPrivacyRisk() -> nivel high/medium/low
    ST->>ST: Dibuja imagen en HTMLCanvasElement y ejecuta toDataURL(outputMime, quality)
    ST->>EX: exifr.parse(cleanDataUrl) (doble verificación)
    EX-->>ST: null / {} -> verifiedClean = true
    ST-->>ES: StripResult { cleanDataUrl, assessment, rawEntries, verifiedClean }
    ES-->>U: Muestra X-Ray de metadatos detectados + descarga anonimizada opcional
```

- **Archivos involucrados:** `components/exif-stripper/editor-section.tsx`, `components/exif-stripper/stripper.ts`, `components/exif-stripper/forensic-sidebar.tsx`, `components/exif-stripper/xray-viewport.tsx`.
- 🟢 **Junior:** Primero te muestra todo lo que tu foto escondía (GPS, cámara, fecha), luego borra esos datos invisibles y vuelve a escanear el archivo resultante para comprobar que quedó 100% limpio.
- 🟡 **Mid:** El paso de verificación posterior (`stripper.ts:227-233`) da garantía empírica antes de mostrar la insignia verde de archivo saneado.
- 🔴 **Senior:** El tamaño limpio `cleanSize` se estima desde la longitud Base64 (`Math.round((base64Data.length * 3) / 4)`), con precisión aproximada ±2 bytes respecto al binario decodificado.

---

### 8.5 Flujo 5: Conexión OAuth y Respaldo Opcional en Google Drive

```mermaid
sequenceDiagram
    actor U as Usuario
    participant DS as useDriveSync (cliente)
    participant API as GET /api/auth/google-drive/start
    participant G as Google OAuth 2.0
    participant CB as /google-drive-callback
    participant GD as lib/ai-studio/google-drive.ts

    U->>DS: Pulsa "Conectar Google Drive"
    DS->>API: Navega / abre ventana con ?lang=es&state=<nonce>
    API->>API: Lee GOOGLE_CLIENT_ID / NEXT_PUBLIC_GOOGLE_CLIENT_ID
    API-->>G: 302 Redirect (response_type=token, scope=drive.file)
    G-->>U: Pantalla de consentimiento de Google
    U->>G: Autoriza acceso limitado (drive.file)
    G-->>CB: Redirige con #access_token=...&expires_in=...&state=...
    CB-->>DS: Almacena token temporal en sessionStorage y notifica al Studio
    U->>DS: Pulsa "Guardar en Drive" sobre un activo IA
    DS->>GD: Sube directamente del navegador a Google Drive API (multipart upload)
```

- **Archivos involucrados:** `components/ai-streamer/hooks/use-drive-sync.ts`, `app/api/auth/google-drive/start/route.ts`, `app/google-drive-callback/page.tsx`, `lib/ai-studio/google-drive.ts`.
- 🟢 **Junior:** Si quieres respaldar tus creaciones de IA en tu propia nube, conectas tu cuenta de Google con permiso restringido solo a los archivos creados por ClearCut.
- 🟡 **Mid:** Si el servidor no tiene configurado `GOOGLE_CLIENT_ID` ni `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, `GET /api/auth/google-drive/start` redirige limpiamente a `/${lang}?tool=ai-image-streamer&drive_error=not_configured` sin romper la app.
- 🔴 **Senior:** El flujo actual usa OAuth *Implicit Grant* (`response_type=token`) para no requerir `client_secret` ni base de datos de sesiones en servidor; el token expira automáticamente y se guarda en `sessionStorage` (no persiste al cerrar la pestaña). Migrar a **Authorization Code + PKCE** en el cliente sería la evolución recomendada por RFC 9700 (Cap. 17).


---

## 9. Datos y Almacenamiento

ClearCut Studio **no posee base de datos relacional ni NoSQL en servidor** (ni PostgreSQL, ni MongoDB, ni Redis, ni almacenamiento S3 propio). Toda persistencia de usuario reside exclusivamente en el **navegador del cliente** (RAM, `localStorage`, `sessionStorage`, IndexedDB y Caché de Service Worker) o, de forma opcional, en la carpeta `ClearCut AI Studio` del **Google Drive personal del usuario**. El único almacenamiento estático en servidor es el **sistema de archivos Markdown del blog** (`content/blog/{es,en}/*.md`).

---

### 9.1 Inventario Completo de Almacenes y Esquemas

| Almacén | Clave / Base de Datos | Archivo Fuente | Propósito | Formato / Esquema | Sensibilidad | Ciclo de Vida / Purga |
|---|---|---|---|---|---|---|
| **`localStorage`** | `clearcut_ai_vault_encrypted_v2` | `lib/ai-studio/vault-crypto.ts:4` | Sobre Maestro de la bóveda BYOK | JSON `EncryptedVaultEnvelope` (`v:2`, `kdf:"PBKDF2-SHA256"`, `iterations:310000`, `cipher:"AES-GCM-256"`, `salt`, `iv`, `ciphertext`, `updatedAt`, `configuredCount`) | **Alta** (cifrado AES-256-GCM) | Persiste hasta que el usuario pulsa "Purgar bóveda" (`purgeEncryptedVault()`) o limpia datos del navegador |
| **`localStorage`** | `clearcut_ai_vault_runtime_v2` | `lib/ai-studio/vault-crypto.ts:5` | Sobre Runtime para generar mientras la bóveda está bloqueada | JSON cifrado AES-256-GCM con llave de dispositivo | **Alta** (cifrado) | Se elimina en `purgeEncryptedVault()` |
| **`localStorage`** | `API_VAULT_STORAGE_KEY` (legado) | `lib/ai-studio/vault-crypto.ts:184,323,353` | Clave heredada de versiones sin cifrado | Eliminada automáticamente | **Crítica (purgada)** | Auto-eliminada al cargar/guardar/purgar para impedir coexistencia en texto plano |
| **`localStorage`** | `clearcut_gdrive_client_id_v1` | `lib/ai-studio/google-drive.ts:10` | Client ID de Google OAuth personalizado del usuario (opcional) | `string` | Baja (identificador público) | Se borra al limpiar el campo o datos del sitio |
| **`localStorage`** | `theme` (`next-themes`) | `components/theme-provider.tsx` | Preferencia de tema claro/oscuro/sistema | `"light" \| "dark" \| "system"` | Ninguna | Permanente hasta cambio manual |
| **`IndexedDB`** | DB `clearcut_ai_keystore_v1` → store `keys` → id `runtime-aes-256` | `lib/ai-studio/vault-crypto.ts:6-8,209` | Llave simétrica `CryptoKey` AES-GCM 256 **no exportable** (`extractable: false`) | Objeto nativo `CryptoKey` (Structured Clone) | **Alta** | Se destruye por completo con `indexedDB.deleteDatabase("clearcut_ai_keystore_v1")` en `purgeEncryptedVault()` |
| **`sessionStorage`** | `clearcut_gdrive_session_v1` | `lib/ai-studio/google-drive.ts:9` | Token temporal OAuth 2.0 y perfil del usuario Google Drive | JSON `GoogleDriveSession` (`accessToken`, `expiresAt`, `user`) | **Media-Alta** | Expira automáticamente (`expiresAt`) y se borra al cerrar la pestaña o desconectar |
| **`sessionStorage`** | `clearcut_gdrive_oauth_state_v1` / `clearcut_gdrive_return_lang_KEY` | `lib/ai-studio/google-drive.ts:11-12` | Nonce CSRF de OAuth y retorno de idioma (`es`/`en`) | `string` | Media | Efímero durante el *handshake* OAuth |
| **RAM (Estado React / Object URLs)** | `masterPasswordRef`, `vault`, `ImageData`, `URL.createObjectURL` | `use-encrypted-vault.ts`, herramientas locales | Contraseña maestra en sesión activa, lienzos, historial Undo/Redo y galería IA | Estructuras en memoria JS + buffers gráficos | **Alta** (`masterPasswordRef`) | Se libera al bloquear bóveda (`masterPasswordRef.current = null`), cerrar pestaña o invocar `URL.revokeObjectURL` |
| **Service Worker Cache** | Cachés gestionadas por Serwist | `app/sw.ts` | Precaché de activos estáticos y runtime `defaultCache` | HTTP Request/Response | Baja | Se actualiza al desplegar nueva versión con `skipWaiting: true` |
| **Filesystem (Servidor)** | `content/blog/{es,en}/*.md` | `lib/blog.ts` | Artículos del blog con *frontmatter* YAML | Markdown + YAML (`title`, `excerpt`, `date`, `category`, `tags`, `image`, `featured`) | Pública (solo lectura) | Versionado en Git; no se escribe en tiempo de ejecución |

---

### 9.2 Esquema Detallado del Sobre Cifrado y Relación con IndexedDB

- **Migración y compatibilidad (`vault-crypto.ts:184-186`):** Si el navegador tenía una clave heredada sin cifrar (`API_VAULT_STORAGE_KEY`), `loadEncryptedVaultEnvelope()` y `saveEncryptedVault()` la **eliminan inmediatamente** para garantizar que ninguna API key quede expuesta en texto plano.
- **Índices y consultas:** IndexedDB contiene un único *object store* `keys` sin índices secundarios; el acceso es directo por clave primaria `"runtime-aes-256"` en tiempo $O(1)$.
- **Política de respaldo y retención:**
  - **Imágenes locales:** Retención de **0 segundos** en servidor (nunca se transmiten) y **0 persistencia** en disco del navegador tras cerrar la pestaña (solo RAM).
  - **Activos IA generados:** Viven en la memoria de la galería durante la sesión; el usuario puede descargarlos en ZIP (`export-utils.ts`) o respaldarlos explícitamente en su carpeta `ClearCut AI Studio` de Google Drive (`drive.file`).
  - **Bóveda BYOK:** No existe mecanismo de "recuperar contraseña" ni respaldo en la nube por diseño de conocimiento cero (*zero-knowledge*). Si el usuario olvida la *Master Password*, debe ejecutar `purgeEncryptedVault()` y volver a introducir sus API keys.

---

### 9.3 Lectura por Niveles

- 🟢 **Junior:** ClearCut Studio no tiene una "gran base de datos en la nube" donde guarde tus fotos ni tus contraseñas. Todo vive en los cajones de tu propio navegador (`localStorage`, `sessionStorage`, IndexedDB y memoria RAM) y desaparece cuando cierras o purgas la bóveda.
- 🟡 **Mid:** Al modificar el formato de la bóveda en el futuro, incrementa el campo `v: 2` y el sufijo de clave (`_v3`) siguiendo el mismo patrón que migró y eliminó `API_VAULT_STORAGE_KEY`, para no romper sesiones existentes de usuarios.
- 🔴 **Senior:** La ausencia de base de datos en servidor elimina toda una clase de riesgos (inyección SQL, fugas de backups, cumplimiento GDPR/CCPA de retención de PII en reposo) y permite escalar horizontalmente de forma trivial. El *trade-off* es que el historial de la galería IA no se sincroniza automáticamente entre dispositivos salvo que el usuario active el respaldo manual a Google Drive.


---

## 10. APIs e Integraciones Externas

ClearCut Studio expone únicamente **5 *Route Handlers* HTTP** bajo `app/api/`, todos ejecutados en el *runtime* `nodejs` y diseñados como **pasarelas *stateless* (sin estado)**. Ningún *endpoint* requiere cuentas de usuario ni cookies de sesión propias: la autenticación hacia los proveedores de IA se delega mediante la cabecera BYOK `x-api-key` por petición.

---

### 10.1 Resumen de Endpoints

| # | Método | Ruta | Archivo | `maxDuration` | Autenticación | Propósito |
|---|---|---|---|---|---|---|
| 1 | `POST` | `/api/ai/stream` | `app/api/ai/stream/route.ts` | `120 s` | Header `x-api-key` | Generación/edición de lotes de 1–8 imágenes por **Server-Sent Events (SSE)** |
| 2 | `POST` | `/api/ai/video` | `app/api/ai/video/route.ts` | `120 s` | Header `x-api-key` | Inicio (`action: "start"`) y consulta (`action: "poll"`) de trabajos de vídeo IA |
| 3 | `POST` | `/api/ai/audio` | `app/api/ai/audio/route.ts` | `60 s` | Header `x-api-key` | Síntesis de voz (TTS), música o efectos de sonido |
| 4 | `POST` | `/api/ai/validate` | `app/api/ai/validate/route.ts` | por defecto | Header `x-api-key` | Verificación rápida de conectividad y validez de una clave API |
| 5 | `GET` | `/api/auth/google-drive/start` | `app/api/auth/google-drive/start/route.ts` | por defecto | OAuth 2.0 (Google) | Inicia redirección OAuth hacia `accounts.google.com` para respaldo en Drive |

---

### 10.2 Especificación Detallada por Endpoint

#### 1. `POST /api/ai/stream` (`app/api/ai/stream/route.ts`)
- **Cabeceras:** `Content-Type: application/json`, `x-api-key: <CLAVE_DEL_PROVEEDOR>` (obligatoria).
- **Cuerpo JSON (`StreamRequestBody`):**
  - `provider` (`"gemini" | "openai" | "xai" | "bfl" | "fal" | "stability" | "custom"`, obligatorio)
  - `model` (`string`, obligatorio)
  - `prompt` (`string`, obligatorio, no vacío)
  - `negativePrompt?`, `aspectRatio?` (por defecto `"1:1"`), `resolution?` (por defecto `"1K"`), `count?` (`1..8`, por defecto `1`), `seed?`, `referenceImages?` (`string[]` Data URLs), `maskImage?`, `customBaseUrl?`, `customModel?`.
- **Respuesta exitosa (`200 OK`, `Content-Type: text/event-stream`):** Secuencia de eventos SSE:
  - `event: batch_start` → `{ count, provider, model, startedAt }`
  - `event: slot_start` → `{ slotIndex, startedAt }`
  - `event: slot_done` → `{ slotIndex, dataUrl, mimeType, width, height, durationMs, ... }`
  - `event: slot_error` → `{ slotIndex, error }`
  - `event: batch_done` → `{ completedAt }`
- **Códigos de error:** `401` (falta `x-api-key`), `400` (JSON inválido o falta `prompt`).
- **Ejemplo `cURL`:**

```bash
curl -N -X POST http://localhost:3000/api/ai/stream \
  -H "Content-Type: application/json" \
  -H "x-api-key: $OPENAI_API_KEY" \
  -d '{"provider":"openai","model":"gpt-image-1","prompt":"Minimalist glass prism on dark slate","count":2,"aspectRatio":"1:1"}'
```

#### 2. `POST /api/ai/video` (`app/api/ai/video/route.ts`)
- **Cabeceras:** `Content-Type: application/json`, `x-api-key: <CLAVE>` (obligatoria).
- **Cuerpo JSON (`VideoRequestBody`):**
  - Para iniciar trabajo: `{ "action": "start", "provider": "gemini" | "openai" | "xai" | "fal", "model": "...", "prompt": "...", "aspectRatio": "16:9", "durationSeconds": 5, "referenceImage"?: "data:..." }`
  - Para consultar estado: `{ "action": "poll", "provider": "...", "operationId"?: "...", "statusUrl"?: "https://..." }`
- **Respuestas:** `200` con estado del trabajo (`{ status: "processing" | "completed" | "failed", operationId, videoDataUrl?, error? }`).
- **Códigos de error:** `401` (sin `x-api-key`), `400` (JSON inválido o `action` distinto de `"start"`/`"poll"`), `500` (error no controlado del adaptador).
- **Ejemplo `cURL`:**

```bash
curl -X POST http://localhost:3000/api/ai/video \
  -H "Content-Type: application/json" \
  -H "x-api-key: $GEMINI_API_KEY" \
  -d '{"action":"start","provider":"gemini","model":"veo-3.1-generate-preview","prompt":"Slow cinematic pan over alpine lake","aspectRatio":"16:9"}'
```

#### 3. `POST /api/ai/audio` (`app/api/ai/audio/route.ts`)
- **Cabeceras:** `Content-Type: application/json`, `x-api-key: <CLAVE>` (obligatoria).
- **Cuerpo JSON (`AudioRequestBody`):** `{ "provider": "elevenlabs" | "openai" | "gemini", "model": "...", "prompt": "...", "voice"?: "...", "format"?: "mp3" | "wav" }`.
- **Respuestas:** `200` con `{ dataUrl, mimeType, durationMs }` (para Gemini TTS, `pcmToWavBase64()` envuelve PCM 24 kHz en encabezado RIFF WAV).
- **Códigos de error:** `401`, `400`, `500`.
- **Ejemplo `cURL`:**

```bash
curl -X POST http://localhost:3000/api/ai/audio \
  -H "Content-Type: application/json" \
  -H "x-api-key: $ELEVENLABS_API_KEY" \
  -d '{"provider":"elevenlabs","model":"eleven_multilingual_v2","prompt":"Bienvenido a ClearCut Studio"}'
```

#### 4. `POST /api/ai/validate` (`app/api/ai/validate/route.ts`)
- **Cabeceras:** `Content-Type: application/json`, `x-api-key: <CLAVE>` (obligatoria).
- **Cuerpo JSON:** `{ "provider": "gemini" | "openai" | "xai" | "stability" | "elevenlabs" | "bfl" | "fal" | "custom", "customBaseUrl"?: "https://..." }`.
- **Comportamiento por proveedor:**
  - `gemini`, `openai`, `xai`, `stability`, `elevenlabs`: realiza `GET` de bajo costo con `AbortSignal.timeout(10_000)` al endpoint de cuenta/modelos del proveedor.
  - `bfl` y `fal`: al no ofrecer endpoint gratuito de listado, valida longitud mínima (`>=12` / `>=10`) y responde `{ ok: true, note: "Key format valid (verified on first render)." }`.
  - `custom`: valida `customBaseUrl` con `assertSafeExternalUrl()` (defensa SSRF) antes de llamar a `${clean}/models`.
- **Respuestas:** `200` con `{ ok: true }` o `{ ok: false, error: "HTTP 401 (Unauthorized)" }`; `400` si falta clave, proveedor desconocido o `customBaseUrl` vacío.
- **Ejemplo `cURL`:**

```bash
curl -X POST http://localhost:3000/api/ai/validate \
  -H "Content-Type: application/json" \
  -H "x-api-key: $OPENAI_API_KEY" \
  -d '{"provider":"openai"}'
```

#### 5. `GET /api/auth/google-drive/start` (`app/api/auth/google-drive/start/route.ts`)
- **Parámetros Query:** `lang` (`"es"` o `"en"`), `state` (nonce CSRF generado en cliente).
- **Comportamiento:** Lee `GOOGLE_CLIENT_ID || NEXT_PUBLIC_GOOGLE_CLIENT_ID`. Si no está configurado, responde `307/302` hacia `/${lang}?tool=ai-image-streamer&drive_error=not_configured`. Si existe, redirige a `https://accounts.google.com/o/oauth2/v2/auth` con `response_type=token`, `redirect_uri=${origin}/google-drive-callback` y scopes `drive.file`, `userinfo.profile`, `userinfo.email`.

---

### 10.3 Integraciones Externas

| Servicio Externo | Host(s) Oficiales | Mecanismo de Auth | Uso en ClearCut |
|---|---|---|---|
| **Google AI Studio (Gemini)** | `generativelanguage.googleapis.com` | Header `x-goog-api-key` | Imagen (Nano Banana / Imagen), Vídeo (Veo), Audio (TTS / Lyria) |
| **OpenAI** | `api.openai.com` | `Authorization: Bearer` | Imagen (GPT Image), Edición con máscara, Vídeo (Sora), TTS |
| **xAI (Grok)** | `api.x.ai` | `Authorization: Bearer` | Imagen y Vídeo Grok |
| **Black Forest Labs (BFL)** | `api.bfl.ai` / `polling_url` | Header `x-key` | Familia FLUX (con polling autenticado) |
| **fal.ai** | `fal.run` / `queue.fal.run` | `Authorization: Key` | Modelos rápidos de Imagen y Vídeo |
| **Stability AI** | `api.stability.ai` | `Authorization: Bearer` | Stable Diffusion / Ultra / Core |
| **ElevenLabs** | `api.elevenlabs.io` | Header `xi-api-key` | Síntesis de voz multilingüe y SFX |
| **Custom OpenAI-Compatible** | URL HTTPS validada por SSRF guard | `Authorization: Bearer` | Gateways propios (LiteLLM, Together, Fireworks, etc.) |
| **Google Drive / OAuth** | `accounts.google.com`, `www.googleapis.com` | OAuth 2.0 Bearer (`drive.file`) | Respaldo opcional de activos IA en la nube del usuario |

---

### 10.4 Lectura por Niveles

- 🟢 **Junior:** Un *endpoint* es una puerta con dirección fija en el servidor (como `/api/ai/stream`). ClearCut solo tiene 5 puertas: 4 para hablar con proveedores de IA usando tu propia llave y 1 para iniciar sesión opcional en Google Drive.
- 🟡 **Mid:** Todas las llamadas al servidor usan `AbortSignal.timeout()` (10 s en validación, 45 s en descarga de medios remotos) para evitar conexiones colgadas que agoten los límites de *serverless functions*.
- 🔴 **Senior:** ⚠️ **Observación arquitectónica:** No existe *rate limiting* a nivel de aplicación en `app/api/ai/*` (ver Cap. 11 y Cap. 17). Aunque cada usuario paga sus propias cuotas BYOK, un atacante podría abusar de `POST /api/ai/stream` o `/validate` para consumir minutos de cómputo *serverless* del alojamiento; en producción se recomienda proteger `/api/ai/*` con un límite por IP en el borde (WAF / Vercel Firewall / Cloudflare Rate Limiting).


---

## 11. Seguridad y Privacidad

La seguridad de ClearCut Studio se diseña bajo el principio de **defensa en profundidad** (*defense-in-depth*) y **privacidad verificable por arquitectura**: minimizar la superficie de ataque eliminando la subida de archivos y la persistencia de secretos en servidor.

---

### 11.1 Cabeceras de Seguridad HTTP (`next.config.mjs:5-49`)

Todas las respuestas (`source: '/(.*)'`) incluyen `poweredByHeader: false` (oculta `X-Powered-By: Next.js`) y 8 cabeceras endurecidas, verificadas automáticamente en E2E (`tests/e2e/routes-seo-security.spec.ts`):

| Cabecera | Valor Exacto | Amenaza que Mitiga |
|---|---|---|
| `Cross-Origin-Embedder-Policy` | `require-corp` | Aislamiento estricto de proceso (Spectre/Meltdown) y requisito para `SharedArrayBuffer` (ONNX/WASM multihilo) |
| `Cross-Origin-Opener-Policy` | `same-origin` | Aísla el contexto de navegación frente a ataques *cross-origin window opener* |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Fuerza HTTPS durante 2 años contra ataques *downgrade* / MITM |
| `X-Content-Type-Options` | `nosniff` | Impide *MIME-sniffing* en navegadores |
| `X-Frame-Options` | `DENY` | Bloquea *clickjacking* impidiendo incrustación en `<iframe>` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Evita filtrar rutas/parámetros internos a dominios externos |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` | Deshabilita APIs sensibles del navegador que ClearCut no necesita |
| `X-DNS-Prefetch-Control` | `on` | Optimización controlada de resolución DNS |

---

### 11.2 Manejo de Secretos y Autenticación

1. **Bóveda BYOK Cliente (`lib/ai-studio/vault-crypto.ts`):**
   - Cifrado autenticado **AES-256-GCM** con derivación **PBKDF2-SHA256** (`310_000` iteraciones, OWASP 2023+), *salt* de 16 bytes e *IV* de 12 bytes aleatorios por escritura.
   - Política fuerte de contraseña maestra (`evaluatePasswordStrength`: ≥10 caracteres + mayúscula + minúscula + número + símbolo).
   - Llave de dispositivo en IndexedDB con `extractable: false`; auto-eliminación de claves legadas en texto plano (`API_VAULT_STORAGE_KEY`).
   - **Step-Up Auth:** ver, copiar, reemplazar o eliminar una llave exige reingresar la *Master Password*.
2. **Tránsito hacia Servidor (`app/api/ai/*`):**
   - Las claves viajan únicamente en la cabecera HTTPS `x-api-key`, se pasan al adaptador en memoria y nunca se escriben en disco, base de datos ni logs.
3. **OAuth 2.0 Google Drive (`app/api/auth/google-drive/start/route.ts`):**
   - Solicita el alcance mínimo `https://www.googleapis.com/auth/drive.file` (solo archivos creados por la app, nunca lectura global del Drive del usuario) + `userinfo.profile` / `userinfo.email`.
   - Utiliza `state` nonce almacenado en `sessionStorage` para mitigar CSRF en el callback.

---

### 11.3 Validación de Entradas y Defensas Implementadas

| Vector de Ataque | Defensa Verificada en Código | Archivo y Referencia |
|---|---|---|
| **SSRF (CWE-918)** | `assertSafeExternalUrl()` exige `https:`, rechaza `localhost`, `127.0.0.1`, `0.0.0.0`, `::1`, `metadata.google.internal`, `169.254.169.254`, `*.local`, `*.internal` y rangos IPv4 RFC1918 (`10/8`, `127/8`, `0/8`, `169.254/16`, `172.16/12`, `192.168/16`). Aplicado en `fetchRemoteMediaAsDataUrl` y `POST /api/ai/validate` (`custom`). | `lib/ai-studio/server/network-security.ts:8-51`, `app/api/ai/validate/route.ts:74` |
| **Path Traversal (CWE-22)** | `getBlogPost()` valida `lang` contra `ALLOWED_LANGS`, exige regex estricto `^[a-z0-9][a-z0-9-]*$` y verifica `path.resolve(fullPath).startsWith(langDirectory + path.sep)`. | `lib/blog.ts:82-98` |
| **Inyección HTML/XML** | `escapeAttr()` escapa `&`, `"`, `<` y `>` en los snippets generados por Favicon Generator (`<head>` y `browserconfig.xml`). | `components/favicon-generator/generator.ts:36-42` |
| **Fuga de Metadatos EXIF** | Re-codificación completa de píxeles en Canvas 2D + segunda pasada de verificación con `exifr.parse()` + anonimización opcional del nombre de archivo. | `components/exif-stripper/stripper.ts:209-233,259-284` |
| **Dependencias Vulnerables** | Auditoría automatizada `pnpm audit --audit-level=high` en cada push, PR y cron semanal (lunes 09:00 UTC). | `package.json:15`, `.github/workflows/ci.yml` |

---

### 11.4 Vulnerabilidades Potenciales y Brechas Detectadas (Auditoría Honesta)

1. **Ausencia de `Content-Security-Policy` (CSP) explícita en `next.config.mjs`:** Actualmente se configuran COOP/COEP/HSTS/X-Frame-Options, pero no existe cabecera `Content-Security-Policy`. Dado que la bóveda Runtime puede descifrarse desde el mismo origen si ocurre un XSS, definir una CSP estricta (permitiendo `wasm-unsafe-eval` para los códecs WASM y ONNX) es una mejora prioritaria (P1).
2. **`dangerouslySetInnerHTML` en `components/blog/accessibility-tools.tsx`:** Inyecta estilos `.high-contrast` en línea; mover esas reglas a `app/globals.css` eliminaría la necesidad de `style-src 'unsafe-inline'` bajo CSP.
3. **Ausencia de *Rate Limiting* en `app/api/ai/*`:** Los *Route Handlers* no implementan limitación por IP en código; se depende del WAF/borde del proveedor de despliegue para prevenir abuso de cómputo *serverless*.
4. **SSRF por *DNS Rebinding*:** `assertSafeExternalUrl()` valida el literal del *hostname* antes de `fetch()`, sin validar la IP resuelta por DNS en tiempo de conexión.
5. **OAuth *Implicit Grant* (`response_type=token`) en Google Drive:** El *access token* viaja en el fragmento `#access_token=` hacia `/google-drive-callback`. Aunque `sessionStorage` limita su vida a la pestaña, migrar a **Authorization Code + PKCE** es la recomendación moderna (RFC 9700).

---

### 11.5 Política de Divulgación y Cumplimiento (`SECURITY.md`)

- **Versiones soportadas:** Rama `1.1.x` (`main`) con auditorías semanales automatizadas.
- **Canales privados:** GitHub Private Vulnerability Reporting o `soporte@clearcut.studio` con asunto `[SECURITY] ClearCut Studio — <resumen>`. Nunca reportar vulnerabilidades en Issues públicos.
- **SLA de respuesta:** Acuse en **48 horas**, triaje en **5 días hábiles**, corrección priorizada y divulgación coordinada con GitHub Security Advisory.

---

### 11.6 Lectura por Niveles

- 🟢 **Junior:** La app protege tu privacidad en tres capas: tus fotos no suben al servidor, tus claves de IA se guardan en una caja fuerte AES-256 en tu navegador y el servidor bloquea direcciones internas peligrosas.
- 🟡 **Mid:** Antes de agregar un nuevo *endpoint* o campo renderizado desde entrada del usuario, valida URLs con `assertSafeExternalUrl()`, evita `dangerouslySetInnerHTML` y verifica que `pnpm security:audit` pase en verde.
- 🔴 **Senior:** La prioridad #1 de endurecimiento post-v1.1 es introducir una cabecera `Content-Security-Policy` compatible con `wasm-unsafe-eval` + *rate limiting* en borde para `/api/ai/*` + migración a OAuth PKCE para Google Drive.


---

## 12. Pruebas Automatizadas

ClearCut Studio aplica una pirámide pragmática de tres capas: **verificación estática de tipos** (`tsc --noEmit`), **pruebas unitarias rápidas en Vitest** (lógica pura, criptografía, seguridad, algoritmos binarios y catálogo) y **pruebas End-to-End en Playwright** sobre el *build* de producción real (`next start -p 3099`).

---

### 12.1 Comandos de Ejecución (`package.json:10-15`)

| Comando | Herramienta | Qué verifica | Prerrequisito |
|---|---|---|---|
| `pnpm typecheck` | TypeScript (`tsc --noEmit`) | Integridad de tipos en todo el repositorio (0 errores) | Ninguno |
| `pnpm test:unit` | Vitest (`vitest run`) | Ejecuta las 8 suites en `tests/unit/` (32 tests) | Ninguno |
| `pnpm test:e2e` | Playwright (`playwright test`) | Ejecuta las 3 suites en `tests/e2e/` contra `http://localhost:3099` | **Ejecutar `pnpm build` previamente** (`playwright.config.ts:30`) |
| `pnpm security:audit` | `pnpm audit --audit-level=high` | Vulnerabilidades High/Critical en dependencias | Conexión a registro npm |
| `pnpm test:all` | Pipeline completo local | `typecheck` → `test:unit` → `build` → `test:e2e` | Navegador Chromium/Edge instalado |

> 💡 **Consejo:** En local, `playwright.config.ts:24-26` utiliza Microsoft Edge (`channel: 'msedge'`) para evitar descargas adicionales en Windows, mientras que en CI (`process.env.CI === "true"`) utiliza `Desktop Chrome` (Chromium) con `retries: 2`, `workers: 2`, `trace: 'on-first-retry'` y `screenshot: 'only-on-failure'`.

---

### 12.2 Inventario de Suites y Cobertura Actual

#### Suites Unitarias (`tests/unit/` — 8 archivos, 32 tests verificados)
1. `tests/unit/ai-studio.test.ts`: catálogo de proveedores/modelos, criptografía de bóveda AES-256-GCM (`vault-crypto.ts`), política de contraseñas y validación SSRF (`assertSafeExternalUrl`).
2. `tests/unit/aspect-ratio-fitter.test.ts`: `resolveTargetRatio`, `calculateCanvasDimensions` (respetando `maxDim = 2400`) y `normalizeGradientColors`.
3. `tests/unit/blog-security.test.ts`: carga de artículos `es`/`en` ordenados por fecha y bloqueo de ataques **CWE-22 Path Traversal** (`../../README`, `foo\bar`, bytes nulos `\0`, locales inválidos).
4. `tests/unit/dictionaries-integrity.test.ts`: paridad estructural y de claves entre `dictionaries/es.json` y `dictionaries/en.json`.
5. `tests/unit/exif-stripper.test.ts`: `classifyTag`, `formatExifValue`, `buildRawMetadataEntries`, `assessPrivacyRisk` y `getCleanFileName` (normal y anonimizado).
6. `tests/unit/favicon-generator.test.ts`: `encodePngsToIco` (cabecera `ICONDIR` 6 bytes + entradas 16 bytes), `normalizePublicPath` y `escapeAttr`.
7. `tests/unit/gradient-extractor.test.ts`: `rgbToHex`, `hexToRgb`, `rgbToHslString`, `getContrastRatio` (WCAG 2.1) y generación de CSS/Tailwind.
8. `tests/unit/tools-catalog.test.ts`: integridad de `STUDIO_TOOLS`, `UPCOMING_TOOLS`, `IMPLEMENTED_SLUGS` y búsqueda por slug.

#### Suites End-to-End (`tests/e2e/` — 3 archivos)
1. `tests/e2e/landing-hero.spec.ts`: renderizado de la landing, cambio de los 6 lentes del Hero y cambio de idioma `es`/`en`.
2. `tests/e2e/routes-seo-security.spec.ts`: cabeceras HTTP de seguridad (`COOP`, `COEP`, `HSTS`, `X-Frame-Options: DENY`, `nosniff`), `robots.txt`, `sitemap.xml`, redirección de raíz y rechazo `404` ante *path traversal* en `/es/blog/../../README`.
3. `tests/e2e/studio-tools.spec.ts`: navegación e hidratación real de las herramientas del estudio sin errores de consola.

- **⚠️ Cobertura cuantitativa (% líneas/ramas):** `⚠️ No determinado en el código proporcionado` — `package.json` no configura actualmente un umbral ni reporte `--coverage` (`@vitest/coverage-v8`). Pregunta abierta: ¿desea el equipo fijar un umbral mínimo de cobertura en CI (p. ej., 80% en `lib/`)?

---

### 12.3 Ejemplo Real y Cómo Escribir una Prueba Nueva

**Extracto real (`tests/unit/blog-security.test.ts:32-44`):**

```ts
  it("blocks path traversal and invalid locale attacks (CWE-22)", () => {
    expect(getBlogPosts("../..")).toEqual([]);
    expect(getBlogPosts("es/../../")).toEqual([]);
    expect(getBlogPosts("fr")).toEqual([]);

    expect(getBlogPost("es", "../../README")).toBeNull();
    expect(getBlogPost("es", "../en/how-to-remove-backgrounds")).toBeNull();
    expect(getBlogPost("../..", "README")).toBeNull();
    expect(getBlogPost("es", "foo/bar")).toBeNull();
    expect(getBlogPost("es", "foo\\bar")).toBeNull();
    expect(getBlogPost("es", "como-eliminar-fondos\0")).toBeNull();
    expect(getBlogPost("es", "non-existent-slug-xyz")).toBeNull();
  });
```

**Pasos para añadir una prueba nueva:**
1. **Unitaria:** Crea `tests/unit/<modulo>.test.ts`, importa funciones puras usando el alias `@/...`, usa `describe` / `it` / `expect` de `vitest` y ejecuta `pnpm test:unit`.
2. **E2E:** Crea `tests/e2e/<flujo>.spec.ts` importando `{ test, expect }` de `@playwright/test`, navega a rutas relativas (`/es/...`), ejecuta `pnpm build` y luego `pnpm test:e2e`.

---

### 12.4 Lectura por Niveles

- 🟢 **Junior:** Las pruebas unitarias comprueban piezas pequeñas de matemática o seguridad en milisegundos; las pruebas E2E abren un navegador real y hacen clic como un usuario para asegurar que nada se rompió al compilar.
- 🟡 **Mid:** Al extraer lógica pura de un componente React a un módulo `.ts` (como `fitter.ts`, `stripper.ts` o `generator.ts`), añades inmediatamente cobertura Vitest sin necesitar navegador.
- 🔴 **Senior:** La mayor brecha de testing actual es la falta de pruebas de integración para el Web Worker WASM (`public/workers/encoder.js`) y para los flujos SSE de `/api/ai/stream` con *mocks* HTTP (`msw` o `vi.spyOn(globalThis, "fetch")`), además de habilitar `@vitest/coverage-v8` en CI.


---

## 13. CI/CD y Despliegue

El repositorio cuenta con un *pipeline* de Integración Continua (CI) en **GitHub Actions** (`.github/workflows/ci.yml`, 94 líneas) que actúa como compuerta obligatoria de calidad, seguridad y regresión E2E.

---

### 13.1 Pipeline CI Paso a Paso (`.github/workflows/ci.yml`)

```mermaid
flowchart LR
    T["Triggers: push/PR (main, master) | Cron lunes 09:00 UTC | workflow_dispatch"] --> J1
    subgraph J1["Job 1: quality-and-security (15 min, ubuntu-latest, Node 22)"]
        S1["checkout@v4 + pnpm@v4 + setup-node@v4 (cache: pnpm)"] --> S2["pnpm install --frozen-lockfile"]
        S2 --> S3["pnpm typecheck"]
        S3 --> S4["pnpm security:audit"]
        S4 --> S5["pnpm test:unit"]
    end
    J1 -- "needs: quality-and-security" --> J2
    subgraph J2["Job 2: build-and-e2e (30 min, ubuntu-latest, Node 22)"]
        B1["checkout + pnpm + Node 22 + install --frozen-lockfile"] --> B2["playwright install --with-deps chromium"]
        B2 --> B3["pnpm build (next build --webpack)"]
        B3 --> B4["pnpm test:e2e (next start -p 3099)"]
        B4 --> B5["upload-artifact@v4: playwright-report (14d) + test-results si falla"]
    end
```

**Configuraciones clave verificadas en `.github/workflows/ci.yml`:**
- **Disparadores (`on`, líneas 3–11):** `push` y `pull_request` hacia `main`/`master`, cron semanal `0 9 * * 1` (lunes 09:00 UTC) y ejecución manual `workflow_dispatch`.
- **Concurrencia (`lines 13–15`):** `cancel-in-progress: true` agrupado por `${{ github.workflow }}-${{ github.ref }}`, ahorrando minutos de runner al hacer varios *pushes* rápidos en una misma rama.
- **Permisos mínimos (`lines 17–18`):** `contents: read` (principio de mínimo privilegio).
- **Artefactos (`lines 80–94`):** Sube `playwright-report/` siempre que no se cancele (`retention-days: 14`) y `test-results/` (trazas y capturas) únicamente cuando falla (`if: ${{ failure() }}`).

---

### 13.2 Ambientes, Despliegue Continuo (CD), Release y Rollback

- **Ambiente Local (`dev`):** `pnpm dev` (`next dev --webpack` en `http://localhost:3000`, Service Worker Serwist deshabilitado en desarrollo según `next.config.mjs:55`).
- **Ambiente de Producción / Staging:**
  - `⚠️ No determinado en el código proporcionado`: Aunque `package.json:58` incluye `@vercel/analytics` y `next.config.mjs` configura cabeceras estándar de Next.js, **no existe** `vercel.json`, `Dockerfile` ni *workflow* de despliegue automático (`deploy.yml`) en el repositorio.
  - **Preguntas abiertas para el equipo:** (1) ¿El despliegue a producción y *preview/staging* se realiza mediante integración nativa Git de Vercel? (2) ¿Existe protección de rama (*Branch Protection*) exigiendo que `quality-and-security` y `build-and-e2e` pasen antes de hacer *merge* a `main`? (3) ¿Cuál es la política de versionado/etiquetado (`git tag v1.x.y`) y canal de notificación de *releases*?
- **Proceso estándar de Release (verificable en repo):**
  1. Abrir PR hacia `main` y esperar aprobación de `quality-and-security` y `build-and-e2e`.
  2. Hacer *merge* a `main` (o actualizar `version` en `package.json` si corresponde a una versión menor/mayor).
  3. Verificar en producción las rutas `/es`, `/en`, `/sitemap.xml`, `/robots.txt` y las cabeceras HTTP (`COOP`/`COEP`/`HSTS`).
- **Procedimiento de Rollback:**
  - **En Git:** `git revert <commit_sha>` sobre `main` y *push* (dispara el CI y genera un nuevo despliegue limpio sin reescribir historia).
  - **En plataforma de hosting (p. ej., Vercel Instant Rollback):** `⚠️ No determinado en el código proporcionado` — promover el despliegue previo saludable desde el panel del proveedor mientras se aplica el `git revert`.
  - **⚠️ Cuidado con el Service Worker (`app/sw.ts`):** Al tener `skipWaiting: true` y `clientsClaim: true`, un rollback publicado reemplaza automáticamente la caché del navegador en la siguiente visita del usuario.

---

### 13.3 Lectura por Niveles

- 🟢 **Junior:** Cada vez que subes cambios a GitHub, un robot automático instala el proyecto desde cero, revisa errores de tipos, busca librerías inseguras, corre los 32 tests rápidos, compila la app y abre Chrome para probar las páginas.
- 🟡 **Mid:** Gracias a `pnpm install --frozen-lockfile`, el CI falla inmediatamente si modificaste `package.json` sin actualizar `pnpm-lock.yaml`; nunca hagas *commit* de dependencias sin su *lockfile*.
- 🔴 **Senior:** El Job 2 vuelve a ejecutar `pnpm install --frozen-lockfile` de forma independiente. En repositorios con mayor volumen de PRs, cachear el binario de Chromium (`~/.cache/ms-playwright`) reduciría el tiempo de `build-and-e2e` en ~30–60 s por ejecución.


---

## 14. Operación y Mantenimiento (Runbook)

Este manual operativo detalla cómo vigilar, mantener y diagnosticar **ClearCut Studio** en operación diaria.

---

### 14.1 Monitoreo, Logs y Alertas

| Señal / Fuente | Qué observa | Dónde mirar | Estado en código |
|---|---|---|---|
| **Telemetría Web** | Tráfico de páginas y rutas activas (`<Analytics />` de `@vercel/analytics`) | Panel de Vercel Analytics | Verificado (`package.json:58`, `app/[lang]/layout.tsx`) |
| **Logs de *Route Handlers*** | Errores 4xx/5xx en `/api/ai/*` y `/api/auth/google-drive/start` | Consola del proveedor *serverless* / stdout `next start` | Verificado (`app/api/*`) |
| **Alerta Semanal de Seguridad y Regresión** | Vulnerabilidades npm High/Critical + rotura de tests unitarios/E2E | GitHub Actions (`CI Quality, Security & E2E Gate`, lunes 09:00 UTC) | Verificado (`.github/workflows/ci.yml:8-10`) |
| **APM / Error Tracking / Uptime externo (Sentry, Datadog, PagerDuty)** | Errores JS en cliente, latencia P95 y disponibilidad 24/7 | `⚠️ No determinado en el código proporcionado` | No existe SDK de Sentry/Datadog en `package.json`. Pregunta: ¿existe monitoreo externo configurado a nivel de infraestructura? |

---

### 14.2 Tareas de Mantenimiento Periódicas

- **Diarias (en días con despliegue):**
  - Revisar ejecuciones fallidas en GitHub Actions y artefactos `playwright-failure-artifacts` si algún PR o *push* falló.
  - Verificar ausencia de picos de errores `500` en `/api/ai/stream`, `/api/ai/video` y `/api/ai/audio` (frecuentemente causados por cambios de esquema o *deprecations* en APIs de OpenAI, Google, BFL o fal.ai).
- **Semanales (lunes tras el cron de CI 09:00 UTC):**
  - Revisar el resultado de `pnpm security:audit` en el cron semanal; si aparecen avisos `high`/`critical`, actualizar paquetes afectados y abrir PR.
  - Verificar que las URLs de modelos de `lib/ai-studio/catalog/*` sigan vigentes en sus proveedores.
- **Mensuales:**
  - Ejecutar `pnpm outdated` y planificar actualizaciones controladas de Next.js, React, `@imgly/background-removal`, `@serwist/next` y `@playwright/test`.
  - Probar manualmente una sesión completa en modo incógnito (verificando descarga de pesos ONNX, códecs `/wasm/*.wasm`, registro de Service Worker y cifrado/descifrado de bóveda BYOK).

---

### 14.3 Procedimientos Paso a Paso (Tareas Frecuentes)

#### Procedimiento A: Agregar una Nueva Herramienta Local al Estudio
1. Crea la carpeta `components/<mi-herramienta>/` con `<mi-herramienta>-app.tsx`, `upload-section.tsx` (usando `<ToolUploadShell />` de `components/studio/tool-upload-shell.tsx`) y la lógica pura en un módulo `.ts` separado (sin DOM).
2. Registra la entrada en `lib/catalog/active-tools.ts` (o `upcoming-tools.ts`) y agrega su slug a `IMPLEMENTED_SLUGS`.
3. Añade el `next/dynamic` correspondiente en `app/[lang]/home-client.tsx` y en el enrutador de herramienta `app/[lang]/[tool]/page.tsx`.
4. Añade sus textos en `dictionaries/es.json` y `dictionaries/en.json` (manteniendo paridad exacta de claves).
5. Crea pruebas unitarias en `tests/unit/<mi-herramienta>.test.ts` y valida todo con:
   ```bash
   pnpm typecheck && pnpm test:unit && pnpm build && pnpm test:e2e
   ```

#### Procedimiento B: Actualizar Dependencias de Forma Segura
1. Ejecuta `pnpm outdated` para identificar versiones disponibles.
2. Actualiza en una rama dedicada (`chore/deps-YYYY-MM`): `pnpm update <paquete>` (o edita `package.json` y ejecuta `pnpm install`).
3. Si actualizas `next`, consulta primero `node_modules/next/dist/docs/` (regla en `AGENTS.md`).
4. Verifica los 4 pilares antes de abrir PR:
   ```bash
   pnpm typecheck && pnpm security:audit && pnpm test:unit && pnpm build && pnpm test:e2e
   ```

#### Procedimiento C: Rotar Credenciales OAuth de Google Drive
1. En Google Cloud Console → *APIs & Services → Credentials*, crea un nuevo OAuth 2.0 Client ID (tipo *Web application*) con URI de redirección autorizada `https://<tu-dominio>/google-drive-callback`.
2. Actualiza las variables de entorno `GOOGLE_CLIENT_ID` y/o `NEXT_PUBLIC_GOOGLE_CLIENT_ID` en el proveedor de hosting (o `.env.local` en local).
3. Redespliega la aplicación y verifica que `GET /api/auth/google-drive/start?lang=es` redirija con el nuevo `client_id`.
4. Revoca el Client ID anterior en Google Cloud Console.

#### Procedimiento D: Restaurar un Respaldo
- **Base de datos de servidor:** No aplica (arquitectura sin BD, Cap. 9).
- **Código / Artículos del blog (`content/blog/`):** Restaurar desde Git (`git checkout <commit> -- content/blog/` o `git revert <commit>`).
- **Bóveda BYOK de un usuario final:** Por diseño *zero-knowledge* no existe respaldo en servidor; el usuario debe usar "Purgar bóveda" (`purgeEncryptedVault()`) y reingresar sus API keys.

---

### 14.4 Guía de Resolución de Problemas (*Troubleshooting*)

| Síntoma | Causa Probable | Diagnóstico | Solución |
|---|---|---|---|
| `background-remover` lento o falla `SharedArrayBuffer is not defined` | Cabeceras `COOP`/`COEP` ausentes o sobreescritas por proxy/CDN | Abrir DevTools → Network → revisar cabeceras de respuesta (`Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Embedder-Policy: require-corp`) | Asegurar que el proxy/CDN no elimine los headers definidos en `next.config.mjs:14-21`. |
| `image-optimizer` falla al codificar AVIF/WebP/MozJPEG | Worker `/workers/encoder.js` o `/wasm/*.wasm` devolviendo 404 | DevTools → Console/Network buscando `/workers/encoder.js` y `/wasm/avif_enc.wasm` | Verificar que `public/workers/` y `public/wasm/` estén incluidos en el despliegue y sin bloqueos MIME. |
| `pnpm dev` o `pnpm build` falla con error de Turbopack/Serwist | Se ejecutó `next dev` / `next build` sin `--webpack` | Comprobar comando ejecutado | Usar siempre `pnpm dev` / `pnpm build` (incluyen `--webpack` en `package.json:7-8`). |
| `pnpm test:e2e` falla con error de arranque en puerto 3099 | No existe build `.next` previo o puerto 3099 ocupado | Revisar salida de `webServer` (`pnpm exec next start -p 3099`) | Ejecutar `pnpm build` primero y liberar el puerto 3099. |
| `POST /api/ai/validate` o `/stream` devuelve `Blocked private IP range` o `Only HTTPS URLs are permitted` | URL `customBaseUrl` o recurso remoto apunta a HTTP o red privada (SSRF guard) | Revisar payload `customBaseUrl` | Usar un endpoint público `https://` válido; no deshabilitar `assertSafeExternalUrl()`. |
| Botón "Conectar Google Drive" redirige con `drive_error=not_configured` | Variables `GOOGLE_CLIENT_ID` y `NEXT_PUBLIC_GOOGLE_CLIENT_ID` vacías | Revisar variables de entorno del servidor | Configurar `GOOGLE_CLIENT_ID` en el entorno y reiniciar/redesplegar. |
| Usuario ve versión antigua tras un despliegue | Service Worker en transición o caché agresiva de CDN | DevTools → Application → Service Workers | Recargar una vez (`skipWaiting: true` activa la nueva versión); en casos extremos hacer *Unregister* del SW. |

---

### 14.5 Gestión de Incidentes y Escalamiento

- **Incidentes de Seguridad:** Seguir estrictamente `SECURITY.md` (canal privado GitHub Security Advisories o `soporte@clearcut.studio`; acuse ≤48 h, triaje ≤5 días hábiles, parche inmediato en `main` para Severidad Crítica/Alta).
- **Incidentes Operativos (caída o degradación):**
  1. **Contener:** Ejecutar rollback (Cap. 13.2) si el incidente coincide con un despliegue reciente.
  2. **Aislar:** Determinar si el fallo afecta a herramientas locales (cliente/WASM) o a pasarelas `/api/ai/*` (proveedor externo caído).
  3. **Comunicar y post-mortem:** `⚠️ No determinado en el código proporcionado` — no existe matriz de guardia (*on-call*) ni herramienta de *status page* definida en el repositorio. Pregunta: ¿quién actúa como responsable de escalamiento primario y secundario en producción?

---

### 14.6 Lectura por Niveles

- 🟢 **Junior:** Este capítulo es tu "manual de emergencias": te dice exactamente qué comandos correr si algo falla, dónde mirar los errores y cómo añadir una herramienta paso a paso.
- 🟡 **Mid:** La tabla de *Troubleshooting* cubre el 90% de los problemas reales del stack (COOP/COEP, `--webpack` de Serwist, build previo a Playwright y SSRF guard).
- 🔴 **Senior:** Al ser una arquitectura *stateless* sin BD, el MTTR (*Mean Time To Recovery*) ante regresiones de código se reduce al tiempo de un rollback de despliegue + activación del Service Worker. Incorporar monitoreo sintético de `/es`, `/en` y `/api/ai/validate` cerraría la brecha de observabilidad externa.


---

## 15. Guía de Contribución

Esta guía recoge las normas obligatorias definidas en `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `LICENSE.md` y `AGENTS.md` para mantener la coherencia arquitectónica y de calidad del repositorio.

---

### 15.1 Principios Arquitectónicos Obligatorios (`CONTRIBUTING.md:16-31`)

1. **Local-First y Cero Subidas por Defecto:** Las herramientas estándar jamás pueden enviar archivos del usuario a servidores externos; todo procesamiento ocurre vía WASM, ONNX Runtime Web, Canvas 2D/WebGL o Web Workers. Cualquier capacidad en la nube opt-in (como *Prompt Studio* BYOK) debe aislarse explícitamente y exigir credenciales del usuario.
2. **Hilo Principal Fluido (60 FPS):** Códecs pesados, inferencia neuronal y operaciones por lotes pertenecen a **Web Workers** o flujos no bloqueantes; revocar siempre `URL.createObjectURL` al desmontar.
3. **Compatibilidad con Cross-Origin Isolation:** Cualquier recurso externo debe respetar `COOP: same-origin` y `COEP: require-corp` (`next.config.mjs`) para no romper `SharedArrayBuffer`.
4. **Paridad Bilingüe (`en` y `es`):** Toda cadena visible debe añadirse simultáneamente a `dictionaries/en.json` y `dictionaries/es.json` (y en `lib/catalog/*` si aplica), validada por `tests/unit/dictionaries-integrity.test.ts`.
5. **Cero Telemetría Invasiva:** Prohibido introducir scripts publicitarios, *fingerprinting* o analítica sobre archivos del usuario.
6. **Licencia y Conducta:** Toda contribución se rige por `CODE_OF_CONDUCT.md` y la licencia **PolyForm Noncommercial License 1.0.0** (`LICENSE.md`).

---

### 15.2 Convenciones de Código, Estilo y Nomenclatura

- **TypeScript estricto:** `tsconfig.json` con `strict: true` y alias `@/*` hacia la raíz. Sin `any` injustificados; `"use client"` únicamente en componentes que usen hooks o APIs del navegador.
- **Nomenclatura de archivos:** `kebab-case` para todos los archivos y carpetas (`studio-dropzone.tsx`, `vault-crypto.ts`, `aspect-ratio-fitter/`).
- **Nomenclatura de símbolos:** `PascalCase` para componentes/tipos/interfaces, `camelCase` para funciones/variables/hooks (`useEncryptedVault`), `UPPER_SNAKE_CASE` para constantes globales (`PBKDF2_ITERATIONS`, `IMPLEMENTED_SLUGS`).
- **Modularidad:** Mantener lógica pura (cálculos, parsers, criptografía) en módulos `.ts` sin DOM para habilitar pruebas en Vitest; reutilizar `<ToolUploadShell />`, `<StudioDropzone />` y `<DarkroomCodePanel />` en herramientas nuevas.
- **Regla Next.js 16 (`AGENTS.md`):** Consultar `node_modules/next/dist/docs/` antes de usar APIs de Next.js 16 (`proxy.ts`, `params`/`searchParams` asíncronos, `--webpack`).

---

### 15.3 Flujo de Ramas, Commits y Code Review (`CONTRIBUTING.md:89-106`)

1. **Issue previo** para cambios mayores de UI o nuevas herramientas.
2. **Ramas descriptivas** desde `main`: `feat/<descripcion>`, `fix/<descripcion>`, `docs/<descripcion>`, `chore/<descripcion>`, `test/<descripcion>`.
3. **Conventional Commits obligatorios:**
   - `feat(optimizer): add lossless WebP preset toggle`
   - `fix(remover): release object URLs after canvas export`
   - `docs(readme): clarify COOP/COEP header requirements`
   - `test(e2e): cover dark-mode favicon preview`
4. **Checklist de Code Review:**
   - ¿Cero peticiones de red no solicitadas en herramientas locales?
   - ¿Paridad completa `es`/`en` y soporte tema claro/oscuro + móvil/escritorio?
   - ¿Validación de entradas (SSRF, CWE-22, escape HTML) y limpieza de `ObjectURL`/listeners?

---

### 15.4 Definición de "Terminado" (*Definition of Done*)

Un Pull Request se considera **terminado** únicamente cuando cumple las 6 condiciones:
1. `pnpm typecheck` pasa con **0 errores**.
2. `pnpm test:unit` pasa al 100% (incluyendo tests nuevos para la funcionalidad añadida).
3. `pnpm security:audit` no reporta vulnerabilidades `high` o `critical`.
4. `pnpm build` compila limpio con `--webpack` + Serwist PWA.
5. `pnpm test:e2e` pasa en verde sobre el *build* de producción.
6. Traducciones `es`/`en` sincronizadas y plantilla de PR completada.

---

### 15.5 Lectura por Niveles

- 🟢 **Junior:** Antes de enviar tu primer Pull Request, asegúrate de crear una rama desde `main`, escribir mensajes de *commit* claros (`feat(...)` o `fix(...)`), traducir tus textos a español e inglés y correr `pnpm test:all`.
- 🟡 **Mid:** Reutiliza las primitivas compartidas en `components/studio/` y separa siempre la lógica pura en `.ts` para facilitar el *code review* y los tests unitarios.
- 🔴 **Senior:** El punto más delicado en *code review* es vigilar regresiones de aislamiento cross-origin (`COEP: require-corp`), fugas de memoria con `ObjectURL` / contextos WebGL y cualquier superficie XSS cercana a la bóveda Runtime.


---

## 16. Rendimiento y Escalabilidad

Al desplazar el cómputo de imagen al **dispositivo del usuario** (Edge-Zero / *Client-First*), la escalabilidad de ClearCut Studio crece linealmente con el número de usuarios: **10,000 usuarios simultáneos editando imágenes consumen 0 CPU adicional en el servidor**. El rendimiento se evalúa, por tanto, en dos planos: **cliente (navegador/WASM/GPU/RAM)** y **pasarela *serverless* (`/api/ai/*`)**.

---

### 16.1 Optimizaciones Implementadas y Verificadas en Código

| Optimización | Implementación Real | Impacto |
|---|---|---|
| **Code-Splitting agresivo** | `app/[lang]/home-client.tsx` carga las 9 herramientas vía `next/dynamic({ ssr: false })`; `ai-streamer-app.tsx` carga diferidamente los paneles secundarios (`EditImagePanel`, `CreateVideoPanel`, `CreateAudioPanel`, `ApiVaultPanel`, `GalleryModal`). | Reduce drásticamente el JavaScript inicial (*First Load JS*) en la landing. |
| **Carga bajo demanda de ONNX** | `Promise.all([import("@imgly/background-removal"), fetch(imageSrc)])` en `background-remover-app.tsx:37`. | El usuario no descarga el runtime neuronal hasta que procesa su primera foto. |
| **Zero-Copy Web Worker + Caché WASM** | `optimizer-workspace.tsx` transfiere `ArrayBuffer` como *Transferable* `[pixelBuffer]`; `public/workers/encoder.js` cachea instancias compiladas en `moduleCache`. | Mantiene 60 FPS durante compresión AVIF/WebP/MozJPEG y evita recompilar WASM. |
| **Aislamiento Cross-Origin (`SharedArrayBuffer`)** | `COOP: same-origin` + `COEP: require-corp` en `next.config.mjs`. | Habilita hilos SIMD/pthreads en ONNX Runtime Web. |
| **Límites de lienzo y muestreo ligero** | `maxDim = 2400` en `aspect-ratio-fitter/fitter.ts:41`; canvas *offscreen* `300×200` con `{ willReadFrequently: true }` en `use-image-eyedropper.ts:33-35`. | Evita *out-of-memory* en móviles y lecturas GPU lentas en `mousemove`. |
| **Concurrencia acotada en SSE** | `concurrency = Math.min(4, count)` (`count` acotado a `1..8`) en `app/api/ai/stream/route.ts:43,68`. | Evita disparar *rate limits* instantáneos en proveedores IA y entrega tarjetas progresivamente. |
| **Caché PWA** | `app/sw.ts` + `@serwist/next` (`defaultCache`, `precacheEntries`). | Arranque instantáneo en visitas recurrentes y uso *offline* de herramientas locales. |

---

### 16.2 Cuellos de Botella y Límites Conocidos

1. **Pincel `applyBrush` en fotos >12 MP (`lib/canvas-utils.ts:24-74`):** Clona el `Uint8ClampedArray` completo en cada evento de puntero ($O(W \cdot H)$ de copia + $O(r^2)$ de dibujo), generando presión de *Garbage Collection* en imágenes 4K.
2. **Creación de contexto WebGL por render (`components/aspect-ratio-fitter/webgl-quad.ts:20-29`):** Cada cambio en los sliders 3D instancia un nuevo `<canvas>` y contexto WebGL sin invocar `WEBGL_lose_context`. Al superar ~8–16 renders rápidos, el navegador puede expulsar contextos antiguos y caer al fallback 2D.
3. **Compresión AVIF síncrona dentro del Worker (`public/workers/encoder.js`):** Si el usuario arrastra el slider de calidad muy rápido, las peticiones anteriores que ya entraron a `mod.encode()` no se pueden abortar a mitad de ejecución; solo se descartan al resolver.
4. **Memoria en lotes masivos (`batch-watermarker/watermarker.ts`):** Acumular docenas de imágenes 4K como `Blob` antes de `zip.generateAsync()` puede superar la cuota de RAM en Safari iOS (~300–500 MB por pestaña).
5. **Timeouts *serverless* en `/api/ai/*`:** `stream/route.ts` y `video/route.ts` fijan `maxDuration = 120` s (`audio/route.ts`: `60` s), y `fetchRemoteMediaAsDataUrl` tiene `AbortSignal.timeout(45_000)`. Modelos lentos (p. ej., vídeo largo o colas congestionadas de Replicate/BFL) pueden acercarse a estos techos.
6. **Tamaño de payloads Base64 en `/api/ai/stream`:** Enviar múltiples `referenceImages` + `maskImage` en JSON Base64 incrementa el cuerpo en ~33% y puede chocar con el límite de cuerpo *serverless* (p. ej., 4.5 MB en Vercel) si el cliente no redimensiona previamente imágenes 4K.

---

### 16.3 Recomendaciones Concretas de Optimización

- **Cliente:** (1) Mutar un buffer de trabajo durante el arrastre de `applyBrush` y clonar una sola instantánea en `pointerup`; (2) reutilizar un único contexto WebGL *offscreen* en `webgl-quad.ts` (o liberar explícitamente con `loseContext()`); (3) redimensionar `referenceImages` a máx. 2048 px antes de enviarlas a `/api/ai/stream`.
- **Servidor:** (1) Añadir *rate limiting* por IP en el borde/WAF para `/api/ai/*`; (2) mantener el patrón `start` + `poll` para cualquier nuevo modelo asíncrono largo en lugar de mantener conexiones abiertas >60 s.

---

### 16.4 Lectura por Niveles

- 🟢 **Junior:** Como las fotos se editan en tu propia computadora y no en un servidor central, la app no se vuelve lenta aunque entren miles de personas al mismo tiempo; el límite principal es la memoria RAM de tu navegador.
- 🟡 **Mid:** Respeta siempre el patrón `next/dynamic` para módulos pesados y el uso de `Transferable` al comunicarte con Web Workers.
- 🔴 **Senior:** Las tres optimizaciones de mayor retorno (ROI) en cliente son el *pooling* de contexto WebGL en `webgl-quad.ts`, el *double-buffering* en `applyBrush` y la compresión/escalado previo de imágenes de referencia antes de `POST /api/ai/stream`.


---

## 17. Deuda Técnica, Riesgos y Roadmap

Esta sección consolida de manera transparente los **problemas reales detectados en el código**, su impacto, prioridad y plan de mitigación, junto con las refactorizaciones recientes ya aplicadas y la hoja de ruta del producto.

---

### 17.1 Matriz de Deuda Técnica y Riesgos Detectados

| ID | Prioridad | Problema Detectado (Archivo) | Impacto | Propuesta de Solución |
|---|---|---|---|---|
| **DT-01** | **P0 (Seguridad)** | Ausencia de cabecera `Content-Security-Policy` (CSP) en `next.config.mjs` y uso de `dangerouslySetInnerHTML` en `components/blog/accessibility-tools.tsx`. | Un XSS en el mismo origen podría invocar `loadRuntimeEncryptedVault()` sobre la bóveda Runtime. | Mover `.high-contrast` a `app/globals.css` y añadir CSP estricta con `'wasm-unsafe-eval'` en `next.config.mjs`. |
| **DT-02** | **P0 (Disponibilidad)** | Falta de *rate limiting* por IP en `app/api/ai/{stream,video,audio,validate}/route.ts`. | Posible abuso de minutos de cómputo *serverless* mediante peticiones automatizadas. | Configurar *rate limiting* en borde (WAF / Vercel Firewall / Cloudflare) para `/api/ai/*`. |
| **DT-03** | **P1 (Seguridad)** | Flujo OAuth *Implicit Grant* (`response_type=token`) en `app/api/auth/google-drive/start/route.ts` y SSRF sintáctico (sin protección contra *DNS rebinding*) en `network-security.ts`. | Menor higiene OAuth frente a RFC 9700 y vector teórico de *DNS rebinding* en `customBaseUrl`. | Migrar Google Drive a **Authorization Code + PKCE** en cliente y complementar con *egress proxy* o validación DNS post-resolución. |
| **DT-04** | **P1 (Mantenibilidad)** | 5 componentes monolíticos pendientes de modularización: `privacy-sandbox-animation.tsx` (1,293 líneas), `create-video-panel.tsx` (1,187), `api-vault-panel.tsx` (944), `device-frames.tsx` (911) y `app/[lang]/brand/page.tsx` (693). | Alta carga cognitiva, PRs extensos y mayor riesgo de regresiones en UI compleja. | Aplicar el mismo patrón de división modular exitoso de `hero-section`, `favicon-generator` y `aspect-ratio-fitter` (subcomponentes por responsabilidad + hooks). |
| **DT-05** | **P1 (Rendimiento)** | Creación de contexto WebGL nuevo por render en `components/aspect-ratio-fitter/webgl-quad.ts` sin `WEBGL_lose_context`; clonado completo de `ImageData` por evento en `applyBrush` (`lib/canvas-utils.ts`). | Advertencias de pérdida de contexto WebGL tras arrastres prolongados y presión de GC en fotos 4K. | Reutilizar un contexto WebGL *offscreen* (o llamar `loseContext()`) y aplicar *double-buffering* en `applyBrush` clonando solo en `pointerup`. |
| **DT-06** | **P1 (Calidad/CI)** | Sin reporte de cobertura en Vitest (`@vitest/coverage-v8`), sin tests de integración para `public/workers/encoder.js` ni para el stream SSE de `/api/ai/stream`, y sin archivo explícito de despliegue (`vercel.json` / `deploy.yml`). | Visibilidad parcial de cobertura y despliegues dependientes de configuración manual en panel externo. | Añadir `@vitest/coverage-v8`, pruebas con *mocks* de `fetch` para `/api/ai/stream` y documentar/versionar IaC del entorno de despliegue. |
| **DT-07** | **P2 (Calidad de Imagen)** | `exif-stripper/stripper.ts` re-codifica JPEG mediante Canvas 2D (compresión con pérdida adicional y conversión a sRGB) en lugar de purga binaria sin pérdida. | Ligera degradación de calidad y pérdida de perfiles ICC Display P3 en fotos profesionales. | Implementar un modo *lossless* para JPEG que elimine únicamente los segmentos binarios `0xFFE1`–`0xFFED` en `ArrayBuffer`. |
| **DT-08** | **P2 (Catálogo)** | `mockup-generator` y `batch-watermarker` están completamente implementadas (`IMPLEMENTED_SLUGS`), pero listadas bajo `UPCOMING_TOOLS` con `comingSoon: true`. | Confusión potencial entre catálogo público y rutas ya accesibles directamente por URL. | Promoverlas a `STUDIO_TOOLS` tras completar su QA visual y pruebas E2E dedicadas, o documentar su estado *beta*. |

---

### 17.2 Refactorizaciones Recientes y Errores Ya Corregidos (Línea Base Actual)

El código actual ya incorpora una ola reciente de saneamiento arquitectónico verificada con `pnpm typecheck` (0 errores), `pnpm test:unit` (8/8 suites, 32/32 tests) y `pnpm build`:
- **Modularización de monolitos:** División de `hero-section.tsx` (1,641 → 662 + 9 módulos en `hero/`), `favicon-generator/editor-section.tsx` (1,538 → 328 + 5), `aspect-ratio-fitter/editor-section.tsx` (1,395 → 172 + 4), `gradient-extractor/editor-section.tsx` (1,166 → 408 + 3), `exif-stripper/editor-section.tsx` (904 → 282 + 2) y `ai-streamer-app.tsx` (1,099 → 483 + `hooks/*` + `shell/*`).
- **Deduplicación estructural:** Creación de `<ToolUploadShell />` (reemplazando 8 `upload-section.tsx` repetidos), `lib/ai-studio/client-stream.ts` (parser SSE único), `lib/catalog/*`, `lib/ai-studio/catalog/*` y `lib/ai-studio/server/*`.
- **3 bugs reales corregidos:** (1) Listener `paste` en `StudioDropzone` estabilizado con `dispatchRef` + `[]` evitando re-suscripciones; (2) polling autenticado de Black Forest Labs enviando cabecera `x-key` en `video-adapters.ts`/`image-adapters.ts`; (3) eliminación de `parseUpstreamError` duplicado y unificación de `pcmToWavBase64`.

---

### 17.3 Roadmap de Producto (`lib/catalog/upcoming-tools.ts`)

1. **Corto plazo (Q2–Q3):** Promoción oficial de `mockup-generator` y `batch-watermarker` desde *beta* a `STUDIO_TOOLS` + cierre de ítems **P0** (CSP + *rate limiting* en borde).
2. **Mediano plazo:** Implementación de las **7 herramientas planificadas** en `UPCOMING_TOOLS` (p. ej., escalador IA local, conversor SVG/vectorial y utilidades adicionales del laboratorio creativo), siguiendo el patrón obligatorio de Web Worker + `<ToolUploadShell />` + paridad `es`/`en`.
3. **Largo plazo:** Modo *lossless* binario en `exif-stripper`, migración OAuth PKCE para Google Drive y suite de pruebas de regresión visual.

---

### 17.4 Lectura por Niveles

- 🟢 **Junior:** La "deuda técnica" son las mejoras pendientes que el equipo ya identificó para que el código sea más seguro, rápido y fácil de leer; la tabla P0/P1/P2 muestra por dónde empezar.
- 🟡 **Mid:** Antes de proponer una refactorización, consulta los ítems **DT-04** y **DT-05** — son tareas bien acotadas e ideales para PRs de alto impacto.
- 🔴 **Senior:** El balance entre riesgos P0 (CSP + *rate limiting* en borde) y deuda P1 (5 monolitos + WebGL pooling + cobertura CI) define una secuencia ejecutable en 2–3 sprints sin frenar el desarrollo de nuevas herramientas.


---

## 18. Onboarding: Plan de los Primeros 30 Días

Este plan estructura la incorporación progresiva de cualquier integrante nuevo al repositorio **ClearCut Studio**, diferenciado por experiencia y con entregables verificables cada semana.

---

### 18.1 Ruta 🟢 JUNIOR (De cero a tus primeros PRs productivos)

| Semana | Objetivo Principal | Lecturas / Archivos Clave | Entregable Verificable |
|---|---|---|---|
| **Semana 1 — Entorno y Mapa** | Levantar el proyecto en local y entender cómo se enrutan idiomas y herramientas. | Capítulos 1–6; `package.json`, `proxy.ts`, `lib/tools-catalog.ts`, `dictionaries/{es,en}.json`. | Ejecutar `pnpm install`, `pnpm dev`, `pnpm typecheck` y `pnpm test:unit` (32/32 en verde) en tu máquina. |
| **Semana 2 — Primitivas UI y Pruebas** | Comprender los componentes reutilizables del estudio y escribir tu primer test unitario. | `components/studio/studio-dropzone.tsx`, `tool-upload-shell.tsx`, `darkroom-code-panel.tsx`, `tests/unit/tools-catalog.test.ts`. | Abrir tu **primer PR pequeño**: corrección de texto bilingüe `es`/`en`, mejora de accesibilidad o prueba unitaria nueva en `tests/unit/`. |
| **Semana 3 — Una Herramienta de Punta a Punta** | Estudiar en profundidad una herramienta local completa (UI + lógica pura). | `components/exif-stripper/*` o `components/gradient-extractor/*` (archivos cortos y bien modularizados). | Resolver un *issue* de bug menor o mejora visual (modo claro/oscuro + móvil) pasando `pnpm test:all`. |
| **Semana 4 — Autonomía en Flujo Completo** | Entender Web Workers y contribuir con una mejora funcional guiada. | `public/workers/encoder.js`, `components/image-optimizer/optimizer-workspace.tsx`, `CONTRIBUTING.md`. | Completar un PR con lógica + UI + traducciones `es`/`en` + test unitario revisado y aprobado en CI. |

---

### 18.2 Ruta 🟡 MID (Flujos completos, modularización y seguridad)

| Semana | Objetivo Principal | Lecturas / Archivos Clave | Entregable Verificable |
|---|---|---|---|
| **Semana 1 — Arquitectura y Seguridad** | Dominar el enrutamiento Next.js 16, cabeceras COOP/COEP, blog CWE-22 y CI/CD. | `next.config.mjs`, `lib/blog.ts`, `app/sw.ts`, `.github/workflows/ci.yml`, Capítulos 4, 7 y 11. | Ejecutar `pnpm test:all` y documentar 1–2 oportunidades de mejora encontradas durante tu recorrido. |
| **Semana 2 — Motores Locales (WASM / WebGL / Canvas)** | Entender el pipeline de píxeles, transferencia *zero-copy* y renderizado 3D. | `public/workers/encoder.js`, `lib/canvas-utils.ts`, `components/aspect-ratio-fitter/{fitter,webgl-quad}.ts`, `components/favicon-generator/generator.ts`. | Cerrar un ítem de rendimiento o modularización (p. ej., **DT-04** o **DT-05**: pooling WebGL o división de `device-frames.tsx`). |
| **Semana 3 — BYOK AI Studio y Streaming SSE** | Dominar la bóveda AES-256-GCM, el parser SSE y los adaptadores de proveedores. | `lib/ai-studio/vault-crypto.ts`, `client-stream.ts`, `app/api/ai/*`, `lib/ai-studio/server/*`. | Añadir un modelo nuevo al catálogo (`lib/ai-studio/catalog/*`) o escribir pruebas unitarias con *mocks* de `fetch` para `/api/ai/stream`. |
| **Semana 4 — Feature Completo E2E** | Liderar la implementación de una funcionalidad mediana o promoción de herramienta *beta*. | `lib/catalog/upcoming-tools.ts`, `tests/e2e/studio-tools.spec.ts`. | Entregar PR completo (código + unit + E2E Playwright + paridad `es`/`en`) listo para producción. |

---

### 18.3 Ruta 🔴 SENIOR (Trade-offs, endurecimiento de seguridad y evolución)

| Semana | Objetivo Principal | Foco Técnico | Entregable Verificable |
|---|---|---|---|
| **Semana 1 — Auditoría de Arquitectura y Riesgos** | Validar ADRs, superficie de ataque y cuellos de botella reales. | Capítulos 4, 11, 16 y 17; `next.config.mjs`, `vault-crypto.ts`, `network-security.ts`, `app/api/ai/*`. | Plan priorizado de cierre de **P0** (**DT-01** CSP + **DT-02** *rate limiting* en borde) validado con el equipo. |
| **Semana 2 — Endurecimiento de Producción** | Implementar CSP compatible con `'wasm-unsafe-eval'`, eliminar `dangerouslySetInnerHTML` y reforzar CI. | `next.config.mjs`, `components/blog/accessibility-tools.tsx`, `.github/workflows/ci.yml`. | PR en producción con CSP verificada en `tests/e2e/routes-seo-security.spec.ts` sin romper ONNX/WASM ni Serwist. |
| **Semana 3 — Escalabilidad de Cliente y Protocolos** | Resolver deuda técnica crítica de rendimiento y OAuth moderno. | `webgl-quad.ts`, `lib/canvas-utils.ts`, `app/api/auth/google-drive/start/route.ts`, `lib/ai-studio/google-drive.ts`. | RFC / implementación de migración a **OAuth Authorization Code + PKCE** y optimización de memoria en `applyBrush` / `webgl-quad.ts`. |
| **Semana 4 — Gobierno Técnico y Mentoría** | Establecer estándares de cobertura, observabilidad y mentoría para nuevas herramientas del Roadmap. | `vitest`, Playwright, `CONTRIBUTING.md`, `UPCOMING_TOOLS`. | Habilitar reporte de cobertura en CI (`@vitest/coverage-v8`), definir plantilla oficial para las 7 herramientas futuras y realizar sesiones de *code review* con Junior/Mid. |


---

## 19. FAQ, Glosario Completo y Anexos

---

### 19.1 Preguntas Frecuentes (FAQ)

1. **¿ClearCut Studio sube mis fotos a algún servidor cuando uso las herramientas de edición?**
   No. Las herramientas locales (`background-remover`, `image-optimizer`, `favicon-generator`, `aspect-ratio-fitter`, `gradient-extractor`, `exif-stripper`, `batch-watermarker`, `mockup-generator`) ejecutan todo el procesamiento en la memoria RAM del navegador mediante WebAssembly, ONNX Runtime Web, Canvas 2D y WebGL. Puedes verificarlo abriendo la pestaña *Network* de DevTools o usando la app en modo avión tras cargar el Service Worker.
2. **¿Por qué existe `app/api/ai/*` si la app es local-first?**
   Únicamente para **Prompt Studio (BYOK)**, que es 100% opcional (*opt-in*). Los proveedores externos (OpenAI, Google, xAI, BFL, fal.ai, Stability, ElevenLabs) bloquean llamadas directas desde el navegador por CORS o requieren polling seguro; las rutas `app/api/ai/*` actúan como pasarelas *stateless* que reenvían la cabecera `x-api-key` del usuario sin guardarla en disco ni en logs.
3. **¿Qué pasa si olvido mi Contraseña Maestra (*Master Password*) de la bóveda BYOK?**
   Por diseño *zero-knowledge*, nadie puede recuperarla ni restablecerla. Debes usar el botón **Purgar bóveda** (`purgeEncryptedVault()`), que elimina los sobres cifrados de `localStorage` y destruye la base `clearcut_ai_keystore_v1` en IndexedDB, y luego configurar una nueva contraseña e introducir nuevamente tus API keys.
4. **¿Por qué `pnpm dev` y `pnpm build` usan `--webpack` en lugar de Turbopack?**
   Porque el plugin PWA `@serwist/next@9.5.13` (`next.config.mjs:52`) requiere el compilador Webpack de Next.js 16 para generar e inyectar el precaché en `public/sw.js`.
5. **¿Por qué falla `pnpm test:e2e` si no he corrido `pnpm build`?**
   `playwright.config.ts:30` levanta el servidor de producción real mediante `pnpm exec next start -p 3099` (`reuseExistingServer: false`), que requiere que exista el directorio compilado `.next/`.
6. **¿Por qué existen 9 herramientas implementadas pero la home muestra 7 activas?**
   `mockup-generator` y `batch-watermarker` están implementadas y accesibles vía ruta directa (`IMPLEMENTED_SLUGS`), pero permanecen en `UPCOMING_TOOLS` con `comingSoon: true` (`lib/catalog/upcoming-tools.ts`) a la espera de promoción oficial (ver DT-08 en Cap. 17).
7. **¿Puedo usar ClearCut Studio comercialmente o revenderlo?**
   Revisa `LICENSE.md`: el proyecto se distribuye bajo la licencia **PolyForm Noncommercial License 1.0.0**, que permite uso personal, educativo y no comercial; cualquier uso comercial requiere autorización expresa del titular.

---

### 19.2 Glosario Completo de Términos Técnicos (A–Z)

| Término | Definición |
|---|---|
| **ADR (*Architecture Decision Record*)** | Documento breve que registra una decisión arquitectónica relevante, su contexto, alternativas evaluadas y consecuencias. |
| **AES-256-GCM** | Estándar de cifrado simétrico autenticado de 256 bits en modo *Galois/Counter Mode*; garantiza confidencialidad e integridad (detecta alteraciones). Usado en `vault-crypto.ts`. |
| **App Router** | Sistema de enrutamiento de Next.js basado en la carpeta `app/`, con soporte nativo para Server Components, layouts anidados y Route Handlers. |
| **Barrel File** | Archivo índice (p. ej., `lib/tools-catalog.ts`, `lib/ai-studio/providers.ts`) que re-exporta símbolos de varios submódulos para ofrecer una API de importación limpia. |
| **BYOK (*Bring Your Own Key*)** | Modelo en el que el usuario aporta sus propias claves API de proveedores externos en lugar de pagar una suscripción intermediaria. |
| **COEP / COOP** | Cabeceras HTTP (`Cross-Origin-Embedder-Policy: require-corp` y `Cross-Origin-Opener-Policy: same-origin`) que activan el aislamiento de proceso necesario para `SharedArrayBuffer`. |
| **CSP (*Content-Security-Policy*)** | Cabecera HTTP que restringe los orígenes permitidos de scripts, estilos, imágenes y WASM para mitigar XSS. |
| **CWE-22 (*Path Traversal*)** | Vulnerabilidad que permite leer archivos fuera del directorio previsto usando secuencias como `../`. Mitigada en `lib/blog.ts`. |
| **DataView** | Interfaz binaria de JavaScript para leer/escribir enteros de tamaño y *endianness* exactos sobre un `ArrayBuffer` (usada en `encodePngsToIco`). |
| **Debounce** | Técnica que retrasa la ejecución de una función hasta que transcurre un intervalo sin nuevos eventos (p. ej., 220 ms en `optimizer-workspace.tsx`, 250 ms en `BlogFilters`). |
| **Endpoint** | Ruta HTTP expuesta por el servidor que atiende peticiones concretas (p. ej., `POST /api/ai/stream`). |
| **EXIF / IPTC / XMP** | Estándares de metadatos incrustados en fotografías (coordenadas GPS, modelo de cámara, fecha, autor, software). |
| **HSTS** | `Strict-Transport-Security`: cabecera que obliga al navegador a conectarse exclusivamente por HTTPS. |
| **IndexedDB** | Base de datos transaccional embebida en el navegador; ClearCut la usa para almacenar la `CryptoKey` no exportable (`extractable: false`). |
| **IV (*Initialization Vector*)** | Valor aleatorio único de 12 bytes utilizado por AES-GCM en cada operación de cifrado para evitar patrones repetitivos. |
| **MMCQ** | *Modified Median Cut Quantization*: algoritmo usado por `colorthief` para cuantizar y extraer la paleta dominante de una imagen. |
| **MVP Matrix** | Matriz 4×4 *Model-View-Projection* utilizada en WebGL (`webgl-quad.ts`) para proyectar vértices 3D en pantalla 2D. |
| **ONNX Runtime Web** | Motor de inferencia de redes neuronales que ejecuta modelos `.onnx` dentro del navegador sobre WebAssembly/WebGL. |
| **PBKDF2-SHA256** | Función de derivación de claves basada en contraseña con `310,000` iteraciones para ralentizar ataques de fuerza bruta. |
| **PKCE** | *Proof Key for Code Exchange*: extensión segura de OAuth 2.0 recomendada para aplicaciones cliente sin secreto en servidor. |
| **PWA (*Progressive Web App*)** | Aplicación web instalable y capaz de funcionar sin conexión mediante `manifest` y Service Worker (`app/sw.ts` + Serwist). |
| **Race Condition** | Condición de carrera en la que dos operaciones asíncronas terminan en orden imprevisto y corrompen el estado (prevenida con `cancelledRef` y mapa `pending`). |
| **Route Handler** | Archivo `route.ts` en Next.js App Router que maneja peticiones HTTP (`GET`, `POST`, etc.) en servidor. |
| **SharedArrayBuffer** | Memoria compartida entre hilos JS/Workers habilitada bajo aislamiento cross-origin (`COOP`/`COEP`) para acelerar WASM multihilo. |
| **SSE (*Server-Sent Events*)** | Protocolo unidireccional sobre HTTP (`text/event-stream`) que permite al servidor emitir eventos progresivos al navegador (`POST /api/ai/stream`). |
| **SSRF (CWE-918)** | *Server-Side Request Forgery*: ataque donde se induce al servidor a consultar direcciones internas o de metadatos cloud (`169.254.169.254`). Mitigado por `assertSafeExternalUrl()`. |
| **Stateless** | Servicio de servidor que no conserva estado ni sesiones de usuario entre peticiones. |
| **Step-Up Auth** | Re-autenticación adicional exigida antes de ejecutar una acción sensible (ver/copiar/reemplazar/borrar una API key de la bóveda). |
| **Transferable Object** | Objeto binario (`ArrayBuffer`) cuya propiedad se transfiere al instante ($O(1)$, *zero-copy*) entre el hilo principal y un Web Worker. |
| **WASM (*WebAssembly*)** | Formato binario de bajo nivel que permite ejecutar código C/C++/Rust (`libavif`, `libwebp`, `MozJPEG`, ONNX) a velocidad casi nativa en el navegador. |
| **WCAG 2.1** | Estándar de accesibilidad web del W3C que define ratios mínimos de contraste visual (AA ≥4.5:1, AAA ≥7:1). |
| **Web Worker** | Hilo secundario del navegador aislado del DOM que ejecuta cómputo intensivo sin congelar la interfaz (`public/workers/encoder.js`). |
| **Zero-Knowledge** | Diseño criptográfico donde el servidor nunca conoce ni puede descifrar las contraseñas o secretos del usuario. |

---

### 19.3 Anexos

#### Anexo A — Hoja Rápida de Comandos Útiles

```bash
# 1. Instalación limpia y desarrollo local (Webpack + Next.js 16)
pnpm install --frozen-lockfile
pnpm dev

# 2. Validación rápida durante desarrollo
pnpm typecheck
pnpm test:unit
pnpm security:audit

# 3. Compilación de producción y pruebas E2E completas
pnpm build
pnpm test:e2e

# 4. Compuerta completa equivalente a CI
pnpm test:all

# 5. Instalación única de Chromium para Playwright (CI o máquina nueva)
pnpm exec playwright install --with-deps chromium
```

#### Anexo B — Referencias Documentales del Repositorio

- `README.md` — Presentación pública, arquitectura local-first y roadmap.
- `AGENTS.md` — Reglas obligatorias de Next.js 16 (`node_modules/next/dist/docs/`).
- `CONTRIBUTING.md` — Principios de ingeniería, Conventional Commits y flujo de PR.
- `SECURITY.md` — Política de divulgación responsable, SLA y alcance de seguridad.
- `CODE_OF_CONDUCT.md` — Código de conducta de la comunidad.
- `LICENSE.md` — Licencia PolyForm Noncommercial License 1.0.0.
- `.github/workflows/ci.yml` — Definición exacta del *pipeline* CI.

#### Anexo C — Checklist de Verificación Operativa Pre-Despliegue

- [ ] `pnpm typecheck` retorna código de salida `0`.
- [ ] `pnpm test:unit` aprueba 8/8 suites (32/32 tests).
- [ ] `pnpm security:audit` sin vulnerabilidades `high` o `critical`.
- [ ] `pnpm build` compila limpio con `--webpack` y genera `public/sw.js`.
- [ ] `pnpm test:e2e` aprueba las 3 suites Playwright sobre `next start -p 3099`.
- [ ] Paridad verificada entre `dictionaries/es.json` y `dictionaries/en.json`.
- [ ] Cabeceras `COOP: same-origin`, `COEP: require-corp`, `HSTS` y `X-Frame-Options: DENY` presentes en la respuesta HTTP.
- [ ] Ninguna variable secreta en `.env.local` ni API key incluida en el *commit*.
