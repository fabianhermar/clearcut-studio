# ClearCut Studio: 53 herramientas nuevas propuestas

Fecha: 28 de diciembre de 2026. Solo investigación; no se implementó código.

## 1. Resumen

- El catálogo tiene hoy **57 herramientas**: 7 marcadas como activas y 50 como "próximamente". De esas 50, `mockup-generator` y `batch-watermarker` ya tienen componentes y están en `IMPLEMENTED_SLUGS`, así que **construidas hay 9 y pendientes 48**.
- Se proponen **53 herramientas sin duplicados**, para llegar a 110. Si quieres cortar en 100, deja fuera las P3.
- La demanda más clara está en cinco huecos que hoy el catálogo no cubre: **calculadoras y conversores, herramientas de texto, PDF editable, documentos de negocio (facturas, CV) y utilidades de sesión larga** (temporizador, mecanografía, pizarra, notas).
- 52 de las 53 funcionan en el navegador sin coste de cómputo en servidor (dos con un modelo descargable y una consultando además una API gratuita). Solo el redactor con IA necesita servidor.

## 2. Qué ya existe (no se vuelve a proponer)

| Categoría | Ya en catálogo |
|---|---|
| Activas sin categoría | Quitar fondo, optimizar y convertir imágenes, Latent (IA imagen/video/audio), limpiar EXIF, relación de aspecto, degradados desde foto, favicons |
| Uso diario y privacidad | Foto de pasaporte, censor, suite PDF (unir, dividir, reducir, imágenes a PDF, firma), stickers, collage, anotador, conversor en lote, HEIC, fondos de pantalla, lector QR |
| Academia y documentos | Escáner, OCR, compresor por peso, audio de clases con transcripción, grabador de pantalla, apuntes a láminas, pósters |
| Comercio y redes | Foto de producto, carruseles, QR de marca, miniaturas, etiquetas de precio, vCard |
| Cuarto oscuro y medios | Borrador mágico, recortar y escalar, RAW, LUTs, lupa de enfoque, marcos EXIF, video corto y GIF, fotogramas, renombrado por EXIF, editor de audio, marca de agua |
| Taller de diseño | Mockups, paletas, vectorizador, simulador de accesibilidad, patrones, sombras, fuentes, moodboard |
| Ingeniería y web | Imágenes responsive, SVG, Open Graph, capturas de código, diff visual, sprites, Base64, placeholders |

## 3. Demanda observada

Visitas mensuales estimadas por Semrush, noviembre de 2026. Son estimaciones, no analítica real. El volumen de búsqueda es mensual y en EE. UU., salvo que se indique otra cosa.

