# Portfolio — Sebastian Gallego Loaiza

Portafolio personal construido con Next.js (exportación estática) y React, con una estética gótica inspirada en Hollow Knight.

## Tecnologías

- **Next.js 14** (App Router, `output: 'export'`) + **React 18** + **TypeScript**
- **Tailwind CSS 3** con tipografías Cinzel e Inter vía `next/font`
- **Motion** para animaciones (respeta `prefers-reduced-motion`)
- **EmailJS** para el formulario de contacto y **Sonner** para notificaciones
- **Lucide** para iconos

## Desarrollo

Requiere Node.js 18.17 o superior.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # genera el sitio estático en out/
```

### Variables de entorno

El formulario de contacto usa EmailJS. Crea un `.env.local` (y configura las mismas variables en Netlify):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```

Si faltan, el formulario muestra un aviso con el email de contacto en lugar de fallar en silencio.

## Navegación

Cada sección tiene su propia URL mediante hash (`/#projects`, `/#experience`, `/#contact`…). Así se pueden compartir enlaces directos y funcionan los botones atrás/adelante del navegador, sin necesitar reescrituras en el servidor. La lógica vive en `hooks/useHashSection.ts` y la transición entre vistas en `components/CardFlip.tsx`.

## Idiomas (EN / ES)

El sitio está disponible en inglés y español, con un selector EN | ES en la barra superior.

- **Textos de interfaz:** `i18n/dictionaries/en.ts` y `es.ts`. El diccionario español está tipado contra el inglés, así que una clave que falte rompe el build.
- **Contenido** (proyectos, experiencia, skills): en `data/`, con cada texto escrito como `{ en: "...", es: "..." }`.
- **Idioma inicial:** `?lang=es` o `?lang=en` en la URL; si no, la elección guardada en `localStorage`; si no, el idioma del navegador. Por ejemplo, `https://<tu-sitio>/?lang=es#projects` abre los proyectos en español.

## Estructura

```
app/            layout (metadata, fuentes) y página principal
components/     secciones (About, Projects, Skills, Experience, Contact) y piezas compartidas
                (SectionLayout, ProjectCard, Navigation, ornamentos, partículas)
data/           contenido editable: proyectos, skills, experiencia y educación
hooks/          useHashSection (sincronización sección ↔ URL)
i18n/           configuración de idiomas, diccionarios EN/ES y I18nProvider
lib/            definición de secciones y utilidades
types/          tipos del contenido (Project, Skill, TimelineEntry)
public/images/  imágenes de proyectos y foto
```

Para añadir o editar un proyecto basta con modificar `data/projects.ts`. Si un proyecto no tiene `image`, la tarjeta muestra una portada temática con su icono y categoría.

## Despliegue

Netlify (`netlify.toml`): ejecuta `npm run build` y publica la carpeta `out/`.
