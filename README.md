# Nataniel Rodríguez Venegas — Full Stack Developer

Versión 10 del portafolio estático (HTML, CSS, JavaScript). Incluye formulario de contacto integrado con Formspree y juego de damas.

## Cambios v8

Traducción completa ES/EN de navegación, títulos, diagrama, proyectos, tecnologías, contacto y damas. El idioma se mantiene al recargar y al abrir el juego. Los nombres de marcas, tecnologías y términos técnicos convencionales no se traducen.

## Byte Runner

Juego de plataformas original de 8 bits con Canvas 2D, 3 vidas, puntos de control, datos coleccionables, obstáculos, enemigos, sonido sintetizado y controles táctiles/teclado. Se integra sin dependencias en el laboratorio; al abrir un juego se cierra el otro. Incluye la corrección v9 de espacios y saltos de línea en traducciones.

## Ejecutar localmente

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000. No requiere npm ni compilación.

## GitHub Pages

1. Crea un repositorio (por ejemplo, portfolio).
2. Sube todos los archivos del ZIP directamente a la raíz de main (incluido .nojekyll).
3. En Settings → Pages, selecciona Deploy from a branch, main y / (root), y guarda.
4. Cuando GitHub termine de publicar, abre la URL indicada. Si el repositorio es nrv23/portfolio, será https://nrv23.github.io/portfolio/.
5. Prueba de nuevo el formulario en la URL publicada y confirma la recepción en tu correo. Si en Formspree restringiste los dominios permitidos, añade el dominio de GitHub Pages.

## Contacto

El endpoint público de Formspree está configurado en el atributo action de index.html. app.js lo consume mediante POST y FormData. El destinatario se configura en Formspree, no en el código. El límite del plan gratuito se comparte entre las versiones del sitio que utilicen el mismo formulario. No hay credenciales secretas en el frontend.

## Archivos

- index.html: HTML y formulario.
- style.css: estilos, temas, responsive y 3D.
- app.js: lógica del sitio, filtros, idioma, efectos y envío de contacto.
- i18n.js: traducciones.
- damas.html: juego, IA y audio sintetizado.
- .nojekyll: publicación estática.
