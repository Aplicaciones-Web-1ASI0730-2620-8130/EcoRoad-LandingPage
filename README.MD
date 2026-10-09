# Acceso a la aplicación EcoRoad

El enlace **Iniciar sesión** abre la ruta `/iam/login` del proyecto `EcoRoad-FrontEnd`.

- En desarrollo local, sirve esta landing desde `localhost` y ejecuta `npm run dev` en `EcoRoad-FrontEnd`. El enlace abrirá `http://localhost:5173/iam/login`.
- En la landing publicada, `assets/app-config.js` apunta a `https://ecoroad-frontend-ddli-peach.vercel.app`; el enlace abre `/iam/login`. Si cambia el dominio del frontend, actualiza ese archivo y publica de nuevo la landing.

La URL de GitHub Pages de esta landing no es la URL del frontend Vue. Para autenticar usuarios en producción, también debe estar disponible la fake API utilizada por IAM o un backend real.
