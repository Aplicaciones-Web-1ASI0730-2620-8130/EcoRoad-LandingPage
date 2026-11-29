# EcoRoad Landing Page

Landing page estática de **EcoRoad**, plataforma SaaS de monitoreo ambiental para proyectos de construcción y mantenimiento vial. Es el punto de entrada público del producto y deriva a los visitantes a la aplicación web.

- Sitio publicado: https://aplicaciones-web-1asi0730-2620-8130.github.io/EcoRoad-LandingPage/
- Aplicación web: https://ecoroad-frontend-production-b8da08f5.up.railway.app
- Curso: 1ASI0730 Aplicaciones Web, UPC (equipo Kaiman)

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Página única con las secciones Inicio, Soluciones, Beneficios, Funcionalidades, Testimonios, Planes, Equipo y Contacto (botones por segmento) |
| `404.html` | Página de error para GitHub Pages |
| `assets/styles.css` | Estilos, incluidos foco visible y soporte de movimiento reducido |
| `assets/script.js` | Selector de idioma y enlaces hacia la aplicación (inicio de sesión, registro, planes y segmentos) |
| `assets/i18n-es.js` | Diccionario con la traducción al español de todos los textos |
| `assets/app-config.js` | URL base de la aplicación web (`window.ECOROAD_APP_URL`) |
| `assets/images/` | Imágenes del producto y del equipo |

## Enlaces hacia la aplicación

Los enlaces se construyen a partir de `assets/app-config.js`. Ese valor debe ser solo el dominio del frontend, sin `/iam/login`.

| Botón | Destino |
| --- | --- |
| Iniciar sesión / Probar la aplicación | `/iam/login` |
| Comenzar y botones de planes | `/commercial/register?plan=base`, `professional` o `enterprise` |
| Botones por segmento | `/commercial/register?segment=construction` o `maintenance` |

El formulario de registro del frontend lee `segment` y `plan` para dejar preseleccionados el tipo de empresa y el plan.

Si cambia el dominio del frontend, edita `assets/app-config.js` y vuelve a publicar la landing. La URL de GitHub Pages de esta landing no es la del frontend Vue.

## Idioma

La página está en inglés y el botón de idioma (🌐 ES / EN) traduce todos los textos con `assets/i18n-es.js`. La elección se guarda en `localStorage` y actualiza el atributo `lang` del documento. Al agregar un texto nuevo en `index.html`, agrega su traducción al diccionario con la misma clave en inglés.

## Ejecutar localmente

No requiere compilación. Sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8080
```

Abre http://localhost:8080. En `localhost` los enlaces siguen apuntando a la aplicación publicada.

## Publicación

GitHub Pages publica la rama `main`. Los cambios entran por Pull Request desde una rama `feature/*` y los commits siguen Conventional Commits en inglés.
