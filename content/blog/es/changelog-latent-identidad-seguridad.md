---
title: "Changelog: Bienvenido Latent, Identidad de 5 Disciplinas, Créditos Experimentales y Endurecimiento de Seguridad"
author: "Fabian H."
authorRole: "Founder"
date: "2026-12-12"
category: "Actualizaciones"
summary: "Resumen completo de la evolución de ClearCut Studio: el rebranding de Prompt Studio a Latent, nuevos modelos de IA con soporte real hasta 8K, arquitectura de marca con 5 logotipos vectoriales, modelo opcional y experimental de créditos, y auditoría integral de seguridad y privacidad."
image: "/blog/full-suite-evolution.webp"
---

# Changelog: Bienvenido Latent, Identidad de 5 Disciplinas, Créditos Experimentales y Endurecimiento de Seguridad

Durante las últimas semanas hemos realizado una de las actualizaciones más profundas desde el nacimiento de **ClearCut Studio**. Este changelog reúne y explica con total transparencia cada decisión técnica, de diseño, de producto y de seguridad que acabamos de desplegar en la plataforma.

---

## 1. Prompt Studio evoluciona y ahora se llama **Latent**

Decidimos renombrar nuestro estudio generativo de IA de *Prompt Studio* a **Latent**.

### ¿Por qué el cambio?
El nombre anterior describía una acción genérica, pero el estudio ha crecido hasta convertirse en un entorno completo de creación visual multi-proveedor con streaming en tiempo real, edición, video y audio. **Latent** hace referencia directa al *espacio latente* donde nacen las imágenes generativas y refleja mejor el carácter técnico y editorial de ClearCut Studio.

- Actualizamos toda la interfaz, navegación, documentación y rutas (`?tool=latent`), manteniendo compatibilidad total con los enlaces anteriores (`?tool=ai-image-streamer`) para que ningún marcador se rompa.

---

## 2. Nuevos modelos de IA y corrección definitiva de resoluciones (1K, 2K, 4K y 8K)

Uno de los reportes más importantes que detectamos durante pruebas intensivas fue que, aunque seleccionaras **2K** o **4K** en modelos compatibles, varias generaciones terminaban devolviéndose en **1K**.

### ¿Qué corregimos?
Auditamos y reescribimos los adaptadores de resolución de todos los proveedores integrados en **Latent** (**Google Gemini, OpenAI, xAI, Black Forest Labs / FLUX, ByteDance Seedream vía fal.ai y endpoints personalizados**):
- Ahora las dimensiones exactas, los parámetros `imageSize` y las relaciones de aspecto se propagan de extremo a extremo sin perderse en valores por defecto.
- Añadimos soporte para la nueva generación de modelos 2026:
  - **Google Nano Banana 3** (con soporte nativo de resolución hasta **8K**).
  - **OpenAI GPT Image 2.6 Sunburst y Flare**.
  - **xAI Grok Imagine Image 2.0**.
  - **Black Forest Labs FLUX.2 Max y FLUX.2 Pro**.
  - **ByteDance Seedream v5.5** (vía fal.ai).
- También actualizamos las pruebas automatizadas E2E y unitarias para verificar el bloqueo/desbloqueo de resoluciones por modelo y evitar regresiones futuras.

---

## 3. Herramientas locales 100% gratuitas + Créditos y Suscripción en fase Experimental (totalmente opcionales)

Queremos dejar nuestra postura absolutamente clara desde el primer día:

> **Todas las herramientas locales de ClearCut Studio (Eliminador de Fondos, Optimizador de Imágenes, EXIF Stripper, Gradient Extractor, Favicon Generator, Aspect Ratio Fitter y las utilidades que se sumen) son y seguirán siendo completamente gratuitas, privadas y sin cuenta obligatoria.**

### ¿Para qué existe el apartado de Pricing y Créditos?
Muchos usuarios nos comentaron que quieren usar **Latent** sin pasar por el proceso técnico de crear cuentas en múltiples proveedores de IA, generar API keys y configurar facturación por separado. Para cubrir ambos mundos sin restringir a nadie, implementamos un **modo híbrido**:

1. **Modo BYOK (Bring Your Own Key) — Gratis en ClearCut:** Sigues pudiendo conectar tus propias API keys cifradas localmente en tu navegador (AES-256-GCM) sin pagarle absolutamente nada a ClearCut Studio.
2. **Modo Créditos / Suscripción (Experimental y 100% opcional):** Pensado únicamente para quienes prefieren un saldo unificado sin gestionar API keys propias. Diseñamos tres paquetes de créditos (**Lumen** de 500 créditos, **Prism** de 1,800 créditos y **Spectrum** de 4,800 créditos) y la suscripción mensual **Latent Pass** (2,000 créditos/mes), gestionados mediante un procesador externo regulado como Merchant of Record.

### ¿Por qué está marcado como Experimental?
Actualmente el módulo de compra de créditos está etiquetado explícitamente como **Experimental** y protegido mediante controles de disponibilidad. No queremos que ningún usuario adquiera créditos mientras terminamos de afinar la operación gestionada de los proveedores de IA. Además:
- Incluimos una tabla transparente de estimaciones aproximadas de imágenes generables según la resolución (**1K, 2K, 4K y 8K**), ya que las resoluciones mayores consumen más cómputo.
- El sistema registra cada movimiento en un historial auditable con **reembolso automático** si una generación falla por error técnico del proveedor, además de verificación de saldo real para solicitudes de reembolso.
- Incorporamos registro e inicio de sesión opcionales (correo electrónico + acceso rápido con **Google, Microsoft y GitHub**) únicamente para quienes deseen vincular créditos o una suscripción a su cuenta.

