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
      ? "Términos y Condiciones — ClearCut Studio"
      : "Terms & Conditions — ClearCut Studio",
    description: isEs
      ? "Términos y condiciones corporativos de ClearCut Studio: uso comercial permitido, propiedad intelectual, BYOK, créditos y suscripciones vía Polar.sh, reembolsos automáticos y política de uso aceptable."
      : "Enterprise-grade Terms & Conditions for ClearCut Studio: commercial usage rights, intellectual property, BYOK, Polar.sh credits & subscriptions, automatic failure refunds, and acceptable use policy.",
    alternates: {
      canonical: `https://ccut.app/${lang}/terms`,
      languages: {
        es: "https://ccut.app/es/terms",
        en: "https://ccut.app/en/terms",
      },
    },
  };
}

export default async function TermsPage({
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
          label: "USO COMERCIAL",
          value: "100% Permitido",
          detail:
            "Todos los archivos exportados en herramientas locales te pertenecen íntegramente y pueden usarse sin marcas de agua ni regalías.",
        },
        {
          label: "CRÉDITOS Y BYOK",
          value: "Híbrido Transparente",
          detail:
            "BYOK sigue siendo gratuito con 0% de comisión; los créditos prepago y Latent Pass (en fase experimental) se gestionan vía Polar.sh.",
        },
        {
          label: "REEMBOLSO AUTOMÁTICO",
          value: "Protección ante Fallos",
          detail:
            "Si un proveedor de IA falla o abortas un lote en modo Créditos, nuestro backend reembolsa los créditos no consumidos automáticamente.",
        },
      ]
    : [
        {
          label: "COMMERCIAL RIGHTS",
          value: "100% Permitted",
          detail:
            "All files exported from local tools belong 100% to you and may be used commercially with zero watermarks or royalties.",
        },
        {
          label: "CREDITS & BYOK",
          value: "Transparent Hybrid",
          detail:
            "BYOK remains free with 0% markup; prepaid credit packs and Latent Pass (experimental preview) are processed via Polar.sh.",
        },
        {
          label: "AUTOMATIC REFUNDS",
          value: "Failure Protection",
          detail:
            "If an upstream AI provider fails or a batch aborts in Credits mode, our server automatically refunds unfulfilled credits.",
        },
      ];

  const sections: LegalSection[] = isEs
    ? [
        {
          id: "aceptacion",
          code: "01",
          title: "Aceptación de los Términos, Elegibilidad y Alcance",
          paragraphs: [
            "Los presentes Términos y Condiciones (en adelante, los \"Términos\") constituyen un acuerdo legalmente vinculante entre tú (ya sea persona física o representante autorizado de una persona moral, en adelante el \"Usuario\") y ClearCut Studio (operado en https://ccut.app, en adelante la \"Plataforma\" o \"ClearCut Studio\").",
            "Al acceder, navegar, instalar la aplicación web progresiva (PWA), crear una cuenta, configurar claves API en modo BYOK, adquirir créditos o utilizar cualquier herramienta de la Plataforma, confirmas que: (a) tienes al menos 13 años de edad (o 16 años en el EEE, o la mayoría de edad legal requerida para contratar servicios de pago en tu jurisdicción); (b) cuentas con capacidad legal para obligarte conforme a estos Términos; y (c) aceptas igualmente nuestra Política de Privacidad.",
          ],
        },
        {
          id: "descripcion-servicio",
          code: "02",
          title: "Descripción y Arquitectura del Servicio",
          paragraphs: [
            "ClearCut Studio ofrece un ecosistema unificado compuesto por tres capas claramente diferenciadas:",
          ],
          bullets: [
            {
              lead: "Suite Local-First (Gratuita de forma permanente):",
              text: "Herramientas de edición, segmentación IA, optimización AVIF/WebP/JPEG, sanitización EXIF, extracción de paletas, encuadre y generación de favicons que se ejecutan exclusivamente en tu navegador mediante WebAssembly, ONNX y Canvas, sin cuenta obligatoria ni subida de archivos.",
            },
            {
              lead: "Studio Lab (Módulos en QA y expansión):",
              text: "Herramientas en desarrollo o evaluación previa marcadas como \"Pronto\", cuyas especificaciones técnicas pueden evolucionar antes de su activación general.",
            },
            {
              lead: "Latent — Cloud AI Hub (Opt-in):",
              text: "Espacio multimodal para generación y edición de imagen, video y audio mediante modelos de terceros, disponible gratuitamente en modo BYOK (trayendo tus propias claves API) o de forma opcional mediante Créditos gestionados / Latent Pass (actualmente en fase experimental).",
            },
          ],
        },
        {
          id: "cuentas-seguridad",
          code: "03",
          title: "Cuentas de Usuario, Inicio de Sesión OAuth y Seguridad",
          paragraphs: [
            "No necesitas crear una cuenta para utilizar las herramientas locales ni Latent en modo BYOK. Si decides registrar una cuenta (mediante correo y contraseña o mediante Google, Microsoft o GitHub OAuth) para gestionar créditos o suscripciones, te comprometes a proporcionar información veraz y actualizada.",
            "Eres el único responsable de salvaguardar la confidencialidad de tus credenciales, de tu dispositivo y de toda actividad realizada bajo tu sesión. Debes notificarnos de inmediato a support@ccut.app si sospechas acceso no autorizado. ClearCut Studio no será responsable por pérdidas derivadas del uso indebido de tus credenciales por negligencia del Usuario.",
          ],
        },
        {
          id: "byok",
          code: "04",
          title: "Modo BYOK (Bring Your Own Key) y Claves de Terceros",
          paragraphs: [
            "En modo BYOK, utilizas tus propias claves API contratadas directamente con proveedores externos (Google AI Studio, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI, ElevenLabs o endpoints personalizados OpenAI-compatible). ClearCut Studio cobra un 0% de comisión sobre el uso en modo BYOK.",
            "Eres exclusivamente responsable de los cargos, límites de cuota, facturación y cumplimiento de los términos de servicio de cada proveedor de IA vinculado a tu bóveda local cifrada (AES-256-GCM). Si olvidas la contraseña maestra de tu bóveda local, ClearCut Studio no puede recuperarla debido a su arquitectura de cifrado en cliente; únicamente podrás restablecer la bóveda localmente y volver a ingresar tus claves.",
          ],
        },
        {
          id: "creditos-suscripciones",
          code: "05",
          title: "Créditos, Suscripciones, Precios y Polar.sh (Merchant of Record)",
          paragraphs: [
            "ClearCut Studio ofrece de forma opcional paquetes de créditos prepago de pago único (sin fecha de vencimiento mientras tu cuenta permanezca activa) y una suscripción mensual opcional (Latent Pass) que acredita créditos cada ciclo de facturación. La unidad de referencia base equivale a 1 crédito = $0.01 USD (500 créditos por $5 USD en el paquete inicial).",
            "Todas las transacciones comerciales son procesadas por Polar Software Inc. (Polar.sh) en calidad de Merchant of Record. Polar.sh gestiona el cobro, los impuestos indirectos (IVA/VAT/Sales Tax), la emisión de comprobantes fiscales y el portal de autogestión de suscripciones. Puedes cancelar tu suscripción en cualquier momento desde tu panel de Cuenta (Administrar suscripción); la cancelación surtirá efecto al cierre del periodo ya pagado sin penalizaciones.",
          ],
          bullets: [
            {
              lead: "Naturaleza de los créditos:",
              text: "Los créditos constituyen una licencia limitada de consumo dentro de la Plataforma; no representan dinero electrónico, valor monetario canjeable por efectivo, ni son transferibles entre cuentas.",
            },
            {
              lead: "Ajustes de tarifas por modelo:",
              text: "Dado que los costos mayoristas de los proveedores de IA pueden variar, ClearCut Studio se reserva el derecho de ajustar el costo en créditos por generación de modelos específicos, informándolo de forma transparente antes de cada ejecución.",
            },
          ],
          callout: {
            tone: "warning",
            title: "Aviso de Fase Experimental del Sistema de Créditos",
            body: "Mientras el sistema de Créditos figure marcado como Experimental / Próximamente, las compras se encuentran pausadas para proteger a los usuarios hasta completar la activación total de los proveedores en la nube. Durante esta etapa, todas las herramientas locales y el modo BYOK permanecen 100% operativos y gratuitos.",
          },
        },
        {
          id: "reembolsos",
          code: "06",
          title: "Política de Reembolsos y Reembolso Automático de Créditos",
          paragraphs: [
            "ClearCut Studio incorpora un mecanismo de protección automática en backend: cuando ejecutas una generación en modo Créditos, el costo se debita de manera atómica al iniciar la solicitud; si el proveedor externo de IA rechaza la solicitud, devuelve un error técnico o un lote de imágenes se completa solo parcialmente, nuestro servidor acredita automáticamente un reembolso proporcional o total en tu libro mayor de créditos.",
            "Respecto a compras monetarias procesadas mediante Polar.sh: (a) los paquetes de créditos completamente sin utilizar pueden solicitar reembolso dentro de los primeros 7 días naturales posteriores a la compra escribiendo a support@ccut.app; (b) una vez consumidos los créditos en generaciones completadas, no proceden reembolsos monetarios salvo defecto técnico atribuible a la Plataforma o exigencia imperativa de las leyes de protección al consumidor aplicables en tu jurisdicción.",
          ],
        },
        {
          id: "propiedad-usuario",
          code: "07",
          title: "Propiedad Intelectual de tus Archivos, Prompts y Resultados",
          paragraphs: [
            "Conservas el 100% de la titularidad, derechos de autor y derechos de explotación comercial sobre todas las fotografías, gráficos, documentos y archivos que proceses en nuestras herramientas locales. ClearCut Studio no reclama ni adquiere licencia alguna sobre tus archivos locales.",
            "En el caso de activos generados mediante Latent (imagen, video o audio), ClearCut Studio no reclama propiedad sobre tus prompts ni sobre los resultados generados, cediéndote en la máxima medida permitida por la ley cualquier derecho que pudiera correspondernos. No obstante, reconoces que la titularidad, derechos comerciales y registrabilidad de obras generadas por IA están sujetos también a los términos del proveedor de IA seleccionado y a la legislación vigente de derechos de autor en tu país.",
          ],
        },
        {
          id: "propiedad-plataforma",
          code: "08",
          title: "Propiedad Intelectual de ClearCut Studio y Licencia del Código",
          paragraphs: [
            "La marca ClearCut Studio, el dominio ccut.app, los logotipos, el diseño visual (Optical Atelier), la interfaz de usuario, textos editoriales, arquitectura y código fuente están protegidos por leyes de propiedad intelectual y derechos de autor.",
            "El código fuente de la Plataforma está disponible en https://github.com/fabianhermar/clearcut-studio bajo la GNU Affero General Public License v3.0. Puedes usarlo, modificarlo y distribuirlo, también con fines comerciales, siempre que cumplas esa licencia, incluida la obligación de publicar el código de tus versiones modificadas cuando las distribuyas u ofrezcas a través de una red. La licencia no concede derechos sobre la marca ClearCut Studio, sus logotipos ni el dominio ccut.app.",
          ],
        },
        {
          id: "uso-aceptable",
          code: "09",
          title: "Política de Uso Aceptable (AUP) y Conductas Prohibidas",
          paragraphs: [
            "Para proteger a la comunidad, la legalidad internacional y nuestra relación con procesadores de pago (Polar.sh / Stripe) e infraestructura cloud, queda estrictamente prohibido utilizar la Plataforma —y en particular el modo Créditos de Latent— para:",
          ],
          bullets: [
            {
              lead: "Contenido ilegal o dañino:",
              text: "Generar, editar o distribuir material de abuso o explotación sexual infantil (CSAM), contenido terrorista, incitación a la violencia extrema, autolesiones o actividades ilícitas.",
            },
            {
              lead: "Deepfakes no consensuados y contenido sexual explícito (NSFW):",
              text: "Crear imágenes o videos íntimos, pornográficos o sexualmente explícitos, o suplantar la identidad o voz de personas reales sin su consentimiento expreso.",
            },
            {
              lead: "Infracción de derechos de terceros:",
              text: "Procesar o generar material que infrinja derechos de autor, marcas registradas, secretos industriales o derechos de privacidad/imagen de terceros sin autorización.",
            },
            {
              lead: "Abuso técnico y evasión de controles:",
              text: "Intentar evadir el sistema de débito de créditos, realizar ingeniería inversa de endpoints autenticados, automatizar scraping abusivo, lanzar ataques de denegación de servicio (DDoS) o eludir filtros de seguridad de proveedores de IA.",
            },
          ],
        },
        {
          id: "terceros",
          code: "10",
          title: "Servicios de Terceros y Proveedores Externos de IA",
          paragraphs: [
            "Latent y las integraciones opcionales (Google Drive, Supabase, Polar.sh, Google Gemini, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI y ElevenLabs) dependen de infraestructuras y APIs operadas por terceros independientes. ClearCut Studio no controla ni garantiza la disponibilidad ininterrumpida, tiempos de respuesta, políticas de moderación ni exactitud de los resultados de dichos proveedores externos.",
          ],
        },
        {
          id: "funciones-experimentales",
          code: "11",
          title: "Funciones Experimentales, Studio Lab y Modificaciones",
          paragraphs: [
            "Podemos lanzar, actualizar, suspender o retirar módulos experimentales (incluidos aquellos etiquetados como Studio Lab, Beta o Experimental) con el objetivo de mejorar rendimiento, seguridad o compatibilidad. Cuando una modificación afecte de forma sustancial a suscripciones activas de pago, procuraremos notificar con antelación razonable a los usuarios afectados.",
          ],
        },
        {
          id: "garantias",
          code: "12",
          title: "Exclusión de Garantías",
          paragraphs: [
            "EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY APLICABLE, LA PLATAFORMA Y TODAS SUS HERRAMIENTAS SE PROPORCIONAN \"TAL CUAL\" (\"AS IS\") Y \"SEGÚN DISPONIBILIDAD\" (\"AS AVAILABLE\"), SIN GARANTÍAS EXPRESAS, IMPLÍCITAS O LEGALES DE NINGÚN TIPO, INCLUYENDO GARANTÍAS DE COMERCIABILIDAD, IDONEIDAD PARA UN PROPÓSITO PARTICULAR, EXACTITUD DE MODELOS DE IA O AUSENCIA DE INTERRUPCIONES.",
            "Los algoritmos de segmentación local (ONNX) y los modelos generativos de IA pueden cometer imprecisiones o artefactos visuales; el Usuario es responsable de revisar y validar todos los archivos antes de su publicación o uso en producción.",
          ],
        },
        {
          id: "limitacion-responsabilidad",
          code: "13",
          title: "Limitación de Responsabilidad",
          paragraphs: [
            "EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEGISLACIÓN APLICABLE, CLEARCUT STUDIO, SU TITULAR Y COLABORADORES NO SERÁN RESPONSABLES POR DAÑOS INDIRECTOS, INCIDENTALES, ESPECIALES, CONSECUENTES O PUNITIVOS, INCLUYENDO PÉRDIDA DE BENEFICIOS, PÉRDIDA DE DATOS, INTERRUPCIÓN DE NEGOCIO O DAÑO REPUTACIONAL DERIVADOS DEL USO O IMPOSIBILIDAD DE USO DE LA PLATAFORMA.",
            "En cualquier caso, la responsabilidad total acumulada de ClearCut Studio frente a ti por cualquier reclamación relacionada con el Servicio se limitará al mayor de: (a) el importe total que hayas pagado efectivamente a ClearCut Studio durante los seis (6) meses inmediatamente anteriores al evento que dio origen a la reclamación, o (b) cien dólares estadounidenses ($100 USD). Algunas jurisdicciones no permiten ciertas exclusiones, por lo que estas limitaciones aplicarán en la mayor medida permitida por tu ley local.",
          ],
        },
        {
          id: "indemnizacion",
          code: "14",
          title: "Indemnización",
          paragraphs: [
            "Aceptas defender, indemnizar y mantener indemne a ClearCut Studio, su operador y afiliados frente a cualquier reclamación, demanda, daño, sanción o gasto razonable (incluidos honorarios legales) derivados de: (i) el contenido, imágenes o prompts que proceses o generes mediante la Plataforma; (ii) el incumplimiento de estos Términos o de la Política de Uso Aceptable; o (iii) la infracción de derechos de propiedad intelectual o privacidad de terceros.",
          ],
        },
        {
          id: "terminacion-ley",
          code: "15",
          title: "Suspensión, Terminación, Ley Aplicable y Contacto Legal",
          paragraphs: [
            "Nos reservamos el derecho de suspender o cancelar de inmediato el acceso a cuentas o al modo Créditos si detectamos violaciones graves de la Política de Uso Aceptable, fraude de pagos, contracargos abusivos o ataques técnicos contra la Plataforma. Puedes dejar de utilizar el Servicio o solicitar la baja de tu cuenta en cualquier momento.",
            "Estos Términos se regirán e interpretarán de conformidad con las leyes aplicables en los Estados Unidos Mexicanos, sin perjuicio de las disposiciones imperativas de protección al consumidor que resulten aplicables en tu país de residencia. Antes de iniciar cualquier acción formal, las partes procurarán resolver de buena fe cualquier controversia mediante contacto directo en support@ccut.app. Si alguna cláusula se declarase inválida o inaplicable, el resto de los Términos conservará plena validez y vigencia.",
          ],
        },
      ]
    : [
        {
          id: "acceptance",
          code: "01",
          title: "Acceptance of Terms, Eligibility & Scope",
          paragraphs: [
            "These Terms & Conditions (\"Terms\") constitute a legally binding agreement between you (individually or as an authorized representative of an organization, \"User\") and ClearCut Studio (operated at https://ccut.app, the \"Platform\" or \"ClearCut Studio\").",
            "By accessing, browsing, installing the Progressive Web App (PWA), creating an account, configuring BYOK API keys, purchasing credits, or using any tool on the Platform, you represent that: (a) you are at least 13 years old (or 16 in the EEA, or the age of majority required to enter paid agreements in your jurisdiction); (b) you have legal capacity to bind yourself or your organization; and (c) you have read and accepted our Privacy Policy.",
          ],
        },
        {
          id: "service-description",
          code: "02",
          title: "Description & Architecture of the Service",
          paragraphs: [
            "ClearCut Studio provides a unified creative and engineering studio organized into three transparent layers:",
          ],
          bullets: [
            {
              lead: "Local-First Suite (Permanently Free):",
              text: "Image editing, neural background removal, AVIF/WebP/JPEG optimization, EXIF forensic stripping, color extraction, framing, and favicon bundling tools executing strictly inside your browser via WebAssembly, ONNX, and Canvas with no required account or file uploads.",
            },
            {
              lead: "Studio Lab (QA & Upcoming Modules):",
              text: "Modules under active development or staged QA (marked \"Soon\"), whose specifications may evolve prior to general availability.",
            },
            {
              lead: "Latent — Cloud AI Hub (Opt-in):",
              text: "Multimodal workspace for third-party AI image, video, and audio generation, available for free via BYOK (Bring Your Own Key) or optionally via Managed Credits / Latent Pass (currently in experimental preview).",
            },
          ],
        },
        {
          id: "accounts",
          code: "03",
          title: "User Accounts, OAuth Sign-In & Account Security",
          paragraphs: [
            "No account is required to use local tools or Latent in BYOK mode. If you choose to create an account (via email/password or Google, Microsoft, or GitHub OAuth) to manage credits or subscriptions, you agree to provide accurate and current information.",
            "You are solely responsible for safeguarding your account credentials, device security, and all activities occurring under your session. Notify support@ccut.app promptly upon suspecting unauthorized access. ClearCut Studio is not liable for losses arising from unauthorized account use resulting from your failure to protect your credentials.",
          ],
        },
        {
          id: "byok",
          code: "04",
          title: "Bring Your Own Key (BYOK) & Third-Party Provider Terms",
          paragraphs: [
            "In BYOK mode, you supply your own API keys obtained directly from external AI providers (Google AI Studio, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI, ElevenLabs, or custom OpenAI-compatible endpoints). ClearCut Studio charges 0% markup on BYOK execution.",
            "You remain solely responsible for usage charges, rate limits, billing, and compliance with the terms of service of each upstream AI provider configured in your locally encrypted vault (AES-256-GCM). Because vault encryption is strictly client-side, ClearCut Studio cannot recover a forgotten vault passphrase; you may only reset the local vault and re-enter your keys.",
          ],
        },
        {
          id: "credits-subscriptions",
          code: "05",
          title: "Credits, Subscriptions, Pricing & Polar.sh (Merchant of Record)",
          paragraphs: [
            "ClearCut Studio optionally offers one-time prepaid credit packs (which never expire while your account remains active) and an optional monthly subscription (Latent Pass) that grants monthly credits upon each billing cycle. The base reference unit is 1 credit = $0.01 USD (500 credits for $5 USD in the Starter Pack).",
            "All commercial payments are processed by Polar Software Inc. (Polar.sh) acting as Merchant of Record. Polar.sh handles payment collection, applicable global indirect taxes (VAT, GST, Sales Tax), tax receipts, and the self-service Customer Portal. You may cancel a subscription at any time via your Account dashboard (Manage subscription); cancellation takes effect at the end of the current paid period with no penalties.",
          ],
          bullets: [
            {
              lead: "Nature of Credits:",
              text: "Credits represent a limited consumption license within the Platform; they are not electronic money, hold no cash redemption value, and cannot be transferred between accounts.",
            },
            {
              lead: "Model Rate Adjustments:",
              text: "Because upstream AI provider pricing fluctuates, ClearCut Studio reserves the right to adjust per-generation credit costs, displaying applicable rates transparently prior to execution.",
            },
          ],
          callout: {
            tone: "warning",
            title: "Experimental Credits Preview Notice",
            body: "While the Credits system is marked Experimental / Coming Soon, public purchases remain paused to protect users until all managed cloud providers are fully funded and live. During this period, all local tools and BYOK mode remain 100% available and free.",
          },
        },
        {
          id: "refunds",
          code: "06",
          title: "Refund Policy & Automatic Generation Failure Refunds",
          paragraphs: [
            "ClearCut Studio enforces an automated backend protection ledger: when you start a generation in Credits mode, the estimated cost is atomically debited; if the upstream AI provider rejects the request, fails with a technical error, or an image batch completes only partially, our server automatically credits a full or proportional refund back to your ledger.",
            "For monetary purchases processed via Polar.sh: (a) completely unused credit packs are eligible for a refund within 7 calendar days of purchase by emailing support@ccut.app; (b) once credits are consumed in completed generations, purchases are non-refundable except in cases of verifiable platform malfunction or where mandatory consumer protection laws in your jurisdiction require otherwise.",
          ],
        },
        {
          id: "user-ip",
          code: "07",
          title: "Intellectual Property — Your Files, Prompts & Outputs",
          paragraphs: [
            "You retain 100% ownership, copyright, and commercial usage rights over all photographs, graphics, documents, and assets processed through our local tools. ClearCut Studio claims no license or rights over your local files.",
            "For assets generated through Latent (image, video, or audio), ClearCut Studio claims no ownership over your prompts or generated outputs and assigns to you, to the fullest extent permitted by law, any rights we might hold in those outputs. You acknowledge that commercial rights and copyrightability of AI-generated works are also subject to the selected AI provider's terms and applicable copyright law in your jurisdiction.",
          ],
        },
        {
          id: "platform-ip",
          code: "08",
          title: "ClearCut Studio Platform IP & Source Code License",
          paragraphs: [
            "The ClearCut Studio brand, ccut.app domain, logos, Optical Atelier design system, UI components, editorial copy, and architecture are protected by copyright and trademark laws.",
            "The source code of the Platform is available at https://github.com/fabianhermar/clearcut-studio under the GNU Affero General Public License v3.0. You may use, modify, and distribute it, including commercially, as long as you comply with that license, including the duty to publish the source of your modified versions when you distribute them or offer them over a network. The license grants no rights to the ClearCut Studio brand, its logos, or the ccut.app domain.",
          ],
        },
        {
          id: "acceptable-use",
          code: "09",
          title: "Acceptable Use Policy (AUP) & Prohibited Conduct",
          paragraphs: [
            "To protect users, legal compliance, and our standing with payment processors (Polar.sh / Stripe) and cloud infrastructure providers, you are strictly prohibited from using the Platform—especially Latent Managed Credits—to:",
          ],
          bullets: [
            {
              lead: "Illegal or Harmful Content:",
              text: "Generate, edit, or distribute Child Sexual Abuse Material (CSAM), terrorist content, incitement to violence, self-harm material, or unlawful content.",
            },
            {
              lead: "Non-Consensual Deepfakes & Explicit NSFW Content:",
              text: "Produce sexually explicit/pornographic imagery or video, or impersonate real individuals' likeness or voice without explicit consent.",
            },
            {
              lead: "Third-Party Rights Infringement:",
              text: "Process or generate content that infringes copyrights, trademarks, trade secrets, or publicity/privacy rights without authorization.",
            },
            {
              lead: "Technical Abuse & Security Circumvention:",
              text: "Attempt to bypass atomic credit debits, reverse-engineer authenticated endpoints, conduct abusive scraping, launch DDoS attacks, or circumvent upstream AI safety filters.",
            },
          ],
        },
        {
          id: "third-party",
          code: "10",
          title: "Third-Party Services & Upstream AI Providers",
          paragraphs: [
            "Latent and optional integrations (Google Drive, Supabase, Polar.sh, Google Gemini, OpenAI, xAI, Black Forest Labs, Fal.ai, Stability AI, and ElevenLabs) rely on independent third-party infrastructure. ClearCut Studio does not control or warrant the uptime, latency, safety filtering, or output accuracy of external providers.",
          ],
        },
        {
          id: "experimental",
          code: "11",
          title: "Experimental Features, Studio Lab & Service Modifications",
          paragraphs: [
            "We may introduce, modify, suspend, or retire experimental modules (including Studio Lab, Beta, or Experimental features) to improve security, performance, or compatibility. Where a material modification impacts active paid subscriptions, we will make reasonable efforts to provide advance notice.",
          ],
        },
        {
          id: "disclaimers",
          code: "12",
          title: "Disclaimer of Warranties",
          paragraphs: [
            "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE PLATFORM AND ALL TOOLS ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE,\" WITHOUT WARRANTIES OF ANY KIND, EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AI OUTPUT ACCURACY, OR UNINTERRUPTED AVAILABILITY.",
            "Local neural segmentation (ONNX) and generative AI models may produce visual artifacts or inaccuracies; you are solely responsible for reviewing and validating exported assets prior to publication or production use.",
          ],
        },
        {
          id: "liability",
          code: "13",
          title: "Limitation of Liability",
          paragraphs: [
            "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, CLEARCUT STUDIO, ITS OPERATOR, AND CONTRIBUTORS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA LOSS, BUSINESS INTERRUPTION, OR REPUTATIONAL HARM ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE PLATFORM.",
            "In all events, ClearCut Studio's aggregate cumulative liability for any claim arising from the Service shall not exceed the greater of: (a) the total fees actually paid by you to ClearCut Studio during the six (6) months immediately preceding the event giving rise to the claim, or (b) one hundred U.S. dollars ($100 USD). Some jurisdictions do not allow certain exclusions, so these limits apply to the fullest extent permitted by local law.",
          ],
        },
        {
          id: "indemnification",
          code: "14",
          title: "Indemnification",
          paragraphs: [
            "You agree to defend, indemnify, and hold harmless ClearCut Studio, its operator, and affiliates from and against any third-party claims, damages, penalties, and reasonable legal fees arising from: (i) your uploaded files, prompts, or generated outputs; (ii) your breach of these Terms or the Acceptable Use Policy; or (iii) your violation of any third-party intellectual property or privacy rights.",
          ],
        },
        {
          id: "termination-law",
          code: "15",
          title: "Suspension, Termination, Governing Law & Legal Contact",
          paragraphs: [
            "We reserve the right to immediately suspend or terminate accounts or Credits access upon detecting material violations of the Acceptable Use Policy, payment fraud, abusive chargebacks, or technical attacks against the Platform. You may stop using the Service or request account closure at any time.",
            "These Terms are governed by and construed in accordance with the applicable laws of Mexico, without prejudice to mandatory consumer protection laws applicable in your jurisdiction of residence. Prior to initiating formal proceedings, the parties agree to seek good-faith informal resolution via support@ccut.app. If any provision is held unenforceable, the remaining provisions shall remain in full force and effect.",
          ],
        },
      ];

  return (
    <div className="min-h-screen bg-background studio-grid flex flex-col">
      <Header dict={dict} lang={lang} />
      <main className="flex-1 pt-12 sm:pt-16 pb-24">
        <LegalDocumentShell
          lang={lang}
          docCode="DOC // CCS-TERMS-2026"
          version="v2.0"
          effectiveDate={isEs ? "28 de diciembre de 2026" : "December 28, 2026"}
          lastUpdated={isEs ? "12 de diciembre de 2026" : "December 12, 2026"}
          eyebrow={
            isEs
              ? "MARCO CONTRACTUAL // CONDICIONES CORPORATIVAS"
              : "CONTRACTUAL FRAMEWORK // ENTERPRISE TERMS"
          }
          title={isEs ? "Términos y Condiciones" : "Terms & Conditions"}
          subtitle={
            isEs
              ? "Acuerdo legal completo que regula el uso de la suite local-first, cuentas de usuario, modo BYOK, créditos y suscripciones vía Polar.sh, propiedad intelectual y política de uso aceptable."
              : "Comprehensive legal agreement governing use of the local-first studio, optional user accounts, BYOK mode, Polar.sh credits & subscriptions, intellectual property, and acceptable use."
          }
          highlights={highlights}
          sections={sections}
          companionLink={{
            href: `/${lang}/privacy`,
            label: isEs ? "Política de Privacidad" : "Privacy Policy",
            description: isEs
              ? "Revisa la matriz de ejecución local (0 bytes), el registro de subencargados y tus derechos de datos."
              : "Review our local-first runtime matrix (0 bytes), sub-processor registry, and data privacy rights.",
          }}
        />
      </main>
      <Footer dict={dict} lang={lang} />
    </div>
  );
}
