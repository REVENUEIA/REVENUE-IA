# REVENUE IA

Landing page en español para servicios de diagnóstico de negocio, creación de páginas web, Meta Ads y marketing enfocado en ventas.

## Desarrollo local

No requiere Node.js, instalación de paquetes ni proceso de build. Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor estático.

## Antes de publicar

1. Revisa que el correo `solucionesrevenue@gmail.com` sea el canal que quieres publicar. El formulario no envía ni almacena datos en un servidor: abre la aplicación de correo de la persona y requiere que esta envíe el mensaje.
2. Actualiza los metadatos SEO y el área de atención si corresponde a un mercado específico.
3. Añade casos de estudio reales cuando estén disponibles. No publiques resultados, testimonios ni métricas que no puedas verificar.
4. Antes de instalar analítica o píxeles de publicidad, configura el aviso de privacidad y los mecanismos de consentimiento que correspondan a tu mercado.

## Estructura

- `index.html`: contenido, metadatos y formulario de diagnóstico.
- `styles.css`: diseño responsive y estilos.
- `script.js`: menú móvil, año del footer y preparación transparente del correo.

El formulario incluye en el borrador de correo los parámetros de campaña disponibles en la URL (UTM y `fbclid`) para facilitar la atribución manual. Esto no instala píxeles ni rastrea a los visitantes.

## Publicación

Se puede desplegar como sitio estático en GitHub Pages, Netlify, Vercel o cualquier hosting compatible. No se incluyen píxeles publicitarios ni analítica por defecto; configúralos solo cuando tengas dominio, política de privacidad y consentimiento adecuados.
