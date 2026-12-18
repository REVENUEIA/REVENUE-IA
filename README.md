# REVENUE IA

Landing page en español para servicios de diagnóstico de negocio, creación de páginas web, Meta Ads y marketing enfocado en ventas.

## Thor: asistente de ventas y marketing

Thor responde en vivo mediante la API de OpenAI. Su rol se define con instrucciones de sistema en `api/chat.js`; esto configura su comportamiento, no es un fine-tuning del modelo. El navegador nunca recibe la clave de OpenAI.

Para activarlo:

1. Importa este repositorio en Vercel y publícalo como sitio estático con la función serverless `api/chat.js`.
2. En **Project Settings → Environment Variables**, agrega `OPENAI_API_KEY` con una clave de un proyecto de OpenAI. No la pongas en archivos del repositorio ni en variables `NEXT_PUBLIC_*`.
3. Opcionalmente, define `OPENAI_MODEL` (por defecto `gpt-4.1-mini`), activa las variables para Production/Preview y vuelve a desplegar.
4. Configura límites de gasto y alertas en OpenAI antes de compartir el sitio públicamente.

`vercel.json` configura 30 segundos como duración máxima de la función. La función limita los mensajes a 12 por conversación, 1.000 caracteres cada uno y 8.000 caracteres totales; también valida el origen y desactiva el almacenamiento de respuestas (`store: false`). Los mensajes se envían a OpenAI para generar respuestas. No se guardan en una base de datos de REVENUE IA.

## Desarrollo local

No requiere Node.js, instalación de paquetes ni proceso de build. Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor estático.

Para probar Thor localmente, usa Vercel CLI (`vercel dev`) y configura `OPENAI_API_KEY` en el entorno local ignorado por Git; abrir el archivo HTML directamente no ejecuta `/api/chat`.

Los mensajes enviados a Thor se procesan con OpenAI según las políticas del proveedor. El sitio no los persiste. Informa este tratamiento en tu aviso de privacidad si la legislación de tu mercado lo requiere.

## Antes de publicar

1. Revisa que el correo `solucionesrevenue@gmail.com` sea el canal que quieres publicar. El formulario no envía ni almacena datos en un servidor: abre la aplicación de correo de la persona y requiere que esta envíe el mensaje.
2. Actualiza los metadatos SEO y el área de atención si corresponde a un mercado específico.
3. Añade casos de estudio reales cuando estén disponibles. No publiques resultados, testimonios ni métricas que no puedas verificar.
4. Antes de instalar analítica o píxeles de publicidad, configura el aviso de privacidad y los mecanismos de consentimiento que correspondan a tu mercado.

## Estructura

- `index.html`: contenido, metadatos y formulario de diagnóstico.
- `styles.css`: diseño responsive y estilos.
- `script.js`: menú móvil, año del footer y preparación transparente del correo.
- `thor.js`: interfaz accesible del chat y conversación con `/api/chat`.
- `api/chat.js`: función serverless que conecta con OpenAI y contiene las instrucciones de Thor.

La interfaz de Thor ofrece sugerencias, entrada autoajustable y estado de respuesta. El FAQ usa el acordeón nativo de HTML (solo una pregunta abierta por vez) para conservar navegación y semántica accesibles. Las animaciones del hero y del indicador de escritura respetan `prefers-reduced-motion`.

El formulario incluye en el borrador de correo los parámetros de campaña disponibles en la URL (UTM y `fbclid`) para facilitar la atribución manual. Esto no instala píxeles ni rastrea a los visitantes.

## Publicación

Se puede desplegar como sitio estático en GitHub Pages, Netlify, Vercel o cualquier hosting compatible. No se incluyen píxeles publicitarios ni analítica por defecto; configúralos solo cuando tengas dominio, política de privacidad y consentimiento adecuados.
