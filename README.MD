# Acceso a la aplicación EcoRoad

El enlace **Iniciar sesión** abre la ruta `/iam/login` del proyecto `EcoRoad-FrontEnd`.

- También al servir la landing desde `localhost`, los enlaces abren la aplicación publicada en Railway para acceder a las cuentas y datos de producción.
- En la landing publicada, `assets/app-config.js` apunta al frontend actual de Railway. «Sign In» abre `/iam/login`; «Get Started» y los botones de planes abren `/commercial/register`, donde se elige el plan. Si cambia el dominio del frontend, actualiza ese archivo y publica de nuevo la landing.

La URL de GitHub Pages de esta landing no es la URL del frontend Vue. El frontend actual usa el backend real desplegado en Railway.
