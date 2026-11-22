import { same } from "@/i18n/config";
import type { CaseStudy } from "@/types";

const GITHUB = "https://github.com/SebastianGallego02";
const GROCERY_ADR = `${GITHUB}/grocery-list-app/blob/master/docs/adr`;

/**
 * Case studies for the featured projects, in display order. Every fact here comes
 * from the project's repository (README, docs, ADRs or code).
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "grocery-list",
    facts: [
      {
        value: "222",
        label: {
          en: "automated tests across backend and frontend",
          es: "pruebas automatizadas entre backend y frontend",
        },
      },
      {
        value: "8",
        label: { en: "architecture decision records", es: "registros de decisiones de arquitectura" },
      },
      {
        value: "9",
        label: {
          en: "user stories traced to endpoints and tests",
          es: "historias de usuario trazadas a endpoints y pruebas",
        },
      },
      {
        value: "4",
        label: {
          en: "backend layers with inward dependencies",
          es: "capas de backend con dependencias hacia dentro",
        },
      },
    ],
    challenge: {
      en: [
        "A private grocery list sounds simple, but this one was built to be judged on architecture, code quality and testability. Users register, log in, add and remove products and tag them as in the basket, and nobody may ever see or change another user's list.",
        "That meant real business rules (ownership, one product name per user, input limits) that had to be testable without HTTP or a database. It also meant a UI that feels instant while shopping on a phone, works with a keyboard and a screen reader, and stays correct when the network fails.",
      ],
      es: [
        "Una lista de compras privada parece sencilla, pero esta se construyó para ser evaluada por su arquitectura, la calidad del código y su capacidad de prueba. Los usuarios se registran, inician sesión, añaden y eliminan productos y los marcan como «en la canasta», y nadie puede ver ni modificar la lista de otro usuario.",
        "Eso implicaba reglas de negocio reales (propiedad de los datos, un nombre de producto por usuario, límites de entrada) que debían poder probarse sin HTTP ni base de datos. También implicaba una interfaz que se sintiera instantánea al comprar desde el móvil, que funcionara con teclado y lector de pantalla y que siguiera siendo correcta cuando falla la red.",
      ],
    },
    approach: {
      en: [
        "An ASP.NET Core API on .NET 10 with a pragmatic Clean Architecture, and a React 19 + TypeScript single-page app. Both live in one repository, and an OpenAPI 3.1 contract is the only coupling between them.",
        "Ownership always comes from the JWT, never from the request: every query filters by owner, and another user's item returns 404, exactly like an id that does not exist. Expected errors are values (a Result type) that the API turns into RFC 9457 ProblemDetails with stable error codes.",
        "On the frontend, a single view-model hook owns the list. Tagging an item updates the UI optimistically and rolls back on failure, the active view lives in the URL, and focus is moved explicitly after each change.",
      ],
      es: [
        "Una API en ASP.NET Core sobre .NET 10 con una Clean Architecture pragmática, y una SPA en React 19 + TypeScript. Ambas viven en un solo repositorio, y un contrato OpenAPI 3.1 es el único acoplamiento entre ellas.",
        "La propiedad de los datos siempre sale del JWT, nunca de la petición: cada consulta filtra por dueño, y un producto de otro usuario devuelve 404, igual que un id que no existe. Los errores esperados son valores (un tipo Result) que la API convierte en ProblemDetails (RFC 9457) con códigos de error estables.",
        "En el frontend, un único hook de view-model es dueño de la lista. Marcar un producto actualiza la interfaz de forma optimista y la revierte si falla, la vista activa vive en la URL y el foco se mueve de forma explícita después de cada cambio.",
      ],
    },
    architecture: {
      steps: [
        {
          name: "React SPA",
          detail: {
            en: "Feature folders, a view-model hook, no global state library",
            es: "Carpetas por funcionalidad, un hook de view-model, sin librería de estado global",
          },
          via: same("REST/JSON + Bearer JWT"),
        },
        {
          name: "API",
          detail: {
            en: "Controllers, authentication, ProblemDetails; the composition root",
            es: "Controladores, autenticación, ProblemDetails; la raíz de composición",
          },
        },
        {
          name: "Application",
          detail: {
            en: "One service per feature, the Result type and the ports",
            es: "Un servicio por funcionalidad, el tipo Result y los puertos",
          },
        },
        {
          name: "Infrastructure",
          detail: {
            en: "EF Core repositories, JWT, PBKDF2 password hashing",
            es: "Repositorios con EF Core, JWT, hash de contraseñas con PBKDF2",
          },
        },
        {
          name: "SQL Server",
          detail: { en: "Schema managed with EF Core migrations", es: "Esquema gestionado con migraciones de EF Core" },
        },
      ],
      notes: {
        en: [
          "Dependencies point inward: the Domain has none, and only the API project references Infrastructure.",
          "No MediatR, CQRS, AutoMapper or generic repository, so a request reads top to bottom: controller → service → repository.",
          "Expected errors travel as values; a global exception handler covers only the unexpected.",
        ],
        es: [
          "Las dependencias apuntan hacia dentro: el Dominio no tiene ninguna y solo el proyecto de la API referencia a Infraestructura.",
          "Sin MediatR, CQRS, AutoMapper ni repositorio genérico, así que una petición se lee de arriba abajo: controlador → servicio → repositorio.",
          "Los errores esperados viajan como valores; un manejador global de excepciones cubre solo lo inesperado.",
        ],
      },
    },
    decisions: [
      {
        title: { en: "Pragmatic Clean Architecture", es: "Clean Architecture pragmática" },
        decision: {
          en: "Four projects with dependencies pointing inward, but no MediatR, CQRS, AutoMapper or generic repository. Controllers call services directly.",
          es: "Cuatro proyectos con dependencias hacia dentro, pero sin MediatR, CQRS, AutoMapper ni repositorio genérico. Los controladores llaman directamente a los servicios.",
        },
        tradeoff: {
          en: "At this size those patterns add indirection without solving a real problem. Business rules stay unit-testable with fakes, and a new use case is one service method plus one controller action.",
          es: "A este tamaño, esos patrones añaden indirección sin resolver un problema real. Las reglas de negocio siguen siendo testeables con fakes, y un caso de uso nuevo es un método de servicio y una acción de controlador.",
        },
        source: `${GROCERY_ADR}/0001-pragmatic-clean-architecture.md`,
      },
      {
        title: { en: "Result pattern for expected errors", es: "Patrón Result para los errores esperados" },
        decision: {
          en: "Invalid input, a taken username or a foreign item are returned as Result values from one error catalogue, and mapped in a single place to ProblemDetails with a stable code. Exceptions are kept for the unexpected.",
          es: "Una entrada inválida, un usuario ya registrado o un producto ajeno se devuelven como valores Result desde un único catálogo de errores, y se traducen en un solo lugar a ProblemDetails con un código estable. Las excepciones quedan para lo inesperado.",
        },
        tradeoff: {
          en: "Every outcome is visible in method signatures and clients get machine-readable codes. The cost: one error per response, because validation stops at the first failing rule.",
          es: "Cada resultado posible queda visible en la firma de los métodos y los clientes reciben códigos legibles por máquina. El coste: un error por respuesta, porque la validación se detiene en la primera regla que falla.",
        },
        source: `${GROCERY_ADR}/0005-result-pattern-over-exceptions.md`,
      },
      {
        title: { en: "Stateless JWT, client-side logout", es: "JWT sin estado y cierre de sesión en el cliente" },
        decision: {
          en: "HS256 tokens sent explicitly as a Bearer header (no cookie, so no CSRF surface), with an authenticated-by-default policy on every endpoint. Logging out deletes the token in the browser.",
          es: "Tokens HS256 enviados explícitamente en la cabecera Bearer (sin cookie, así que sin superficie CSRF), con una política que exige autenticación por defecto en cada endpoint. Cerrar sesión borra el token en el navegador.",
        },
        tradeoff: {
          en: "Any API instance can validate any token, with no session store. But there is no revocation: a token stays valid until it expires (60 minutes). Refresh tokens and a deny-list are documented as future work.",
          es: "Cualquier instancia de la API puede validar cualquier token, sin almacén de sesiones. Pero no hay revocación: un token sigue siendo válido hasta que expira (60 minutos). Los refresh tokens y una lista de bloqueo están documentados como trabajo futuro.",
        },
        source: `${GROCERY_ADR}/0003-jwt-bearer-and-client-side-logout.md`,
      },
      {
        title: { en: "The basket as a sub-resource", es: "La canasta como sub-recurso" },
        decision: {
          en: "PUT and DELETE on /grocery-items/{id}/basket, instead of a toggle endpoint or a generic PATCH.",
          es: "PUT y DELETE sobre /grocery-items/{id}/basket, en lugar de un endpoint de tipo toggle o un PATCH genérico.",
        },
        tradeoff: {
          en: "Both operations are idempotent, so retries on a flaky mobile connection and double taps are harmless, which matters for an optimistic UI. Some developers expect PATCH, so the convention is documented in the API reference.",
          es: "Las dos operaciones son idempotentes, así que los reintentos con mala conexión móvil y los dobles toques no hacen daño, algo clave en una interfaz optimista. Hay quien espera un PATCH, por eso la convención está documentada en la referencia de la API.",
        },
        source: `${GROCERY_ADR}/0007-basket-as-sub-resource.md`,
      },
      {
        title: { en: "Pinning vulnerable transitive packages", es: "Fijar dependencias transitivas vulnerables" },
        decision: {
          en: "The vulnerability check flagged System.Security.Cryptography.Pkcs, which arrives indirectly through EF Core's SQL Server provider. The patched version is referenced directly, and only packages with a known advisory are pinned.",
          es: "El análisis de vulnerabilidades detectó System.Security.Cryptography.Pkcs, que llega de forma indirecta a través del proveedor de SQL Server de EF Core. Se referencia directamente la versión corregida, y solo se fijan los paquetes con un aviso de seguridad conocido.",
        },
        tradeoff: {
          en: "The report is clean, but each pin has to be removed once the upstream package ships the fix, or it will hide future updates. A comment in the project file records when.",
          es: "El informe queda limpio, pero cada versión fijada debe retirarse cuando el paquete de origen incluya la corrección, o tapará futuras actualizaciones. Un comentario en el archivo del proyecto indica cuándo.",
        },
        source: `${GROCERY_ADR}/0008-pin-vulnerable-transitive-dependencies.md`,
      },
    ],
    quality: {
      en: [
        "127 unit tests for the domain, the services (with fakes), JWT and password hashing.",
        "54 integration tests that drive the real HTTP pipeline against SQL Server 2022, started by Testcontainers.",
        "41 frontend tests with Vitest and Testing Library.",
        "CI on every push and pull request: the backend builds with warnings as errors, and the pipeline fails on any vulnerable package, including transitive ones.",
        "Accessibility: labelled controls, visible focus, 44px touch targets, the WAI-ARIA tabs pattern and screen-reader announcements when items move.",
        "Security details: PBKDF2 hashing, and the same response and timing for an unknown username as for a wrong password.",
      ],
      es: [
        "127 pruebas unitarias del dominio, los servicios (con fakes), el JWT y el hash de contraseñas.",
        "54 pruebas de integración que recorren el pipeline HTTP real contra SQL Server 2022, levantado con Testcontainers.",
        "41 pruebas de frontend con Vitest y Testing Library.",
        "CI en cada push y pull request: el backend compila con los warnings como errores, y el pipeline falla ante cualquier paquete vulnerable, también los transitivos.",
        "Accesibilidad: controles con etiqueta, foco visible, áreas táctiles de 44px, el patrón de pestañas de WAI-ARIA y anuncios para lectores de pantalla cuando un producto cambia de lista.",
        "Detalles de seguridad: hash PBKDF2, y la misma respuesta y el mismo tiempo para un usuario inexistente que para una contraseña incorrecta.",
      ],
    },
    nextSteps: {
      en: [
        "Rotating refresh tokens and token revocation.",
        "Rate limiting and lockout on the login endpoints.",
        "Generate the frontend types from the OpenAPI document in CI, instead of mirroring them by hand.",
        "Playwright end-to-end tests against the running stack.",
        "Deploy to Azure with OpenTelemetry; the deployment is already designed in the architecture docs.",
      ],
      es: [
        "Refresh tokens rotativos y revocación de tokens.",
        "Límite de peticiones y bloqueo temporal en los endpoints de login.",
        "Generar los tipos del frontend desde el documento OpenAPI en el CI, en lugar de replicarlos a mano.",
        "Pruebas end-to-end con Playwright contra la aplicación en ejecución.",
        "Desplegar en Azure con OpenTelemetry; el despliegue ya está diseñado en la documentación de arquitectura.",
      ],
    },
  },
  {
    slug: "ai-sales-assistant",
    facts: [
      {
        value: "2",
        label: {
          en: "tools the model can call: product search and currency conversion",
          es: "herramientas que el modelo puede usar: búsqueda de productos y conversión de divisas",
        },
      },
      {
        value: "3",
        label: { en: "ports with swappable adapters", es: "puertos con adaptadores intercambiables" },
      },
      {
        value: "2",
        label: { en: "bounded contexts: chat and tools", es: "bounded contexts: chat y herramientas" },
      },
      {
        value: "1",
        label: {
          en: "command to start the whole stack with Docker Compose",
          es: "comando para levantar todo con Docker Compose",
        },
      },
    ],
    challenge: {
      en: [
        "Build a customer-support and sales agent that answers questions about a product catalog and quotes prices in any currency. For example: “How much is the iPhone 13 in CAD?”",
        "The hard part is trust. A language model will happily invent a price or an exchange rate. The agent had to take its facts from real sources, chain several lookups in a single answer, and keep both the AI provider and the data sources replaceable.",
      ],
      es: [
        "Construir un agente de atención al cliente y ventas que responda preguntas sobre un catálogo de productos y dé precios en cualquier moneda. Por ejemplo: «¿Cuánto cuesta el iPhone 13 en dólares canadienses?».",
        "Lo difícil es la confianza. Un modelo de lenguaje puede inventarse sin problema un precio o una tasa de cambio. El agente tenía que sacar los datos de fuentes reales, encadenar varias consultas en una sola respuesta y permitir cambiar tanto el proveedor de IA como las fuentes de datos.",
      ],
    },
    approach: {
      en: [
        "A NestJS backend runs a tool-calling loop with OpenAI (gpt-4o-mini). The model decides which tool it needs; the backend runs it and feeds the result back, and this repeats until the model has everything it needs to answer.",
        "Two tools back the agent: a search over the product catalog, and a currency converter that uses live rates from Open Exchange Rates. The system prompt forbids the model from estimating exchange rates: it must call the tool.",
        "A React 19 chat UI renders the answers as Markdown, with tables and lists. Nginx serves it and proxies the API, and Docker Compose starts everything with one command.",
      ],
      es: [
        "Un backend en NestJS ejecuta un bucle de tool calling con OpenAI (gpt-4o-mini). El modelo decide qué herramienta necesita; el backend la ejecuta y le devuelve el resultado, y esto se repite hasta que el modelo tiene todo lo necesario para responder.",
        "Dos herramientas respaldan al agente: una búsqueda en el catálogo de productos y un conversor de divisas que usa tasas reales de Open Exchange Rates. El prompt de sistema prohíbe al modelo estimar tasas de cambio: debe llamar a la herramienta.",
        "Una interfaz de chat en React 19 muestra las respuestas en Markdown, con tablas y listas. Nginx la sirve y hace de proxy hacia la API, y Docker Compose levanta todo con un solo comando.",
      ],
    },
    architecture: {
      steps: [
        {
          name: "Chat UI",
          detail: {
            en: "React 19 + Tailwind, Markdown rendering",
            es: "React 19 + Tailwind, renderizado de Markdown",
          },
          via: same("POST /chat"),
        },
        {
          name: "Nginx",
          detail: { en: "Serves the static app and proxies the API", es: "Sirve la app estática y hace de proxy de la API" },
        },
        {
          name: "NestJS API",
          detail: {
            en: "Validated DTOs, Swagger documentation",
            es: "DTOs validados, documentación con Swagger",
          },
        },
        {
          name: "ChatService ⇄ OpenAI",
          detail: {
            en: "Tool-calling loop until the model stops asking for tools",
            es: "Bucle de tool calling hasta que el modelo deja de pedir herramientas",
          },
          via: { en: "tool calls", es: "llamadas a herramientas" },
        },
        {
          name: "Tools",
          detail: {
            en: "Product catalog (CSV) · Open Exchange Rates",
            es: "Catálogo de productos (CSV) · Open Exchange Rates",
          },
        },
      ],
      notes: {
        en: [
          "Ports and adapters: the chat service depends on IChatClient, and the tools on IProductRepository and IExchangeService. Swapping the CSV catalog for a database, or OpenAI for another provider, means writing one adapter.",
          "Adding a capability (say, order status) takes a use case and a tool definition, with no change to the loop.",
          "The backend keeps no session state, so it can scale horizontally behind a load balancer.",
        ],
        es: [
          "Puertos y adaptadores: el servicio de chat depende de IChatClient, y las herramientas de IProductRepository e IExchangeService. Cambiar el catálogo CSV por una base de datos, u OpenAI por otro proveedor, es escribir un adaptador.",
          "Añadir una capacidad (por ejemplo, el estado de un pedido) requiere un caso de uso y la definición de una herramienta, sin tocar el bucle.",
          "El backend no guarda estado de sesión, así que puede escalar horizontalmente detrás de un balanceador.",
        ],
      },
    },
    decisions: [
      {
        title: { en: "Facts come from tools, not from the model", es: "Los datos salen de herramientas, no del modelo" },
        decision: {
          en: "Prices come from the catalog and exchange rates from a live API. The system prompt makes the conversion tool mandatory for any currency question.",
          es: "Los precios salen del catálogo y las tasas de cambio de una API en tiempo real. El prompt de sistema obliga a usar la herramienta de conversión ante cualquier pregunta de divisas.",
        },
        tradeoff: {
          en: "Answers can be trusted, at the cost of an extra round trip to the model for each tool call.",
          es: "Las respuestas son fiables, a cambio de un viaje extra al modelo por cada llamada a una herramienta.",
        },
      },
      {
        title: { en: "A loop, not a single call", es: "Un bucle, no una sola llamada" },
        decision: {
          en: "The service keeps calling the model while it asks for tools, so the agent chains steps on its own: find the product, read its USD price, then convert it.",
          es: "El servicio sigue llamando al modelo mientras este pida herramientas, así que el agente encadena pasos por sí solo: encuentra el producto, lee su precio en USD y luego lo convierte.",
        },
        tradeoff: {
          en: "Flexible and easy to extend, but the number of iterations depends on the model, so a production version needs a cap and timeouts.",
          es: "Es flexible y fácil de extender, pero el número de iteraciones depende del modelo, así que una versión de producción necesita un límite y timeouts.",
        },
      },
      {
        title: { en: "Hexagonal architecture with bounded contexts", es: "Arquitectura hexagonal con bounded contexts" },
        decision: {
          en: "Chat and tools are separate contexts. Their domain layers define interfaces that NestJS injects, and the infrastructure layer implements them.",
          es: "Chat y herramientas son contextos separados. Sus capas de dominio definen interfaces que NestJS inyecta, y la capa de infraestructura las implementa.",
        },
        tradeoff: {
          en: "More files than a single service would need for an app this size, but the AI provider and the data sources can change without touching the use cases.",
          es: "Más archivos de los que necesitaría un único servicio para una app de este tamaño, pero el proveedor de IA y las fuentes de datos pueden cambiar sin tocar los casos de uso.",
        },
      },
      {
        title: { en: "One stack, one command", es: "Un stack, un comando" },
        decision: {
          en: "Multi-stage Docker builds for both apps. Nginx serves the static frontend and proxies /chat to the backend.",
          es: "Builds de Docker multi-etapa para las dos apps. Nginx sirve el frontend estático y redirige /chat al backend.",
        },
        tradeoff: {
          en: "Reviewers get a reproducible environment with one command, and the two services can scale independently.",
          es: "Quien revisa obtiene un entorno reproducible con un solo comando, y los dos servicios pueden escalar por separado.",
        },
      },
    ],
    qualityTitle: { en: "Quality", es: "Calidad" },
    quality: {
      en: [
        "Request validation with class-validator DTOs at the HTTP boundary.",
        "Interactive Swagger documentation for the API.",
        "Typed contracts between layers: each domain interface defines exactly what its adapter must provide.",
        "Small production images: multi-stage builds on Node for the API and Nginx (Alpine) for the frontend.",
      ],
      es: [
        "Validación de las peticiones con DTOs de class-validator en la frontera HTTP.",
        "Documentación interactiva de la API con Swagger.",
        "Contratos tipados entre capas: cada interfaz de dominio define exactamente lo que debe ofrecer su adaptador.",
        "Imágenes de producción ligeras: builds multi-etapa con Node para la API y Nginx (Alpine) para el frontend.",
      ],
    },
    nextSteps: {
      en: [
        "Conversation memory: today each request carries a single message.",
        "Stream the answer as it is generated instead of waiting for the whole loop.",
        "Cap the tool loop, and add timeouts and retries around the external APIs.",
        "Semantic product search with embeddings instead of keyword matching.",
        "Unit tests for the loop with a fake chat client; the IChatClient port already makes this straightforward.",
      ],
      es: [
        "Memoria de la conversación: hoy cada petición lleva un único mensaje.",
        "Enviar la respuesta en streaming a medida que se genera, en lugar de esperar a que termine el bucle.",
        "Limitar el bucle de herramientas y añadir timeouts y reintentos en las APIs externas.",
        "Búsqueda semántica de productos con embeddings en lugar de coincidencia por palabras clave.",
        "Pruebas unitarias del bucle con un cliente de chat falso; el puerto IChatClient ya lo hace sencillo.",
      ],
    },
  },
  {
    slug: "affiliates-engine",
    facts: [
      {
        value: "5%",
        label: { en: "usage fee billed per attributed order", es: "de tarifa de uso cobrada por cada orden atribuida" },
      },
      {
        value: "1",
        label: {
          en: "charge per order, even when the event arrives twice",
          es: "cobro por orden, aunque el evento llegue dos veces",
        },
      },
      {
        value: "3",
        label: {
          en: "data models: affiliates, referral orders and billing",
          es: "modelos de datos: afiliados, órdenes referidas y facturación",
        },
      },
      {
        value: "2",
        label: {
          en: "surfaces: a storefront Web Pixel and an embedded admin",
          es: "piezas: un Web Pixel en la tienda y un panel de administración embebido",
        },
      },
    ],
    challenge: {
      en: [
        "Merchants want to reward affiliates for the sales they bring in, and the app earns a 5% fee on each attributed order through Shopify's usage-based billing.",
        "Tracking happens in the shopper's browser, where events can arrive twice or not at all. The engine had to attribute each order once, never charge a merchant twice and never lose a sale it should bill, all within Shopify's API limits.",
      ],
      es: [
        "Los comerciantes quieren recompensar a los afiliados por las ventas que traen, y la app cobra una tarifa del 5 % por cada orden atribuida a través de la facturación por uso de Shopify.",
        "El seguimiento ocurre en el navegador del comprador, donde los eventos pueden llegar dos veces o no llegar. El motor tenía que atribuir cada orden una sola vez, no cobrar nunca dos veces a un comerciante y no perder ninguna venta que debiera facturar, todo dentro de los límites de la API de Shopify.",
      ],
    },
    approach: {
      en: [
        "A Shopify Web Pixel saves the affiliate code from the ?ref= link in a cookie and, when checkout completes, sends the order to the app's backend.",
        "The backend checks the request's origin, uses the Shopify order ID as a unique key, stores the referral order first and only then creates the usage charge through the GraphQL Admin API.",
        "Merchants manage affiliates and commission rates in an embedded admin built with Polaris. Admin and backend live in one server-rendered React Router app, which keeps Shopify session authentication inside its loaders and actions.",
      ],
      es: [
        "Un Web Pixel de Shopify guarda en una cookie el código de afiliado del enlace ?ref= y, cuando se completa el checkout, envía la orden al backend de la app.",
        "El backend comprueba el origen de la petición, usa el ID de la orden de Shopify como clave única, guarda primero la orden referida y solo después crea el cobro por uso con la GraphQL Admin API.",
        "Los comerciantes gestionan afiliados y comisiones en un panel embebido hecho con Polaris. Panel y backend viven en una sola app de React Router con renderizado en servidor, que mantiene la autenticación de sesión de Shopify dentro de sus loaders y actions.",
      ],
    },
    architecture: {
      steps: [
        {
          name: "Web Pixel",
          detail: {
            en: "Captures ?ref= and checkout_completed in the storefront",
            es: "Captura ?ref= y checkout_completed en la tienda",
          },
          via: { en: "order + affiliate code", es: "orden + código de afiliado" },
        },
        {
          name: "Webhook endpoint",
          detail: {
            en: "Origin check, idempotency by order ID, 5% fee",
            es: "Verificación de origen, idempotencia por ID de orden, tarifa del 5 %",
          },
        },
        {
          name: "Prisma",
          detail: {
            en: "Affiliates, referral orders and cached billing IDs",
            es: "Afiliados, órdenes referidas e IDs de facturación en caché",
          },
          via: { en: "saved first, then billed", es: "primero se guarda, luego se cobra" },
        },
        {
          name: "Shopify Billing",
          detail: {
            en: "appUsageRecordCreate through the GraphQL Admin API",
            es: "appUsageRecordCreate mediante la GraphQL Admin API",
          },
        },
      ],
      notes: {
        en: [
          "Merchants manage affiliates from an embedded Polaris admin served by the same app.",
          "Data model: shop → affiliates (1:N) → referral orders (1:N), with a unique (shop, code) per affiliate and a unique order ID.",
        ],
        es: [
          "Los comerciantes gestionan los afiliados desde un panel embebido en Polaris que sirve la misma app.",
          "Modelo de datos: tienda → afiliados (1:N) → órdenes referidas (1:N), con un par (tienda, código) único por afiliado y un ID de orden único.",
        ],
      },
    },
    decisions: [
      {
        title: { en: "Idempotency by order ID", es: "Idempotencia por ID de orden" },
        decision: {
          en: "The pixel can fire more than once when the network fails. The order ID is a unique constraint, and the backend checks it before any charge: a repeated event ends successfully without charging again.",
          es: "El pixel puede dispararse más de una vez si falla la red. El ID de la orden es una restricción única, y el backend la comprueba antes de cualquier cobro: un evento repetido termina con éxito sin volver a cobrar.",
        },
        tradeoff: {
          en: "Simple, and enforced by the database itself. It relies on Shopify's order ID being stable, with the checkout token as a fallback.",
          es: "Es simple y lo garantiza la propia base de datos. Depende de que el ID de orden de Shopify sea estable, con el token del checkout como alternativa.",
        },
      },
      {
        title: { en: "Save first, charge later", es: "Guardar primero, cobrar después" },
        decision: {
          en: "The referral order is stored before the billing mutation runs. If the charge fails, even after retries, the order is still on record.",
          es: "La orden referida se guarda antes de ejecutar la mutación de cobro. Si el cobro falla, incluso tras los reintentos, la orden queda registrada.",
        },
        tradeoff: {
          en: "No sale is lost, but an order can be saved and not yet billed. A nightly reconciliation job closes that gap; it is designed, not built yet.",
          es: "No se pierde ninguna venta, pero una orden puede quedar guardada y aún sin cobrar. Un proceso nocturno de reconciliación cierra ese hueco; está diseñado, pero aún no construido.",
        },
      },
      {
        title: { en: "Cached billing line item", es: "Línea de facturación en caché" },
        decision: {
          en: "The active subscription line item ID is looked up once and stored in a ShopBilling table, instead of being queried on every sale.",
          es: "El ID de la línea de suscripción activa se consulta una vez y se guarda en una tabla ShopBilling, en lugar de pedirlo en cada venta.",
        },
        tradeoff: {
          en: "Saves time and Admin API quota on every later sale. The cached value has to be refreshed if the merchant's subscription changes.",
          es: "Ahorra tiempo y cuota de la Admin API en cada venta posterior. El valor en caché debe renovarse si cambia la suscripción del comerciante.",
        },
      },
      {
        title: { en: "One full-stack app", es: "Una sola app full-stack" },
        decision: {
          en: "Admin UI and backend in one React Router app with Polaris and App Bridge, rather than a separate SPA and REST API.",
          es: "Panel y backend en una sola app de React Router con Polaris y App Bridge, en lugar de una SPA y una API REST separadas.",
        },
        tradeoff: {
          en: "Shopify session authentication is handled in loaders and actions, with less infrastructure. The price is that UI and backend always ship together.",
          es: "La autenticación de sesión de Shopify se resuelve en loaders y actions, con menos infraestructura. El precio es que interfaz y backend siempre se despliegan juntos.",
        },
      },
    ],
    qualityTitle: { en: "Reliability and security", es: "Fiabilidad y seguridad" },
    quality: {
      en: [
        "In production, only requests from myshopify.com storefronts are accepted by the pixel endpoint.",
        "Unique constraints on the order ID and on each shop's affiliate codes.",
        "Every schema change ships as a Prisma migration.",
        "Merchants approve the usage charges through Shopify Billing before the app can bill them.",
      ],
      es: [
        "En producción, el endpoint del pixel solo acepta peticiones de tiendas en myshopify.com.",
        "Restricciones únicas en el ID de la orden y en los códigos de afiliado de cada tienda.",
        "Cada cambio de esquema se publica como una migración de Prisma.",
        "El comerciante aprueba los cobros por uso en Shopify Billing antes de que la app pueda cobrarle.",
      ],
    },
    nextStepsNote: {
      en: "The MVP processes each event synchronously. This is the plan for high traffic (think Black Friday), designed but not built yet:",
      es: "El MVP procesa cada evento de forma síncrona. Este es el plan para alto tráfico (piensa en Black Friday), diseñado pero aún no construido:",
    },
    nextSteps: {
      en: [
        "Put a queue (SQS, RabbitMQ or Kafka) between the pixel and the database, and bill from a pool of workers that respects Shopify's rate limits.",
        "Move from SQLite to PostgreSQL, with monthly partitions for referral orders so the merchant dashboard stays fast.",
        "A nightly reconciliation job that bills orders that were saved but not charged.",
        "CI/CD with linting, tests for commissions and idempotency, Docker builds, and separate dev, staging and production apps.",
      ],
      es: [
        "Poner una cola (SQS, RabbitMQ o Kafka) entre el pixel y la base de datos, y cobrar desde un grupo de workers que respete los límites de la API de Shopify.",
        "Pasar de SQLite a PostgreSQL, con particiones mensuales de las órdenes referidas para que el panel del comerciante siga siendo rápido.",
        "Un proceso nocturno de reconciliación que cobre las órdenes guardadas pero no cobradas.",
        "CI/CD con lint, pruebas de comisiones e idempotencia, builds de Docker y apps separadas para desarrollo, staging y producción.",
      ],
    },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);

export const hasCaseStudy = (slug: string) => caseStudies.some((study) => study.slug === slug);

/** The case study after this one, wrapping around to the first. */
export function getNextCaseStudy(slug: string) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}

export const caseStudyHref = (slug: string) => `/projects/${slug}`;