---

## 4. Nueva Arquitectura de Marca: 5 Disciplinas con Logotipos Vectoriales Propios

A medida que ClearCut Studio crece, agrupar todas las utilidades bajo una sola bolsa genérica dejaba de hacer justicia a cada flujo de trabajo. Por eso estructuramos el ecosistema bajo el paraguas **ccut.app** en **cinco disciplinas claras**:

- **ClearCut Photo:** Fotografía, recorte de fondos, revelado y optimización visual. Su logotipo integra un **lente fotográfico real** con bisel óptico y reflejos de cristal unido al ras del trazo curvo.
- **ClearCut Docs:** Sanitización, conversión y utilidades documentales locales. Incorpora una **hoja doblada** minimalista asentada directamente sobre el trazo.
- **ClearCut Media:** Video, fotogramas, audio y composición multimedia. Presenta un **fotograma de cine con prisma de reproducción** integrado al trazo.
- **ClearCut Design:** Identidad visual, paletas, favicons y composición gráfica. Reemplaza el pincel por una **plumilla vectorial** inclinada cuyo cabezal se fusiona con el trazo de pintura.
- **ClearCut Dev:** Utilidades para ingeniería, metadatos, activos web y flujos técnicos. Integra un **bloque de código `</>`** unido al remate del trazo.

### ¿Por qué se diseñaron así?
Cada logotipo parte del ADN exacto del logotipo original de **ClearCut Studio**: el mismo trazo curvo en forma de `C`, las **7 estrellitas exactas** a lo largo de su eje interior y el **mismo alfabeto geométrico vectorial (`<path>`)** usado en la palabra `STUDIO`, garantizando coherencia absoluta y renderizado perfecto sin depender de fuentes instaladas.

Además, actualizamos el **Brand Lab interactivo** en `/brand`: ahora puedes alternar desde los botones superiores entre **Studio, Photo, Docs, Media, Design y Dev** para inspeccionar cualquiera de los 6 logotipos sobre 5 superficies, activar la retícula de zona de respeto `1x`, explorar al instante sus **6 variantes oficiales** (Principal Claro, Darkroom, Isotipo sin texto, Monocromático Negro, Monocromático Blanco e Isotipo Monocromático) y exportar directamente en **SVG** o **PNG 4×**.

---

## 5. Inspecciones de Seguridad, Privacidad y Marco Legal Corporativo

En paralelo a las funciones visuales, realizamos una auditoría completa de seguridad en frontend, backend, cabeceras HTTP y base de datos:

- **Content-Security-Policy (CSP) endurecida:** Implementamos cabeceras de seguridad HTTP estrictas que protegen contra inyección de scripts, manteniendo compatibilidad controlada para el motor local **ONNX / WebAssembly** del eliminador de fondos (lo que también resolvió el fallo de carga dinámica de módulos WASM en el navegador).
- **Divulgación responsable (`security.txt`):** Publicamos `/.well-known/security.txt` siguiendo el estándar RFC 9116 para reportes de seguridad.
- **Migración de telemetría:** Eliminamos por completo Microsoft Clarity y adoptamos una medición ligera y respetuosa con la privacidad sin grabaciones invasivas de pantalla.
- **Aislamiento de cuentas y pagos verificados:** Aplicamos aislamiento estricto de datos por usuario a nivel de base de datos, operaciones atómicas de saldo ejecutadas exclusivamente en servidor y validación criptográfica de todos los eventos de facturación antes de acreditar o revertir cualquier movimiento.
- **Documentación legal v2.0 y soporte oficial:** Reescribimos la **Política de Privacidad** y los **Términos y Condiciones** a nivel corporativo detallando el modelo local, BYOK, créditos experimentales y reembolsos, y habilitamos nuestro canal oficial de soporte en **support@ccut.app**.

---

## 6. Detalles de Interfaz, Limpieza y Estabilidad

- **Nueva página 404 interactiva:** Diseñamos un visor óptico de cámara con una lupa animada inspeccionando el encuadre para mantener la personalidad *Optical Atelier* incluso en rutas inexistentes.
- **Header más limpio:** Retiramos el botón redundante *Open Studio* de la barra superior para priorizar el acceso directo desde el Hero, el selector de idioma y el acceso de cuenta.
- **Higiene de dependencias y CI/CD:** Eliminamos paquetes de tipos obsoletos (`@types/colorthief` y `@types/jszip`) y ajustamos versiones de dependencias para cumplir con las políticas de madurez de cadena de suministro (*supply-chain policy*) en compilaciones de producción.

---

Seguiremos iterando con la misma regla de oro: **máxima calidad técnica, privacidad verificable y herramientas locales gratuitas para todos**. Si detectas algún detalle o tienes sugerencias, puedes escribirnos directamente a **support@ccut.app**.

*— El equipo de ClearCut Studio*
