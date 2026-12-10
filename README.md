# Nodo. — Digital Studio

Portafolio de **Nodo Digital Studio** · Instagram [@nodo_digitalstudio](https://www.instagram.com/nodo_digitalstudio/) · TikTok [@nododigitalstudio](https://www.tiktok.com/@nododigitalstudio)

React 19 + Vite, con componentes de [React Bits](https://reactbits.dev) adaptados para no usar dependencias pesadas (sin GSAP, Motion ni Three.js).

## Uso

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción -> dist/
```

## Editar contenido

Proyectos, servicios y redes: `src/data/content.js`.

## Componentes React Bits (`src/components/reactbits`)

| Componente | Dónde | Implementación |
|---|---|---|
| ShinyText | "NODO DIGITAL STUDIO" | solo CSS |
| BlurText | Títulos | IntersectionObserver + CSS (sin motion) |
| GradientText | Títulos de sección | solo CSS |
| SpotlightCard | Tarjetas de proyectos | variables CSS, sin re-render |
| StarBorder | Botones / redes | solo CSS |

## Ligereza

- ~71 KB JS + ~2.4 KB CSS (gzip). Sin fuentes externas ni imágenes.
- Respeta `prefers-reduced-motion` (desactiva animaciones).
- Diseño responsive con `clamp()`, probado a 375 px y 1366 px.

## Seguridad

- `public/_headers` (Netlify): CSP estricta (`script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `form-action 'none'`), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP.
- Enlaces externos con `rel="noopener noreferrer nofollow"`.
- `safeUrl()` solo permite enlaces `https:` (bloquea `javascript:` / `data:`).
- Sin `dangerouslySetInnerHTML`, sin formularios, sin scripts de terceros, sin cookies.
- Sourcemaps desactivados en producción. `npm audit`: 0 vulnerabilidades.

## Deploy

Producción: Cloudflare Workers — https://ndostu.ylobo.workers.dev (config en `wrangler.jsonc`). Cada push a `master` se publica solo y Cloudflare aplica `public/_headers`.

`netlify.toml` se mantiene por si se vuelve a usar Netlify.
