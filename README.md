# Portfolio de Saúl Conejo Mínguez

Web estática y bilingüe (ES/EN) hecha con Astro. Se publica en https://saulcone.github.io/.

## Desarrollo

Requiere Node 22.23.4 o superior.

```sh
npm install
npm run dev      # servidor local
npm run build    # valida los datos y compila en dist/
npm run preview  # sirve dist/
```

## Comprobaciones

```sh
npm run lint                         # formato con Prettier
npm run check:links -- --external    # enlaces internos y externos
npx lhci autorun                     # Lighthouse, mínimo 90 en cada categoría
npm run check:markers                # bloquea si quedan datos pendientes
```

GitHub Actions ejecuta todo esto en cada push y pull request, y despliega desde `main` solo si no quedan marcadores `[[PENDIENTE: ...]]`.

## Contenido

- `data/profile.json`: fuente única de los datos (experiencia, proyectos, habilidades, enlaces).
- `src/i18n/`: textos de interfaz en español e inglés.
- `docs/`: brief del proyecto. `docs/08-pendientes.md` lista lo que falta.

## Añadir un proyecto

1. Añade una entrada a `projects` en `data/profile.json`, con los textos en `es` y `en`.
2. Para la foto, guárdala en `public/img/` a 800×500 px y añade `"image": { "src": "/img/...", "alt": { "es": "...", "en": "..." } }`. Es opcional: sin foto, la tarjeta muestra un icono.
3. Añade su `id` a la lista `projects` del perfil o perfiles donde deba salir (`profiles` en `data/profile.json`: `ai` y `backend`). El orden de esa lista es el orden de las tarjetas.
4. Ejecuta `npm run build` para validarla: falla si un perfil apunta a un proyecto, empresa o CV que no existe.

Los proyectos no se listan en la página principal: allí hay dos tarjetas, una por perfil, que llevan a `/ai/` y `/backend/` (y `/en/ai/`, `/en/backend/`). Cada página de perfil muestra su CV, su experiencia (lista `experience` del perfil, por nombre de empresa) y sus proyectos. El que lleva `"featured": true` (el TFG) se cuenta entero en la página del perfil con `"featured": true` (IA); en otro perfil sale como tarjeta con un enlace a ese caso completo. Los proyectos de empresa no van aquí: se cuentan en `experience`.

Enlaces para poner en una candidatura: `saulcone.github.io/ai/` o `saulcone.github.io/backend/` (también valen `/#ai` y `/#backend`, que llevan a la tarjeta de la página principal).

## Cambiar los CV

1. Copia los PDF a `public/cv/SaulConejo_CV_ES.pdf` y `public/cv/SaulConejo_CV_EN.pdf`.
2. En `data/profile.json`, pon `cv_files` a `/cv/SaulConejo_CV_ES.pdf` y `/cv/SaulConejo_CV_EN.pdf`.

Los CV por perfil (`SaulConejo_CV_AI_Engineer_*.pdf` y `SaulConejo_CV_Backend_*.pdf`) van en la misma carpeta y se enlazan desde `cv_files` de cada perfil. Los de la web se compilan sin el teléfono: se quita el enlace `\href{tel:...}` del `.tex` en una copia, sin tocar el original.

Los seis PDF se regeneran de una vez con `python herramientas/publicar_cvs_portfolio.py`, desde la carpeta que contiene `cvs_tex/` y `portfolio/`. El script quita el teléfono, compila, comprueba que cada PDF tiene una página y lo copia aquí. Después basta con hacer commit y push a `main`.

Los PDF públicos no deben incluir teléfono ni dirección.
