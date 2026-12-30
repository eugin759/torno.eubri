# Maquinados Industriales EUBRI

Sitio estático de https://torno.eubri.mx/. Cada sección tiene su propio index.html.
Los enlaces web, las URL canónicas y el sitemap usan la ruta de carpeta con barra final.

## Vista previa en Windows

Con Node.js 24.2 o posterior, haz doble clic en `_local/vista-previa.cmd` o ejecuta
`node _local/preview.mjs` desde la raíz. Abre http://127.0.0.1:41739/ y deja la consola
abierta. Pulsa Ctrl+C para detener el servidor. Ejecuta `node _local/check.mjs` para
comprobar rutas, archivos y metadatos sin iniciar antes la vista previa.

Al abrir directamente un archivo con file://, el navegador puede listar carpetas.
El script de navegación añade index.html a los enlaces locales y las secciones usan
el contenido incluido en el HTML. Usa la vista previa para probar cambios en los JSON.

## Publicación

La raíz publicada debe incluir CNAME, index.html, las siete carpetas de secciones,
assets, data, robots.txt y sitemap.xml. La carpeta _local es solo para desarrollo.
Comprueba que GitHub Pages publique desde la rama y carpeta que contienen esos archivos.

La vista previa redirige con HTTP 301. En el sitio estático, navigation.js limpia
la dirección en el navegador al entrar por index.html. Esto no configura una
redirección HTTP en el alojamiento.
