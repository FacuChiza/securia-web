# Securia (landing)

## Qué es
Landing de Securia: asistente con IA que lee planos de AutoCAD y propone planos de evacuación para profesionales de HyS en Argentina. El profesional revisa y firma.

## Comandos
- `pnpm dev`: desarrollo en localhost:4321
- `pnpm build`: astro check (typecheck) + build estático en `dist/`
- `pnpm preview`: sirve el build

## Arquitectura
- Astro 7 + Tailwind 4 (vía @tailwindcss/vite), estático, sin JS de framework.
- Copy y planes en `src/lib/content.ts`. Fórmula del cotizador (por proyecto) en `src/lib/quote.ts`, compartida por el build y el script; los ejemplos deben dar casa 29, restaurante 32, oficinas 3 pisos 61, nave 92, edificio 8 pisos 142. Secciones en `src/components/`. Animaciones de scroll: clase `.reveal` (+ `--d` para el escalonado) y `data-observe`; el observer está en Base.astro.
- Tokens de diseño (OKLCH, claro/oscuro con `data-theme`) en `src/styles/global.css`.
- Cuestionario: `src/data/cuestionario.json` y `public/descargas/` son copias de /mnt/project-files/evacuacion/cuestionario/ (los genera el hilo del plan de evacuación). Si cambian, volver a copiar.
- Lista de espera: POST JSON a `PUBLIC_WAITLIST_ENDPOINT` (.env). Sin esa variable no guarda nada.

## Convenciones
- Español rioplatense. Nunca decir que Securia "resuelve" o firma el plano: propone, el matriculado firma.
- Sin testimonios, clientes ni métricas inventadas. Precios marcados como tentativos.
- TypeScript strictest (TS 6: @astrojs/check no soporta TS 7 todavía).

## Cuidado con
- `site` en astro.config.mjs apunta a securia-web.vercel.app; cambiarlo al tener dominio propio.
- El plano del hero es una ilustración: las áreas y distancias están calculadas a 20 px = 1 m; si cambiás la geometría, recalculá las etiquetas.