| Sitio | Visitas/mes | Señal útil |
|---|---|---|
| [ilovepdf.com](https://www.semrush.com/website/ilovepdf.com/overview/) | 284 M | "jpg to pdf" 7,48 M (base de India) |
| [calculator.net](https://www.semrush.com/website/calculator.net/overview/) | 74 M | "age calculator" 1,22 M |
| [remove.bg](https://www.semrush.com/website/remove.bg/overview/) | 69 M | Ya lo tienes |
| [timeanddate.com](https://www.semrush.com/website/timeanddate.com/overview/) | 63,5 M | "timer" 4,09 M |
| [quillbot.com](https://www.semrush.com/website/quillbot.com/overview/) | 49 M | Traducción y revisión de texto |
| [freeconvert.com](https://www.semrush.com/website/freeconvert.com/overview/) | 48 M | "video converter" 1 M, "mp3 converter" 1 M |
| [iloveimg.com](https://www.semrush.com/website/iloveimg.com/overview/) | 37 M | "resize image" 1,22 M (India) |
| [wheelofnames.com](https://www.semrush.com/website/wheelofnames.com/overview/) | 31 M | "wheel of names" 1 M |
| [pdf24.org](https://www.semrush.com/website/pdf24.org/overview/) | 22 M | PDF, fuerte en Alemania |
| [photopea.com](https://www.semrush.com/website/photopea.com/overview/) | 22 M | Editor de fotos en el navegador |
| [monkeytype.com](https://www.semrush.com/website/monkeytype.com/overview/) | 20 M | Uso de sesión larga |
| [ezgif.com](https://www.semrush.com/website/ezgif.com/overview/) | 16 M | "gif maker" 1,5 M |
| [wordcounter.net](https://www.semrush.com/website/wordcounter.net/overview/) | 13 M | "word counter" 1 M |
| [scribbr.com](https://www.semrush.com/website/scribbr.com/overview/) | 10 M | "citation generator" 3,35 M |
| [unitconverters.net](https://www.semrush.com/website/unitconverters.net/overview/) | 8,2 M | "cm to inches" 1,5 M |
| [mp3cut.net](https://www.semrush.com/website/mp3cut.net/overview/) | 5,7 M | Corte de audio |
| [qr-code-generator.com](https://www.semrush.com/website/qr-code-generator.com/overview/) | 5,7 M | Ya lo tienes planeado |
| [coolors.co](https://www.semrush.com/website/coolors.co/overview/) | 4,9 M | "color picker" 1 M |
| [pomofocus.io](https://www.semrush.com/website/pomofocus.io/overview/) | 4,3 M | "pomodoro timer" 74 K |
| [invoice-generator.com](https://www.semrush.com/website/invoice-generator.com/overview/) | 2,5 M | "free invoice generator" 22 K |
| [jsonformatter.org](https://www.semrush.com/website/jsonformatter.org/overview/) | 2,4 M | "json formatter" 74 K |
| [diffchecker.com](https://www.semrush.com/website/diffchecker.com/overview/) | 2,3 M | Comparar texto |
| [zety.com](https://www.semrush.com/website/zety.com/overview/) | 1,7 M | "resume builder" 2,24 M |
| [regex101.com](https://www.semrush.com/website/regex101.com/overview/) | 691 K | Nicho fiel |
| [it-tools.tech](https://www.semrush.com/website/it-tools.tech/overview/) | 177 K | Las utilidades dev juntas pesan menos en búsqueda |

Como referencia de oferta, la portada de [iLovePDF](https://www.ilovepdf.com/) incluye además editar, rellenar formularios, proteger, desbloquear, PDF a Office y traducir. [TinyWow](https://tinywow.com/) pone entre sus "más populares" herramientas de redacción con IA junto a las de PDF.

## 4. Propuesta por categoría

**Ejecución:** N = navegador, coste 0. M = navegador con modelo descargable, coste 0 de cómputo. IA = servidor con modelo, se cobra con créditos o clave propia. API = consulta a un servicio externo gratuito.
**Dificultad:** B baja, M media, A alta. **Prioridad:** P1, P2, P3.
**Demanda:** cita de la tabla anterior. "Criterio" significa que es juicio mío, sin cifra.

### 4.1 Uso diario y privacidad (10)

| # | Herramienta | Qué hace | Por qué se usa a menudo | Ejec. | Dif. | Pri. | Demanda |
|---|---|---|---|---|---|---|---|
| 1 | Conversor de unidades | Longitud, peso, temperatura, área, datos, cocina | Dudas diarias | N | B | P1 | unitconverters |
| 2 | Fechas, edad y plazos | Días entre fechas, edad, días hábiles, cuenta atrás | Trámites y entregas | N | B | P1 | calculator.net |
| 3 | Porcentajes, descuentos y cuentas | Descuento, propina, división entre personas | Compras y salidas | N | B | P1 | calculator.net |
| 4 | Temporizador, cronómetro y alarma | Varios a la vez, pantalla completa, sonido | Cocina, ejercicio, aula | N | B | P1 | timeanddate |
| 5 | Ruleta y sorteos | Ruleta de nombres, equipos al azar, dados | Aulas, rifas, directos | N | B | P1 | wheelofnames |
| 6 | Contraseñas y frases seguras | Genera y mide la fortaleza localmente | Cada cuenta nueva | N | B | P2 | Criterio |
| 7 | Notas y pendientes privados | Bloc con listas, guardado en el dispositivo | Se deja abierto todo el día | N | M | P2 | Criterio |
| 8 | Zonas horarias y reuniones | Cruza husos y propone horas | Trabajo remoto | N | M | P2 | timeanddate |
| 9 | Cifrar y comprimir archivos | ZIP con contraseña, abrir ZIP | Enviar documentos sensibles | N | M | P2 | Criterio; encaja con tu marca |
| 10 | Préstamos, ahorro y presupuesto | Cuotas, interés compuesto, gastos del mes | Decisiones recurrentes | N | M | P3 | calculator.net |

### 4.2 Academia y documentos (10)

| # | Herramienta | Qué hace | Por qué se usa a menudo | Ejec. | Dif. | Pri. | Demanda |
|---|---|---|---|---|---|---|---|
| 11 | Contador de palabras y texto | Palabras, caracteres, lectura; mayúsculas, limpiar, ordenar | Cada ensayo y publicación | N | B | P1 | wordcounter |
| 12 | Editor y rellenador de PDF | Escribir, resaltar, rellenar formularios | Formularios y tareas | N | A | P1 | iLovePDF |
| 13 | Generador de citas | APA, MLA, Chicago desde DOI, ISBN o a mano | Todo trabajo académico | N + API | M | P1 | scribbr |
| 14 | Creador de CV | Plantillas compatibles con ATS, exporta PDF | Búsqueda de empleo, se edita varias veces | N | M | P1 | zety |
| 15 | PDF a texto, Markdown o Word | Extrae texto y estructura básica | Reutilizar material | N | A | P2 | iLovePDF |
| 16 | Pomodoro | Ciclos de estudio con tareas y registro | Sesiones largas | N | B | P1 | pomofocus |
| 17 | Calculadora de notas y promedio | Promedio ponderado, GPA, nota necesaria para aprobar | Cada periodo | N | B | P2 | Criterio |
| 18 | Tarjetas de estudio | Repaso espaciado, importa CSV | Repaso diario; distinto de "apuntes a láminas" | N | M | P2 | Criterio |
| 19 | Prueba de mecanografía | Velocidad y precisión en español e inglés | Práctica repetida | N | M | P2 | monkeytype |
| 20 | Calculadora científica y graficadora | Funciones, gráficas, matrices | Matemáticas y física | N | M | P3 | calculator.net |

### 4.3 Comercio y redes (10)

| # | Herramienta | Qué hace | Por qué se usa a menudo | Ejec. | Dif. | Pri. | Demanda |
|---|---|---|---|---|---|---|---|
| 21 | Facturas, cotizaciones y recibos | PDF con logo, impuestos y clientes guardados. Sin timbrado fiscal | Cada venta | N | M | P1 | invoice-generator |
| 22 | Enlaces y botones de WhatsApp | Enlace wa.me con mensaje, QR y botón | Canal de venta habitual en Latinoamérica | N | B | P1 | Criterio |
| 23 | Precio, margen e IVA | Costo, ganancia, impuestos, comisiones de marketplace | Cada producto | N | B | P1 | Criterio |
| 24 | Formateador para redes | Fuentes Unicode, saltos de línea, límites y vista previa | Cada publicación | N | B | P2 | Criterio |
| 25 | Subtítulos automáticos para video | Transcribe, edita y quema subtítulos | Reels y TikTok | M | A | P1 | Criterio |
| 26 | Redactor de textos con IA | Descripciones de producto, captions, correos, tono | Uso diario; consume créditos | IA | M | P2 | quillbot, TinyWow |
| 27 | Generador de memes y texto sobre imagen | Plantillas y texto | Alto volumen en redes | N | B | P2 | ezgif |
| 28 | Catálogo y menú en PDF | Productos con foto y precio a catálogo | Negocios que actualizan precios | N | M | P2 | Criterio |
| 29 | Códigos de barras y hojas de etiquetas | EAN, Code128, plantillas imprimibles; distinto del QR | Inventario y envíos | N | M | P3 | Criterio |
| 30 | Firma de correo HTML | Plantillas para Gmail y Outlook | Se hace poco, pero trae búsquedas | N | B | P3 | Criterio |

### 4.4 Cuarto oscuro y medios (8)

| # | Herramienta | Qué hace | Por qué se usa a menudo | Ejec. | Dif. | Pri. | Demanda |
|---|---|---|---|---|---|---|---|
| 31 | Editor de foto rápido | Brillo, contraste, filtros, girar, texto | La tarea de foto más común; distinto de LUTs | N | M | P1 | photopea |
| 32 | Extraer audio de video | MP4 o MOV a MP3, WAV, M4A | Clases, música, notas | N | M | P1 | freeconvert |
| 33 | Creador y editor de GIF | GIF desde imágenes, recortar, texto, optimizar | Redes y soporte | N | M | P1 | ezgif |
| 34 | Unir videos y cambiar formato | Junta clips, gira, convierte a MP4 | Videos de móvil | N | A | P2 | freeconvert |
| 35 | Teleprompter | Guion desplazable, modo espejo, velocidad | Creadores y exposiciones | N | B | P2 | Criterio |
| 36 | Texto a voz | Lee texto y exporta audio. Las voces del sistema no permiten exportar; hace falta un modelo | Locuciones y accesibilidad | M | M | P2 | Criterio |
| 37 | Editor de subtítulos SRT/VTT | Sincronizar, traducir a mano, convertir | Complementa la #25 | N | M | P3 | Criterio |
| 38 | Buscador de fotos duplicadas y borrosas | Analiza una carpeta completa; la lupa actual solo compara 2 a 4 | Limpieza de galería | N | M | P3 | Criterio |

### 4.5 Taller de diseño (7)

| # | Herramienta | Qué hace | Por qué se usa a menudo | Ejec. | Dif. | Pri. | Demanda |
|---|---|---|---|---|---|---|---|
| 39 | Cuentagotas, conversor y contraste | HEX, RGB, HSL, OKLCH; contraste WCAG | A diario en diseño; reutiliza cálculo de la suite | N | B | P1 | coolors |
| 40 | Pizarra y bocetos | Lienzo infinito, formas y flechas | Sesiones largas | N | A | P2 | Criterio |
| 41 | Diagramas y mapas mentales | Flujos, organigramas, Mermaid | Estudio y trabajo | N | M | P2 | Criterio |
| 42 | Gráficas desde CSV | Barras, líneas, pastel; exporta PNG y SVG | Informes | N | M | P2 | Criterio |
| 43 | Generador CSS visual | Degradados desde cero, clip-path, radios, animaciones | Desarrollo de interfaces | N | B | P2 | Criterio |
| 44 | Escala tipográfica y parejas | Escalas fluidas y combinaciones | Inicio de cada proyecto | N | B | P3 | Criterio |
| 45 | Planificadores y calendarios imprimibles | Calendario, horario semanal, hábitos | Estacional y recurrente | N | M | P2 | timeanddate ("calendar 2026" 673 K) |

### 4.6 Ingeniería y web (8)

| # | Herramienta | Qué hace | Por qué se usa a menudo | Ejec. | Dif. | Pri. | Demanda |
|---|---|---|---|---|---|---|---|
| 46 | JSON y datos | Formatear, validar, convertir JSON, YAML, CSV | A diario | N | B | P1 | jsonformatter |
| 47 | Comparador de texto y código | Diff por línea y palabra | Revisiones y contratos | N | B | P1 | diffchecker |
| 48 | Probador de regex | Coincidencias en vivo y explicación básica | Depuración | N | M | P2 | regex101 |
| 49 | Codificadores, hashes y JWT | URL, texto Base64, SHA, UUID, decodificar JWT | A diario, sin subir tokens | N | B | P1 | it-tools |
| 50 | Editor de Markdown | Vista previa, exporta HTML y PDF | READMEs y documentos | N | B | P2 | Criterio |
| 51 | Visor y limpiador de CSV/Excel | Filtrar, deduplicar, unir, exportar | Trabajo de oficina | N | M | P2 | Criterio |
| 52 | Cron, timestamp y zonas | Explica cron, convierte epoch | Operaciones | N | B | P3 | Criterio |
| 53 | Formateador SQL, HTML, CSS y JS | Embellecer y minificar | Depuración | N | B | P3 | Criterio |

## 5. Coste

**Navegador (N y M).** El cómputo lo pone el usuario. El Worker solo entrega archivos.

**Modelos en navegador (M).** Cloudflare limita cada archivo estático a [25 MiB](https://developers.cloudflare.com/workers/platform/limits/), así que los modelos deben ir en R2 o en un CDN. `connect-src` tampoco incluye hoy Hugging Face. Un Whisper pequeño pesa del orden de 77 a 206 MB según la variante (cifra tomada de tutoriales; hay que medirla), con descarga única y peor rendimiento sin WebGPU.

**Servidor o IA.** Precios de [Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) al 23 de diciembre de 2026: 10 000 neuronas gratis al día y 0,011 USD por cada 1 000 adicionales en plan de pago.

| Uso | Coste aproximado |
|---|---|
| Transcripción (Whisper), alternativa de servidor para la #25 | 0,0005 USD por minuto; unos 240 min/día gratis |
| Texto con Llama 3.1 8B fp8-fast, #26 (supuesto: 500 tokens de entrada y 700 de salida) | unos 0,0003 USD por petición; unas 380/día gratis |

El plan gratuito de Workers da además 10 ms de CPU por petición y 100 000 peticiones al día. Con créditos de 1 centavo (500 por 5 USD), la #26 tiene margen de sobra incluso cobrando 1 crédito.

**APIs externas.** La #13 (Crossref u OpenLibrary) necesita añadir esos dominios a `connect-src`.

## 6. Antes de implementar

1. **La cámara y el micrófono están bloqueados.** `security-headers.mjs` y `public/_headers` envían `Permissions-Policy: camera=(), microphone=()`. Así no funcionarán la burbuja de cámara y el micrófono del grabador, la grabación de clases ni la lectura de QR por cámara, que ya están en el catálogo.
2. **Licencias.** `@imgly/background-removal`, que ya usas, es AGPL-3.0. Conviene revisar que sea compatible con tu modelo de cobro o tener su licencia comercial. Revisa lo mismo antes de añadir MuPDF (AGPL) o compilaciones de FFmpeg con componentes GPL.
3. **Video pesado.** ffmpeg.wasm tiene un [límite práctico de unos 2 GB](https://github.com/ffmpegwasm/ffmpeg.wasm/discussions/682) y consume mucha memoria en móviles. Para #32 a #34, prueba primero WebCodecs.
4. **Catálogo.** Las 7 activas no tienen categoría (`audience`). Con 110 herramientas harán falta buscador, favoritos, recientes y una página propia por herramienta para captar búsquedas. Hoy `app/[lang]` no tiene rutas por herramienta.

## 7. Orden recomendado

Hay 48 herramientas ya prometidas sin construir. Las nuevas conviene intercalarlas, no ponerlas en cola detrás.

| Ola | Objetivo | Nuevas | Del catálogo actual que conviene sumar |
|---|---|---|---|
| 0. Cimientos | Que escale | Rutas por herramienta, buscador, favoritos, decisión sobre cámara y micrófono | |
| 1. Victorias rápidas | Mucha demanda, poco esfuerzo | 1, 2, 3, 4, 5, 11, 16, 39, 46, 47, 49, 22, 23 | HEIC, QR de marca |
| 2. Documentos y negocio | Motivos para volver | 12, 13, 14, 21 | Suite PDF, OCR, escáner, compresor por peso |
| 3. Fotos y medios | Aprovechar lo que ya distingue a la marca | 31, 32, 33, 27 | Recortar y escalar, conversor en lote, video corto, editor de audio |
| 4. Sesión larga | Retención | 7, 18, 19, 35, 41, 45 | Anotador |
| 5. P2 restantes | Completar categorías | 6, 8, 9, 15, 17, 24, 28, 34, 36, 40, 42, 43, 48, 50, 51 | |
| 6. IA con créditos | Ingresos | 25, 26 | Transcripción de clases |
| 7. Cola | Si hay tiempo | 10, 20, 29, 30, 37, 38, 44, 52, 53 | |

Si la prioridad es ingresos antes que tráfico, adelanta la ola 6 después de la 2.

## 8. Límites de esta investigación

- Las cifras son estimaciones de Semrush por dominio, no por herramienta, y otras fuentes dan números distintos.
- Los volúmenes son sobre todo de EE. UU. e India. No encontré datos fiables de Latinoamérica; antes de fijar prioridades en español, valida con Google Keyword Planner.
- Las filas marcadas "Criterio" no tienen cifra que las respalde.
- Una calculadora o un contador compiten con sitios muy asentados y con respuestas directas del buscador. Su valor principal para ti es la retención de quien ya usa el estudio; no des por hecho que traerán ese tráfico.
