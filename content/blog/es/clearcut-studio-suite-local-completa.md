---
title: "ClearCut Studio evoluciona: de editor de imágenes a una suite local completa en tu navegador"
author: "Fabian H."
authorRole: "Founder & Lead Developer"
date: "2026-12-07"
category: "Novedades"
summary: "Por qué decidimos mantener ClearCut Studio bajo un solo dominio (ccut.app) y expandirlo a 6 disciplinas y 50 nuevos módulos en Studio Lab — abarcando imágenes, documentos, medios, diseño e ingeniería con 0 bytes subidos."
image: "/blog/full-suite-evolution.webp"
---

# ClearCut Studio evoluciona: un solo estudio local para imágenes, documentos, medios y diseño

Cuando lanzamos **ClearCut Studio**, nuestro punto de partida era muy concreto: demostrar que tareas cotidianas como eliminar el fondo de una fotografía o comprimir un archivo a AVIF/WebP podían ejecutarse **directamente en el navegador**, sin subir archivos a servidores ajenos, sin marcas de agua y sin suscripciones.

Con el tiempo descubrimos algo mucho más grande. La fricción que las personas sufren al editar una imagen es exactamente la misma que enfrentan cuando necesitan **unir un PDF sensible, escanear apuntes de clase, recortar un video corto, vectorizar un logotipo o limpiar metadatos GPS antes de publicar una foto**: páginas saturadas de anuncios, límites diarios artificiales y, sobre todo, la obligación de subir archivos privados a servidores de terceros.

Hoy anunciamos oficialmente la evolución de **ClearCut Studio** hacia una **suite web local-first completa**, diseñada no solo para desarrolladores y diseñadores, sino para **estudiantes, fotógrafos, emprendedores y cualquier persona en su uso diario**.

---

## Por qué mantenemos el nombre ClearCut Studio y un solo dominio (`ccut.app`)

Al planear esta expansión nos hicimos dos preguntas fundamentales de producto y arquitectura: *¿deberíamos cambiar el nombre?* y *¿deberíamos separar cada categoría en subdominios?*

La respuesta en ambos casos fue clara y estratégica:

1. **El verdadero significado de *ClearCut Studio*:**
   - **Clear** representa privacidad transparente y auditable (`0 bytes` enviados en todas las herramientas locales).
   - **Cut** representa precisión directa al grano, sin bloat ni muros de registro.
   - **Studio** es la marca paraguas que nos da espacio para crecer más allá de la imagen hacia documentos, medios, diseño e ingeniería.

2. **Todo bajo un mismo origen (`ccut.app`) y una sola PWA:**
   En lugar de fragmentar la experiencia en cinco subdominios desconectados, toda la suite vive en `ccut.app`. Esto permite que tu navegador comparta la **caché offline de modelos WebAssembly**, mantenga tu **bóveda cifrada AES-256-GCM** en un solo lugar, se instale como una **única PWA** en escritorio o celular y permita encadenar flujos locales en memoria sin perder calidad.

---

## Qué está activo hoy y qué se encuentra en fase de prueba (QA)

### 7 herramientas activas en producción
Hoy puedes utilizar sin cuenta y sin límites:

1. **Eliminador de Fondos con IA (`ONNX + WASM`):** recorte automático de cabello, retratos y productos con pincel manual de retoque.
2. **Optimizador y Conversor WASM:** codificadores nativos `libavif`, `libwebp` y `MozJPEG` en Web Workers con lupa y comparativa en tiempo real.
3. **Limpiador Forense de EXIF:** inspecciona y elimina coordenadas GPS, modelo de cámara y fechas re-codificando píxeles puros en Canvas.
4. **Encuadre 3D y Relaciones de Aspecto:** adapta fotos a `1:1`, `4:5`, `9:16` y `16:9` sin recortar usando Smart Blur y fondos Mesh.
5. **Extractor de Degradados y Paletas CSS:** cuentagotas en vivo, contraste WCAG y exportación directa a CSS y Tailwind v4.
6. **Generador de Favicons y PWA:** paquete `.zip` de 12 archivos con `favicon.ico`, iconos iOS/Android y manifiesto listo para producción.
7. **Prompt Studio (BYOK Multimodal):** espacio opt-in para streaming de imágenes por lotes (`2–8×`), video y audio con tus propias API keys cifradas localmente (`AES-256-GCM`) y sincronización opcional con Google Drive.

