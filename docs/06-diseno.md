# 06 · Brief de diseño

## Sensación general
Profesional, limpio y técnico, con personalidad pero sin distraer. Debe parecer hecho por un ingeniero cuidadoso, no una plantilla genérica.

## Estructura (una sola página + detalle de proyecto)
1. **Hero:** nombre, rol, frase, estado de disponibilidad y tres botones.
2. **Proyectos:** dos tarjetas grandes, una por perfil (Ingeniería de IA y Ingeniería Backend), con un dibujo SVG en la paleta de la web. Cada una lleva a su página (`/ai/`, `/backend/`), con miga de pan, CV del perfil, experiencia relacionada, proyectos en rejilla y botones para volver al inicio o pasar al otro perfil.
3. **TFG:** apartado propio con vídeo, foto, bucle See → Point → Fly, resultados y limitaciones.
4. **Experiencia:** línea temporal sencilla (NAX, Beply).
5. **Habilidades:** agrupadas por categoría con la distinción "trabajo real" / "proyectos" / "aprendiendo".
6. **Formación e idiomas:** bloque compacto.
7. **Contacto:** email, LinkedIn, GitHub y botón de CV.

Navegación fija arriba con anclas a cada sección y selector ES/EN.

## Estilo visual
- Tipografía: una sans moderna para texto (p. ej., Inter o similar) y una monoespaciada para detalles técnicos (chips, fechas).
- Color: paleta suave de beige claro y blanco, con un único acento verde azulado. Nada de un color por sección ni bloques oscuros.
- Modo claro y modo oscuro (marrones muy oscuros y el mismo acento, más claro). Sigue el ajuste del dispositivo; el botón de la cabecera lo cambia y se recuerda solo si es distinto al del dispositivo. Cada color se define una vez en `global.css` con `light-dark(claro, oscuro)`.
- Cada sección va en su propio panel, alternando blanco y beige para separarlas con un contraste ligero, y sus bloques en recuadros. Los componentes tienen estado hover y respetan `prefers-reduced-motion`.
- Espaciado generoso, máximo ~1100 px de ancho de contenido.
- Iconos sencillos y coherentes (una sola librería).
- A los lados del contenido, en pantallas de 1360 px o más, un mar en pixel art (`src/lib/sea.js`) con peces (entre ellos, peces luna), pulpos, caballitos de mar, cangrejos, algas y un dron submarino que cruza de vez en cuando (guiño al TFG). Es decorativo, tiene versión clara y oscura, y se puede pausar; con `prefers-reduced-motion` sale quieto. Al señalar un animal, se para y muestra su nombre y un dato al azar de `src/i18n/sea.es.json` o `sea.en.json`; el botón del pez hace lo mismo con el teclado.
- Animaciones mínimas: aparición suave al hacer scroll, respetando `prefers-reduced-motion`.

## Página de detalle del TFG
Hero con vídeo · Problema · Diagrama del bucle See → Point → Fly (SVG) · Qué construí · Decisiones técnicas · Stack · Enlaces · Qué aprendí.

## Accesibilidad (obligatorio)
- Contraste WCAG AA en ambos modos.
- Navegación completa con teclado y foco visible.
- Texto alternativo en imágenes y subtítulos o descripción en el vídeo.
- HTML semántico (header, main, section, nav, footer) y un solo h1.

## Responsive
Móvil primero. A partir de ~360 px de ancho, sin scroll horizontal. Las tarjetas pasan a una columna.

## Evitar
Barras de porcentaje de habilidades, música, animaciones pesadas, plantillas que se noten, textos genéricos de relleno y fotos de stock.
