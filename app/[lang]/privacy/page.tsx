import type { Metadata } from "next";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import {
  LegalDocumentShell,
  type LegalHighlight,
  type LegalSection,
} from "@/components/legal/legal-document-shell";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === "es";
  return {
    title: isEs
      ? "Política de Privacidad — ClearCut Studio"
      : "Privacy Policy — ClearCut Studio",
    description: isEs
      ? "Política de privacidad corporativa y verificable de ClearCut Studio: procesamiento 100% local (0 bytes subidos), bóveda BYOK AES-256-GCM, autenticación Supabase, pagos vía Polar.sh y derechos GDPR/CCPA/LFPDPPP."
      : "Enterprise-grade verifiable Privacy Policy for ClearCut Studio: 100% local-first processing (0 bytes uploaded), AES-256-GCM BYOK vault, Supabase Auth, Polar.sh billing, and GDPR/CCPA/LFPDPPP rights.",
    alternates: {
      canonical: `https://ccut.app/${lang}/privacy`,
      languages: {
        es: "https://ccut.app/es/privacy",
        en: "https://ccut.app/en/privacy",
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const isEs = lang === "es";

  const highlights: LegalHighlight[] = isEs
    ? [
        {
          label: "PROCESAMIENTO LOCAL",
          value: "0 Bytes Subidos",
          detail:
            "Todas las herramientas locales (WASM, ONNX, Canvas) procesan tus archivos exclusivamente en la memoria de tu navegador.",
        },
        {
          label: "BÓVEDA BYOK",
          value: "AES-256-GCM Local",
          detail:
            "Tus API keys propias se cifran localmente con PBKDF2 + AES-256-GCM; ClearCut nunca almacena tus claves en base de datos.",
        },
        {
          label: "CUENTAS Y PAGOS",
          value: "Opcionales y Auditables",
          detail:
            "Solo recolectamos datos de cuenta si decides registrarte para créditos o suscripción; los pagos son procesados por Polar.sh.",
        },
      ]
    : [
        {
          label: "LOCAL-FIRST ENGINE",
          value: "0 Bytes Uploaded",
          detail:
            "All local tools (WASM, ONNX, Canvas) process your files exclusively inside your browser memory without server uploads.",
        },
        {
          label: "BYOK KEY VAULT",
          value: "Local AES-256-GCM",
          detail:
            "Your own API keys are encrypted locally with PBKDF2 + AES-256-GCM; ClearCut never persists your keys on our servers.",
        },
        {
          label: "ACCOUNTS & BILLING",
          value: "Optional & Auditable",
          detail:
            "We collect account data only if you choose to register for credits or subscriptions; payments are processed by Polar.sh.",
        },
      ];

  const runtimeMatrix = isEs
    ? [
        {
          tool: "Eliminador de Fondos IA",
          execution: "Local (ONNX Runtime Web + Web Worker)",
          network: "0 B de imagen enviados",
        },
        {
          tool: "Optimizador AVIF / WebP / JPEG",
          execution: "Local (@jsquash WebAssembly Worker)",
          network: "0 B de imagen enviados",
        },
        {
          tool: "Sanitizador Forense EXIF",
          execution: "Local (exifr + recodificación Canvas 2D)",
          network: "0 B de imagen enviados",
        },
        {
          tool: "Adaptador de Aspecto y 3D Fitter",
          execution: "Local (Canvas 2D + WebGL)",
          network: "0 B de imagen enviados",
        },
        {
          tool: "Extractor de Colores y Degradados CSS",
          execution: "Local (Canvas Pixel Buffer + ColorThief)",
          network: "0 B de imagen enviados",
        },
        {
          tool: "Empaquetador de Favicons y PWA",
          execution: "Local (Canvas Resizer + JSZip)",
          network: "0 B de imagen enviados",
        },
        {
          tool: "Prompt Studio — Modo BYOK (Opt-in)",
          execution: "Proxy sin estado con tu API Key local",
          network: "Solo hacia el proveedor de IA elegido",
        },
        {
          tool: "Prompt Studio — Modo Créditos (Experimental)",
          execution: "Proxy autenticado + libro mayor Supabase",
          network: "Prompt enviado al proveedor IA; 0 retención en ClearCut",
        },
      ]
    : [
        {
          tool: "AI Background Remover",
          execution: "Local (ONNX Runtime Web + Web Worker)",
          network: "0 B image bytes sent",
        },
        {
          tool: "AVIF / WebP / JPEG Optimizer",
          execution: "Local (@jsquash WebAssembly Worker)",
          network: "0 B image bytes sent",
        },
        {
          tool: "EXIF Forensic Sanitizer",
          execution: "Local (exifr + Canvas 2D re-encoding)",
          network: "0 B image bytes sent",
        },
        {
          tool: "Aspect Ratio & 3D Fitter",
          execution: "Local (Canvas 2D + WebGL)",
          network: "0 B image bytes sent",
        },
        {
          tool: "CSS Gradient & Chroma Extractor",
          execution: "Local (Canvas Pixel Buffer + ColorThief)",
          network: "0 B image bytes sent",
        },
        {
          tool: "Favicon & PWA Bundler",
          execution: "Local (Canvas Resizer + JSZip)",
          network: "0 B image bytes sent",
        },
        {
          tool: "Prompt Studio — BYOK Mode (Opt-in)",
          execution: "Stateless proxy using your local API Key",
          network: "Transmitted only to chosen AI provider",
        },
        {
          tool: "Prompt Studio — Credits Mode (Experimental)",
          execution: "Authenticated proxy + Supabase ledger",
          network: "Prompt sent to AI provider; 0 media retention on ClearCut",
        },
      ];

  const subProcessors = isEs
    ? [
        {
          vendor: "Vercel Inc.",
          role: "Alojamiento web, Edge CDN y Vercel Analytics",
          data: "Registros HTTP estándar (IP truncada, encabezados de red, métricas agregadas de rendimiento).",
          region: "Global / EE. UU.",
        },
        {
          vendor: "Supabase Inc.",
          role: "Autenticación de usuarios (Auth) y base de datos Postgres (RLS)",
          data: "Correo, nombre, avatar, identificador de proveedor OAuth, estado de suscripción y libro mayor de créditos (solo usuarios registrados).",
          region: "EE. UU. (us-east-2)",
        },
        {
          vendor: "Polar Software Inc. (Polar.sh)",
          role: "Merchant of Record, procesamiento de pagos, facturación e impuestos",
          data: "Datos de facturación, correo, método de pago (procesado sobre Stripe), país e historial fiscal de pedidos/suscripciones.",
          region: "EE. UU. / Global",
        },
        {
          vendor: "Google, Microsoft y GitHub (OAuth)",
          role: "Proveedores opcionales de inicio de sesión único (SSO/OAuth)",
          data: "Perfil básico autorizado (correo electrónico, nombre público y foto de perfil) exclusivamente si eliges iniciar sesión con ellos.",
          region: "Global",
        },
        {
          vendor: "Google Drive API (Opt-in)",
          role: "Exportación voluntaria de activos generados desde Prompt Studio",
          data: "Token OAuth en sesión local del navegador y archivos que tú decidas guardar manualmente en tu unidad.",
          region: "Global",
        },
        {
          vendor: "Sentry (Functional Software Inc.)",
          role: "Monitoreo de errores técnicos y estabilidad de la aplicación",
          data: "Trazas de errores, metadatos técnicos del navegador y eventos operativos (sin contenido de imágenes locales ni claves API).",
          region: "EE. UU.",
        },
        {
          vendor: "Umbral (umbral.boxode.org)",
          role: "Analítica web propia ligera y respetuosa con la privacidad",
          data: "Métricas agregadas de visitas y navegación sin cookies publicitarias ni captura de archivos locales.",
          region: "Infraestructura propia",
        },
        {
          vendor: "Proveedores de IA de Terceros (Opt-in)",
          role: "Google Gemini, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI, ElevenLabs",
          data: "Prompts, referencias e instrucciones enviadas únicamente cuando ejecutas una generación en Prompt Studio.",
          region: "EE. UU. / UE (según proveedor)",
        },
      ]
    : [
        {
          vendor: "Vercel Inc.",
          role: "Web hosting, Edge CDN, and Vercel Analytics",
          data: "Standard HTTP logs (anonymized/truncated network metadata, aggregate Web Vitals).",
          region: "Global / US",
        },
        {
          vendor: "Supabase Inc.",
          role: "User Authentication (Auth) and Postgres Database (RLS)",
          data: "Email, display name, avatar URL, OAuth provider ID, subscription status, and credit ledger (registered users only).",
          region: "US (us-east-2)",
        },
        {
          vendor: "Polar Software Inc. (Polar.sh)",
          role: "Merchant of Record, payment processing, invoicing, and global taxes",
          data: "Billing email, payment method (handled via Stripe), country, tax receipts, and order/subscription history.",
          region: "US / Global",
        },
        {
          vendor: "Google, Microsoft & GitHub (OAuth)",
          role: "Optional Single Sign-On (SSO/OAuth) identity providers",
          data: "Basic authorized profile (email, public name, avatar) strictly when you choose to sign in with them.",
          region: "Global",
        },
        {
          vendor: "Google Drive API (Opt-in)",
          role: "Voluntary export of generated assets from Prompt Studio",
          data: "Client-side OAuth session token and files you explicitly save to your own Drive.",
          region: "Global",
        },
        {
          vendor: "Sentry (Functional Software Inc.)",
          role: "Application error monitoring and runtime diagnostics",
          data: "Error stack traces, browser runtime metadata, and operational logs (zero local image payloads or API keys).",
          region: "US",
        },
        {
          vendor: "Umbral (umbral.boxode.org)",
          role: "First-party lightweight, privacy-friendly web analytics",
          data: "Aggregated pageview and navigation metrics with zero advertising cookies and zero local file capture.",
          region: "First-party infrastructure",
        },
        {
          vendor: "Third-Party AI Providers (Opt-in)",
          role: "Google Gemini, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI, ElevenLabs",
          data: "Prompts, reference inputs, and generation parameters transmitted solely when you trigger a run in Prompt Studio.",
          region: "US / EU (per provider)",
        },
      ];

  const sections: LegalSection[] = isEs
    ? [
        {
          id: "alcance",
          code: "01",
          title: "Alcance, Responsable del Tratamiento y Principio de Minimización",
          paragraphs: [
            "La presente Política de Privacidad regula la recopilación, uso, almacenamiento, transferencia y protección de datos personales y técnicos derivados del acceso y uso de ClearCut Studio, disponible en https://ccut.app y sus subrutas, aplicación web progresiva (PWA) y APIs asociadas (en adelante, la \"Plataforma\" o el \"Servicio\").",
            "ClearCut Studio opera bajo el principio arquitectónico de privacidad desde el diseño (Privacy by Design) y minimización estricta de datos. Nuestro modelo separa de forma auditable dos capas operativas: (a) la Suite Local-First, que procesa archivos íntegramente en tu dispositivo sin requerir cuenta ni transmisión de archivos a servidores, y (b) los Servicios Cloud opcionales (cuentas de usuario, billetera de créditos, suscripciones y Prompt Studio), que únicamente procesan los datos estrictamente necesarios cuando el usuario los activa de manera voluntaria.",
          ],
          bullets: [
            {
              lead: "Responsable del tratamiento:",
              text: "ClearCut Studio (operado por Fabián Herrera / ClearCut Studio).",
            },
            {
              lead: "Canal oficial de privacidad:",
              text: "support@ccut.app.",
            },
            {
              lead: "Aceptación informada:",
              text: "Al acceder a la Plataforma, crear una cuenta o utilizar Prompt Studio, declaras haber leído y comprendido las prácticas descritas en este documento.",
            },
          ],
        },
        {
          id: "procesamiento-local",
          code: "02",
          title: "Procesamiento Local-First y Garantía Verificable de Cero Subidas",
          paragraphs: [
            "Todas las herramientas de edición, segmentación neuronal, compresión, sanitización EXIF, extracción cromática, encuadre y generación de favicons ejecutan sus algoritmos directamente dentro de la memoria RAM de tu navegador mediante WebAssembly (WASM), ONNX Runtime Web, Web Workers aislados, HTML5 Canvas 2D y WebGL.",
            "En ninguna circunstancia ClearCut Studio sube, inspecciona, indexa, almacena ni entrena modelos de inteligencia artificial con las fotografías, documentos o activos digitales que procesas en nuestras herramientas locales. Puedes auditar este comportamiento en cualquier momento abriendo las Herramientas de Desarrollador de tu navegador (DevTools → pestaña Network) durante una sesión activa.",
          ],
          callout: {
            tone: "success",
            title: "Descarga inicial de binarios estáticos (WASM / ONNX)",
            body: "La primera vez que utilizas un motor local (como el eliminador de fondos IA o los códecs libavif/libwebp/MozJPEG), tu navegador descarga únicamente los archivos binarios estáticos del modelo o códec para guardarlos en la caché local de tu dispositivo. Una vez cargados, el procesamiento funciona incluso sin conexión a Internet (modo PWA offline).",
          },
        },
        {
          id: "datos-recopilados",
          code: "03",
          title: "Categorías de Datos Personales que Recopilamos",
          paragraphs: [
            "Si utilizas únicamente las herramientas locales o el modo BYOK sin crear cuenta, ClearCut Studio no recopila tu nombre, correo electrónico ni información de pago. Únicamente cuando decides registrarte, suscribirte o comprar créditos procesamos las siguientes categorías estrictamente delimitadas:",
          ],
          bullets: [
            {
              lead: "Datos de identidad y cuenta (opcionales):",
              text: "Dirección de correo electrónico, nombre público o alias, URL de avatar y preferencia de idioma (es/en), proporcionados directamente en el registro o recibidos mediante OAuth (Google, Microsoft o GitHub).",
            },
            {
              lead: "Metadatos de facturación y libro mayor de créditos:",
              text: "Identificadores de cliente y suscripción emitidos por Polar.sh, plan contratado, estado de suscripción, fecha de renovación y registro inmutable de movimientos de créditos (recargas, consumos por modelo y reembolsos automáticos). ClearCut Studio jamás recibe ni almacena números completos de tarjetas bancarias ni códigos CVV.",
            },
            {
              lead: "Datos técnicos y de diagnóstico:",
              text: "Tipo de navegador, sistema operativo, versión de la app, códigos de estado HTTP, latencia de solicitudes API y trazas anonimizadas de errores para garantizar la estabilidad y seguridad del servicio.",
            },
            {
              lead: "Comunicaciones de soporte:",
              text: "El contenido de los correos electrónicos y archivos adjuntos que nos envíes voluntariamente a support@ccut.app.",
            },
          ],
        },
        {
          id: "autenticacion-oauth",
          code: "04",
          title: "Autenticación, Proveedores OAuth y Seguridad de Sesiones",
          paragraphs: [
            "La autenticación de cuentas es completamente opcional y está respaldada por Supabase Auth sobre PostgreSQL con aislamiento por filas (Row-Level Security, RLS). Puedes crear una cuenta mediante correo y contraseña o utilizando inicio rápido (OAuth 2.0 / OpenID Connect) con Google, Microsoft (Entra ID / cuentas personales) o GitHub.",
            "Al autenticarte con un proveedor OAuth, solicitamos únicamente los permisos mínimos de perfil básico y correo electrónico verificado. Las sesiones se mantienen mediante cookies seguras HttpOnly, protegidas contra acceso por scripts maliciosos (XSS) y sujetas a validación de origen en cada solicitud autenticada.",
          ],
        },
        {
          id: "prompt-studio",
          code: "05",
          title: "Prompt Studio Cloud AI: Modo BYOK vs. Modo Créditos",
          paragraphs: [
            "Dado que los modelos generativos multimodales de frontera superan las capacidades del hardware local del navegador, Prompt Studio ofrece de manera explícita y opcional dos modos de ejecución:",
          ],
          bullets: [
            {
              lead: "Modo BYOK (Bring Your Own Key — Gratuito):",
              text: "Tus claves API se cifran en tu dispositivo con AES-256-GCM y derivación PBKDF2 antes de guardarse en el almacenamiento local del navegador. Al ejecutar una generación, la clave viaja cifrada por HTTPS únicamente en el encabezado de esa solicitud hacia nuestro proxy sin estado, el cual reenvía la petición al proveedor elegido y descarta inmediatamente la clave, el prompt y el resultado de memoria sin escribirlos en disco ni en base de datos.",
            },
            {
              lead: "Modo Créditos Gestionados (Fase Experimental):",
              text: "Cuando un usuario autenticado selecciona usar créditos de ClearCut Studio, nuestro backend verifica su sesión, debita de forma atómica el costo estimado en el libro mayor y utiliza una clave API administrada por ClearCut para invocar al proveedor de IA seleccionado. Si el proveedor falla o devuelve error, el sistema ejecuta un reembolso automático de créditos. ClearCut Studio no almacena tus prompts ni las imágenes, videos o audios generados en servidores propios.",
            },
          ],
          callout: {
            tone: "warning",
            title: "Políticas de los proveedores externos de IA",
            body: "Cuando envías prompts o referencias en Prompt Studio (en modo BYOK o Créditos), dichos datos quedan sujetos a las políticas de privacidad, retención y seguridad del proveedor de IA que elegiste (Google Gemini, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI o ElevenLabs). No introduzcas información médica, financiera confidencial ni secretos corporativos en prompts dirigidos a terceros.",
          },
        },
        {
          id: "google-drive",
          code: "06",
          title: "Integración Opcional con Google Drive",
          paragraphs: [
            "Prompt Studio incluye una integración estrictamente voluntaria con Google Drive para guardar copias de tus activos generados directamente en tu unidad personal. Esta conexión utiliza OAuth 2.0 en cliente con permisos limitados a los archivos creados por la aplicación.",
            "ClearCut Studio no lee, enumera ni modifica otros documentos de tu Google Drive, ni almacena tokens de actualización de Google Drive en servidores remotos. El uso y transferencia de información recibida de las APIs de Google cumple con la Política de Datos de Usuario de los Servicios de API de Google, incluidos los requisitos de Uso Limitado.",
          ],
        },
        {
          id: "facturacion-polar",
          code: "07",
          title: "Pagos, Facturación, Impuestos y Merchant of Record (Polar.sh)",
          paragraphs: [
            "Para la compra de paquetes de créditos prepago y suscripciones mensuales de ClearCut Pro (cuando estén habilitadas fuera de fase experimental), ClearCut Studio utiliza a Polar Software Inc. (Polar.sh) como Merchant of Record (Comerciante Registrado).",
            "Esto significa que Polar.sh procesa directamente el cobro (sobre infraestructura certificada PCI-DSS de Stripe), calcula y recauda los impuestos indirectos aplicables según tu jurisdicción (IVA, VAT, Sales Tax) y emite tus recibos fiscales. ClearCut Studio solo recibe notificaciones webhook firmadas criptográficamente (Standard Webhooks) con el identificador de transacción, estado de pago y metadatos de tu cuenta para acreditar tu saldo en el libro mayor.",
          ],
        },
        {
          id: "cookies-telemetria",
          code: "08",
          title: "Cookies, Almacenamiento Local y Telemetría Operativa",
          paragraphs: [
            "ClearCut Studio no utiliza redes de publicidad de terceros, píxeles de retargeting ni venta de perfiles de comportamiento. Utilizamos únicamente cookies y almacenamiento técnico con finalidades delimitadas:",
          ],
          bullets: [
            {
              lead: "Cookies estrictamente necesarias:",
              text: "Cookie de idioma (NEXT_LOCALE) para mantener tu preferencia ES/EN, y cookies HttpOnly de sesión de Supabase Auth exclusivamente si inicias sesión.",
            },
            {
              lead: "Almacenamiento local (localStorage / IndexedDB / Cache Storage):",
              text: "Caché de modelos WASM/ONNX para funcionamiento offline, preferencias visuales del estudio y, solo si la activas, tu bóveda BYOK cifrada localmente.",
            },
            {
              lead: "Diagnóstico y analítica ligera (Sentry, Vercel Analytics y Umbral):",
              text: "Herramientas orientadas a detectar fallos de ejecución, medir tiempos de carga y consultar métricas agregadas de visitas. Nunca reciben el contenido binario de tus imágenes locales ni el texto plano de tus API keys.",
            },
          ],
        },
        {
          id: "bases-legales",
          code: "09",
          title: "Bases Legales para el Tratamiento de Datos",
          paragraphs: [
            "Dependiendo de tu jurisdicción (incluyendo el Espacio Económico Europeo bajo el RGPD/GDPR, Reino Unido bajo UK GDPR, México bajo la LFPDPPP y California bajo CCPA/CPRA), procesamos los datos personales únicamente bajo una o más de las siguientes bases legales:",
          ],
          bullets: [
            {
              lead: "Ejecución de un contrato:",
              text: "Para proveer tu cuenta, gestionar tu saldo de créditos, procesar compras/suscripciones y ejecutar solicitudes en Prompt Studio.",
            },
            {
              lead: "Consentimiento explícito:",
              text: "Cuando vinculas una cuenta OAuth, conectas Google Drive o inicias una generación hacia un proveedor de IA externo.",
            },
            {
              lead: "Interés legítimo:",
              text: "Para prevenir fraude, abuso de API, ataques DDoS, garantizar la disponibilidad de la infraestructura y corregir errores técnicos críticos.",
            },
            {
              lead: "Cumplimiento de obligaciones legales:",
              text: "Conservación de registros contables y fiscales vinculados a transacciones comerciales a través de Polar.sh.",
            },
          ],
        },
        {
          id: "retencion",
          code: "10",
          title: "Conservación de Datos y Eliminación de Cuenta",
          paragraphs: [
            "Los archivos procesados en herramientas locales tienen una retención de 0 segundos en nuestros servidores (nunca salen de tu dispositivo). Los prompts y activos generados en Prompt Studio no se persisten en servidores de ClearCut Studio.",
            "Los datos de cuenta (perfil y preferencias) se conservan mientras tu cuenta permanezca activa. Puedes solicitar la eliminación completa de tu cuenta y datos personales en cualquier momento escribiendo a support@ccut.app. Una vez verificada tu identidad, eliminaremos tu perfil y registros asociados en un plazo máximo de 30 días naturales, salvo los registros de transacciones comerciales que deban conservarse de forma disociada o por mandato fiscal/legal aplicable.",
          ],
        },
        {
          id: "transferencias",
          code: "11",
          title: "Transferencias Internacionales de Datos",
          paragraphs: [
            "Nuestra infraestructura cloud (Vercel, Supabase, Polar.sh y proveedores de IA opt-in) opera principalmente en centros de datos ubicados en Estados Unidos y redes distribuidas globalmente. Cuando exista transferencia internacional de datos personales desde jurisdicciones con requisitos específicos (como el EEE o Reino Unido), nos aseguramos de que los subencargados implementen salvaguardas adecuadas, incluyendo Cláusulas Contractuales Tipo (SCC) aprobadas por la Comisión Europea y marcos equivalentes de protección.",
          ],
        },
        {
          id: "seguridad",
          code: "12",
          title: "Medidas Técnicas y Organizativas de Seguridad",
          paragraphs: [
            "Aplicamos controles de ingeniería de nivel empresarial para proteger tanto el entorno local como los componentes cloud:",
          ],
          bullets: [
            {
              lead: "Cifrado en tránsito y en reposo:",
              text: "HTTPS/TLS obligatorio con HSTS (preload), cifrado AES-256-GCM en la bóveda local BYOK y cifrado en reposo gestionado por Postgres/Supabase.",
            },
            {
              lead: "Aislamiento de navegador y cabeceras estrictas:",
              text: "Cross-Origin-Opener-Policy (same-origin), Cross-Origin-Embedder-Policy (require-corp), X-Frame-Options (DENY) y X-Content-Type-Options (nosniff).",
            },
            {
              lead: "Control de acceso granular en base de datos:",
              text: "Políticas Row-Level Security (RLS) activas en todas las tablas expuestas, funciones privilegiadas de débito de créditos restringidas exclusivamente al rol de servidor y verificación de firmas webhook en tiempo constante contra ataques de temporización y repetición.",
            },
          ],
        },
        {
          id: "menores",
          code: "13",
          title: "Privacidad de Menores de Edad",
          paragraphs: [
            "ClearCut Studio no está dirigido a menores de 13 años (o menores de 16 años en jurisdicciones del EEE donde aplique dicho umbral para el consentimiento digital). No recopilamos intencionalmente datos personales de menores sin autorización verificable de sus padres o tutores legales. Si consideras que un menor ha creado una cuenta sin consentimiento, contáctanos en support@ccut.app para proceder a su eliminación inmediata.",
          ],
        },
        {
          id: "derechos-contacto",
          code: "14",
          title: "Tus Derechos de Privacidad, Cambios y Contacto",
          paragraphs: [
            "De acuerdo con la normativa aplicable (GDPR, UK GDPR, CCPA/CPRA y derechos ARCO bajo la LFPDPPP en México), tienes derecho a: (i) acceder a tus datos personales y conocer cómo se tratan; (ii) rectificar información inexacta; (iii) solicitar la cancelación o supresión de tu cuenta; (iv) oponerte o limitar determinados tratamientos; (v) solicitar la portabilidad de tus datos en formato estructurado; y (vi) retirar tu consentimiento en cualquier momento sin afectar la licitud del tratamiento previo. ClearCut Studio no vende ni comparte datos personales a cambio de contraprestación monetaria.",
            "Podemos actualizar esta Política de Privacidad para reflejar mejoras técnicas, nuevos módulos de Studio Lab o cambios regulatorios. Cuando realicemos cambios sustanciales, actualizaremos la fecha de vigencia en la parte superior y, si tienes cuenta registrada, podremos notificarte por correo o aviso destacado en la Plataforma. Para ejercer cualquiera de tus derechos, escribe a support@ccut.app indicando el correo asociado a tu cuenta.",
          ],
        },
      ]
    : [
        {
          id: "scope",
          code: "01",
          title: "Scope, Data Controller & Data Minimization Principle",
          paragraphs: [
            "This Privacy Policy governs the collection, processing, storage, transfer, and protection of personal and technical information arising from your access to and use of ClearCut Studio, available at https://ccut.app, its Progressive Web App (PWA), and associated APIs (collectively, the \"Platform\" or \"Service\").",
            "ClearCut Studio is engineered under Privacy by Design and strict data minimization. Our architecture audibly separates two operational layers: (a) the Local-First Suite, which processes files entirely on your device without accounts or file uploads, and (b) optional Cloud Services (user accounts, credit wallet, subscriptions, and Prompt Studio), which process only the minimum data strictly required when you explicitly opt in.",
          ],
          bullets: [
            {
              lead: "Data Controller:",
              text: "ClearCut Studio (operated by Fabián Herrera / ClearCut Studio).",
            },
            {
              lead: "Official Privacy Contact:",
              text: "support@ccut.app.",
            },
            {
              lead: "Informed Acceptance:",
              text: "By accessing the Platform, creating an optional account, or invoking Prompt Studio, you acknowledge the practices set forth in this policy.",
            },
          ],
        },
        {
          id: "local-processing",
          code: "02",
          title: "Local-First Processing & Verifiable Zero-Upload Guarantee",
          paragraphs: [
            "All active editing, neural background segmentation, compression, EXIF forensic stripping, color extraction, framing, and favicon bundling tools execute strictly inside your browser's local memory using WebAssembly (WASM), ONNX Runtime Web, isolated Web Workers, HTML5 Canvas 2D, and WebGL.",
            "Under no circumstances does ClearCut Studio upload, inspect, index, retain, or train AI models on the photographs, documents, or visual assets processed inside our local tools. You may independently verify this guarantee at any time using your browser's Developer Tools (DevTools → Network tab) during any session.",
          ],
          callout: {
            tone: "success",
            title: "One-Time Static Binary Caching (WASM / ONNX)",
            body: "The first time you run a local engine (such as the AI background remover or libavif/libwebp/MozJPEG codecs), your browser downloads only the static neural model or codec binaries into local browser cache. Once cached, local tools continue to work even completely offline (PWA mode).",
          },
        },
        {
          id: "data-collected",
          code: "03",
          title: "Categories of Personal Data We Collect",
          paragraphs: [
            "If you use only local tools or Prompt Studio in BYOK mode without signing in, ClearCut Studio collects no name, email address, or payment details. Only when you voluntarily create an account, purchase credits, or subscribe do we process the following strictly bounded categories:",
          ],
          bullets: [
            {
              lead: "Account & Identity Data (Optional):",
              text: "Email address, display name or handle, avatar URL, and locale preference (en/es), supplied directly during registration or provided via OAuth (Google, Microsoft, or GitHub).",
            },
            {
              lead: "Billing Metadata & Credit Ledger:",
              text: "Customer and subscription identifiers issued by Polar.sh, active plan code, subscription status, renewal timestamps, and an immutable ledger of credit movements (top-ups, per-model debits, and automatic failure refunds). ClearCut Studio never receives or stores raw payment card numbers or CVV codes.",
            },
            {
              lead: "Technical & Diagnostic Telemetry:",
              text: "Browser type, operating system, app version, HTTP status codes, API latency metrics, and sanitized error stack traces required to keep the service reliable and secure.",
            },
            {
              lead: "Support Correspondence:",
              text: "Emails and attachments you voluntarily send to support@ccut.app.",
            },
          ],
        },
        {
          id: "auth-oauth",
          code: "04",
          title: "Authentication, OAuth Providers & Session Security",
          paragraphs: [
            "User accounts are 100% optional and powered by Supabase Auth over PostgreSQL with strict Row-Level Security (RLS). You may register using email and password or fast Single Sign-On (OAuth 2.0 / OpenID Connect) via Google, Microsoft (Entra ID / personal Microsoft accounts), or GitHub.",
            "When authenticating through an OAuth provider, we request only minimal basic profile and verified email scopes. Active sessions are maintained via HttpOnly cookies protected against client-side script access (XSS) and validated server-side on every authenticated request.",
          ],
        },
        {
          id: "prompt-studio",
          code: "05",
          title: "Prompt Studio Cloud AI: BYOK Mode vs. Managed Credits Mode",
          paragraphs: [
            "Because frontier multimodal generative models exceed local browser hardware capabilities, Prompt Studio offers two explicit, opt-in execution modes:",
          ],
          bullets: [
            {
              lead: "BYOK Mode (Bring Your Own Key — Free):",
              text: "Your API keys are encrypted locally on your device using AES-256-GCM with PBKDF2 key derivation before being stored in browser storage. When generating media, your key is transmitted over HTTPS solely in the request header to our stateless proxy, which forwards the call to your chosen AI provider and immediately discards the key, prompt, and output from memory without database or disk persistence.",
            },
            {
              lead: "Managed Credits Mode (Experimental Preview):",
              text: "When a signed-in user selects ClearCut Studio credits, our backend authenticates the session, atomically debits the estimated credit cost in the ledger, and invokes the selected AI provider using a ClearCut-managed server API key. If the upstream provider fails or rejects the job, credits are automatically refunded. ClearCut Studio does not archive your prompts or generated images, video, or audio on our servers.",
            },
          ],
          callout: {
            tone: "warning",
            title: "Upstream Third-Party AI Provider Policies",
            body: "Prompts and reference media submitted through Prompt Studio (in either BYOK or Credits mode) are governed by the privacy, retention, and safety policies of the AI provider you select (Google Gemini, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI, or ElevenLabs). Do not submit sensitive medical, financial, or confidential trade-secret data in third-party AI prompts.",
          },
        },
        {
          id: "google-drive",
          code: "06",
          title: "Optional Google Drive Integration",
          paragraphs: [
            "Prompt Studio provides an optional client-side integration with Google Drive so you can export generated assets directly to your personal Drive. This feature uses OAuth 2.0 scoped strictly to files created by ClearCut Studio.",
            "ClearCut Studio does not read, list, or modify unrelated files in your Google Drive, and does not store Google Drive refresh tokens on remote servers. Our use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
          ],
        },
        {
          id: "billing-polar",
          code: "07",
          title: "Payments, Taxes & Merchant of Record (Polar.sh)",
          paragraphs: [
            "For credit pack purchases and optional ClearCut Pro monthly subscriptions (once enabled outside experimental preview), ClearCut Studio partners with Polar Software Inc. (Polar.sh) as our Merchant of Record.",
            "Polar.sh directly processes payments (over PCI-DSS certified Stripe infrastructure), calculates and remits applicable global indirect taxes (VAT, GST, Sales Tax), and issues compliant tax receipts. ClearCut Studio receives only cryptographically verified webhook events (Standard Webhooks) containing transaction identifiers, payment status, and account metadata to update your credit ledger and subscription state.",
          ],
        },
        {
          id: "cookies-telemetry",
          code: "08",
          title: "Cookies, Local Storage & Operational Telemetry",
          paragraphs: [
            "ClearCut Studio runs zero third-party advertising networks, zero retargeting pixels, and never sells behavioral profiles. We use cookies and browser storage strictly for essential and diagnostic purposes:",
          ],
          bullets: [
            {
              lead: "Strictly Necessary Cookies:",
              text: "Locale cookie (NEXT_LOCALE) to remember your EN/ES language preference, plus HttpOnly Supabase Auth session cookies solely when you are signed in.",
            },
            {
              lead: "Client Storage (localStorage / IndexedDB / Cache Storage):",
              text: "Offline caching of WASM/ONNX binaries, workspace UI preferences, and—only if enabled by you—your locally encrypted BYOK key vault.",
            },
            {
              lead: "Diagnostics & Lightweight Analytics (Sentry, Vercel Analytics, Umbral):",
              text: "Used solely to diagnose crashes, measure Core Web Vitals, and review aggregated traffic metrics. These tools never receive local image binaries or plaintext API keys.",
            },
          ],
        },
        {
          id: "legal-bases",
          code: "09",
          title: "Legal Bases for Processing",
          paragraphs: [
            "Depending on your jurisdiction (including the EEA under GDPR, the UK under UK GDPR, California under CCPA/CPRA, and Mexico under LFPDPPP), we rely on the following lawful bases:",
          ],
          bullets: [
            {
              lead: "Performance of a Contract:",
              text: "Providing your account, maintaining your credit balance, fulfilling purchases/subscriptions, and executing Prompt Studio requests.",
            },
            {
              lead: "Explicit Consent:",
              text: "Linking an OAuth identity, connecting Google Drive, or initiating an external AI generation.",
            },
            {
              lead: "Legitimate Interests:",
              text: "Preventing fraud, API abuse, and DDoS attacks, securing platform infrastructure, and fixing critical software defects.",
            },
            {
              lead: "Legal Obligation:",
              text: "Retaining required accounting and tax records associated with commercial transactions processed via Polar.sh.",
            },
          ],
        },
        {
          id: "retention",
          code: "10",
          title: "Data Retention & Account Deletion",
          paragraphs: [
            "Files processed in local tools have 0 seconds of server retention (they never leave your device). Prompts and generated media in Prompt Studio are not stored on ClearCut Studio servers.",
            "Account profile data is retained while your account remains active. You may request complete deletion of your account and personal data at any time by emailing support@ccut.app. Upon identity verification, we will delete your profile and associated records within 30 calendar days, except where commercial transaction records must be retained in anonymized or legally mandated form for tax and accounting compliance.",
          ],
        },
        {
          id: "transfers",
          code: "11",
          title: "International Data Transfers",
          paragraphs: [
            "Our cloud infrastructure (Vercel, Supabase, Polar.sh, and opt-in AI providers) primarily operates in United States data centers and globally distributed edge networks. Where personal data is transferred internationally from the EEA, UK, or other regulated regions, we rely on appropriate safeguards including European Commission-approved Standard Contractual Clauses (SCCs) and equivalent transfer mechanisms maintained by our sub-processors.",
          ],
        },
        {
          id: "security",
          code: "12",
          title: "Technical & Organizational Security Measures",
          paragraphs: [
            "We enforce defense-in-depth engineering controls across both client-side and server-side components:",
          ],
          bullets: [
            {
              lead: "Encryption in Transit & at Rest:",
              text: "Mandatory HTTPS/TLS with HSTS preload, client-side AES-256-GCM encryption for the BYOK vault, and Postgres/Supabase encryption at rest.",
            },
            {
              lead: "Strict Browser Isolation Headers:",
              text: "Cross-Origin-Opener-Policy (same-origin), Cross-Origin-Embedder-Policy (require-corp), X-Frame-Options (DENY), and X-Content-Type-Options (nosniff).",
            },
            {
              lead: "Database & Webhook Hardening:",
              text: "Row-Level Security (RLS) enabled on all exposed tables, privileged credit-debit RPCs restricted strictly to service_role, and constant-time HMAC webhook signature verification with 5-minute replay protection.",
            },
          ],
        },
        {
          id: "children",
          code: "13",
          title: "Children's Privacy",
          paragraphs: [
            "ClearCut Studio is not directed to individuals under 13 years of age (or under 16 in EEA jurisdictions where applicable). We do not knowingly collect personal data from children without verifiable parental consent. If you believe a minor has registered an account without authorization, contact support@ccut.app for prompt deletion.",
          ],
        },
        {
          id: "rights-contact",
          code: "14",
          title: "Your Privacy Rights, Policy Updates & Contact",
          paragraphs: [
            "Subject to applicable law (GDPR, UK GDPR, CCPA/CPRA, and Mexican LFPDPPP ARCO rights), you have the right to: (i) access your personal data and obtain a copy; (ii) rectify inaccurate information; (iii) request erasure of your account; (iv) restrict or object to certain processing; (v) receive your data in a portable, structured format; and (vi) withdraw consent at any time. ClearCut Studio does not sell or share personal information for cross-context behavioral advertising.",
            "We may update this Privacy Policy periodically to reflect architectural improvements, new Studio Lab modules, or regulatory changes. Material changes will be indicated by updating the effective date above and, where appropriate, notifying registered account holders. To exercise any privacy right or submit inquiries, email support@ccut.app from the email address associated with your account.",
          ],
        },
      ];

  const auditMatrices = (
    <>
      {/* Table 1: Per-Tool Runtime & Network Matrix */}
      <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-2xs">
        <div className="px-6 py-4 bg-[#0c0e12] text-white flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading font-bold text-sm sm:text-base">
            {isEs
              ? "Anexo A — Matriz de ejecución y transferencia de red por herramienta"
              : "Annex A — Per-tool runtime & network transfer matrix"}
          </h2>
          <span className="font-mono text-[11px] text-emerald-400">
            VERIFIED // AUDITABLE IN DEVTOOLS
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Herramienta / Módulo" : "Tool / Module"}
                </th>
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Entorno de ejecución" : "Execution Layer"}
                </th>
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Tráfico de red de activos" : "Asset Network Traffic"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-accent">
              {runtimeMatrix.map((row) => (
                <tr key={row.tool} className="hover:bg-muted/20 transition-colors">
                  <td className="py-3.5 px-6 font-semibold text-foreground">
                    {row.tool}
                  </td>
                  <td className="py-3.5 px-6 font-mono text-xs text-muted-foreground">
                    {row.execution}
                  </td>
                  <td className="py-3.5 px-6 font-mono text-xs font-semibold text-emerald-800">
                    {row.network}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table 2: Sub-Processors Registry */}
      <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-2xs">
        <div className="px-6 py-4 bg-muted/60 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading font-bold text-sm sm:text-base text-foreground">
            {isEs
              ? "Anexo B — Registro de subencargados e infraestructura autorizada"
              : "Annex B — Authorized sub-processors & infrastructure registry"}
          </h2>
          <span className="font-mono text-[11px] text-primary font-semibold">
            TRANSPARENCY REGISTER
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Proveedor" : "Sub-processor"}
                </th>
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Finalidad" : "Purpose"}
                </th>
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Datos tratados" : "Data Scope"}
                </th>
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Región" : "Region"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-accent">
              {subProcessors.map((sp) => (
                <tr key={sp.vendor} className="hover:bg-muted/20 transition-colors">
                  <td className="py-3.5 px-6 font-semibold text-foreground whitespace-nowrap">
                    {sp.vendor}
                  </td>
                  <td className="py-3.5 px-6 text-xs text-foreground/90">
                    {sp.role}
                  </td>
                  <td className="py-3.5 px-6 text-xs text-muted-foreground leading-relaxed">
                    {sp.data}
                  </td>
                  <td className="py-3.5 px-6 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                    {sp.region}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background studio-grid flex flex-col">
      <Header dict={dict} lang={lang} />
      <main className="flex-1 pt-12 sm:pt-16 pb-24">
        <LegalDocumentShell
          lang={lang}
          docCode="DOC // CCS-PRIVACY-2026"
          version="v2.0"
          effectiveDate={isEs ? "12 de diciembre de 2026" : "December 12, 2026"}
          lastUpdated={isEs ? "12 de diciembre de 2026" : "December 12, 2026"}
          eyebrow={
            isEs
              ? "PRIVACIDAD VERIFICABLE // MARCO CORPORATIVO"
              : "VERIFIABLE PRIVACY // ENTERPRISE FRAMEWORK"
          }
          title={isEs ? "Política de Privacidad" : "Privacy Policy"}
          subtitle={
            isEs
              ? "Documentación técnica y jurídica completa sobre cómo ClearCut Studio protege tus activos locales (0 bytes subidos), tus credenciales cifradas BYOK, tu cuenta opcional y tu facturación."
              : "Comprehensive technical and legal disclosure detailing how ClearCut Studio protects your local assets (0 bytes uploaded), locally encrypted BYOK credentials, optional accounts, and billing data."
          }
          highlights={highlights}
          beforeSections={auditMatrices}
          sections={sections}
          companionLink={{
            href: `/${lang}/terms`,
            label: isEs ? "Términos y Condiciones" : "Terms & Conditions",
            description: isEs
              ? "Consulta las reglas de uso, propiedad intelectual, créditos, suscripciones y política de uso aceptable."
              : "Review service terms, intellectual property, credits, subscriptions, and acceptable use rules.",
          }}
        />
      </main>
      <Footer dict={dict} lang={lang} />
    </div>
  );
}