### 2 módulos en fase final de pruebas (Studio Lab QA)
Actualmente en validación interna antes de su activación pública:
* **Framed — Generador de Mockups:** convierte capturas en presentaciones con marcos de macOS, navegador, iPhone, iPad y perspectiva 3D.
* **Batch Watermarker:** aplica firmas tipográficas o logotipos PNG por lotes sobre decenas de fotografías con descarga en `.zip`.

---

## Hoja de ruta: 50 módulos organizados en 6 disciplinas

Para que cualquier persona encuentre rápidamente lo que necesita sin sentirse abrumada, organizamos **Studio Lab** en **seis disciplinas claras** (todas ejecutadas localmente en el navegador):

* **01 // Uso Diario & Privacidad:** Suite PDF privada (unir, dividir, comprimir, firmar), Foto de Pasaporte/Visa con hoja lista para imprimir, Censor de Privacidad (rostros, placas y datos), Stickers y Avatares, Collage, Anotador rápido de capturas (`Ctrl+V`), Conversor universal en lote, Conversor HEIC, Fondos de pantalla y Escáner seguro de QR.
* **02 // Academia & Documentos:** Escáner de documentos y pizarrones con corrección de 4 puntos, Extractor de texto (OCR local), Compresor por peso exacto (`< 500 KB`, `< 2 MB`), Audio de clases y transcripción local, Grabador de pantalla y webcam sin límites, Apuntes/Markdown a láminas HD y Pósters/Hojas de impresión.
* **03 // Comercio & Redes:** Estudio de foto de producto (fondo blanco puro y sombras suaves), Recortador de carruseles sin costuras, Generador de QR de marca permanentes, Miniaturas y portadas con zonas seguras, Etiquetador de precios en lote y Tarjetas digitales vCard.
* **04 // Cuarto Oscuro & Medios:** Borrador mágico, Recortar y escalar, RAW Converter (`CR2`, `NEF`, `ARW`, `DNG`), Laboratorio de color y LUTs `.cube`, Selector de enfoque con lupa sincronizada, Marcos editoriales/Polaroid con EXIF automático, Estudio de video corto y GIF, Extractor de fotogramas HD, Renombrador masivo EXIF y Editor rápido de audio.
* **05 // Taller de Diseño:** Generador de paletas OKLCH, Vectorizador de imágenes (`Raster → SVG`), Simulador de accesibilidad y daltonismo, Patrones/Texturas/Dithering, Sombras y Glassmorphism, Inspector y optimizador de fuentes (`WOFF2`) y Moodboards de marca.
* **06 // Ingeniería & Web:** Responsive Images (`srcset`), Optimizador SVG, Generador de Open Graph Cards, Embellecedor de código y terminal, Diferenciador visual píxel a píxel (`Visual Diff`), Sprite Sheet & Atlas Packer, Base64 e inspector SVG, y Generador de placeholders y avatares.

---

## Ingeniería verificable: pruebas de seguridad antes de cada despliegue

Construir una suite más ambiciosa exige un estándar de ingeniería aún más estricto. Junto con esta evolución, reforzamos nuestro pipeline de calidad y seguridad:

* **Auditoría estática de código y dependencias** en cada cambio (cero secretos expuestos, cero sinks peligrosos y auditoría de vulnerabilidades).
* **Protección SSRF y validación de APIs** en las rutas opt-in de Prompt Studio.
* **Cabeceras endurecidas (`COOP`, `COEP`, `HSTS`, `X-Frame-Options: DENY`)** verificadas automáticamente en pruebas End-to-End con Playwright.
* **Despliegue condicionado a CI:** ninguna versión llega a producción en Vercel si falla una sola prueba unitaria, de seguridad, de rendimiento o E2E.

---

## Lo que sigue

Cada módulo de Studio Lab se irá liberando de forma progresiva conforme supere nuestras pruebas de rendimiento en WebAssembly y auditoría de cero subidas (`0 B`).

Te invitamos a explorar la nueva etapa del estudio hoy mismo en **[ccut.app](https://ccut.app/es)** y a contarnos en **GitHub Discussions** cuál de las 50 herramientas te gustaría ver activa primero.
