# Despliegue en Render

Guía para publicar este frontend junto con la API (`PortafolioBack`).

## Arquitectura

| Servicio | Tipo en Render | Repo GitHub |
|----------|----------------|-------------|
| API | Web Service (Node) | `com2pa/PortafolioBack` |
| Web | Static Site | `com2pa/PortafolioFront` |

URLs típicas (cámbialas por las tuyas):

- Frontend: `https://portafolio-web.onrender.com`
- API: `https://portafolio-api.onrender.com`

---

## 0. Antes de desplegar

1. En **MongoDB Atlas** → Network Access → permite `0.0.0.0/0` (o las IPs de Render).
2. Empuja ambos repos a `main` en GitHub.
3. Cuenta en [render.com](https://render.com) conectada a GitHub.

---

## 1. Backend (Web Service)

1. **New +** → **Web Service** → repo `PortafolioBack`.
2. Ajustes:
   - **Root Directory:** vacío (raíz del repo)
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Variables de entorno:

| Key | Valor |
|-----|--------|
| `NODE_ENV` | `production` |
| `MONGO_URI_PROD` | URI de Atlas (producción) |
| `ACCESS_TOKEN_SECRET` | secreto largo aleatorio |
| `CLIENT_URL` | URL HTTPS del frontend (ej. `https://portafolio-web.onrender.com`) |
| `EMAIL_USER` | Gmail |
| `EMAIL_PASS` | App Password |
| `CONTACT_EMAILS` | emails separados por coma |
| `ADMIN_EMAIL` | tu admin |
| `ADMIN_PASSWORD` | ≥ 8 caracteres |
| `ADMIN_NAME` | Merwil Vegas |
| `JWT_EXPIRES_IN` | `12h` |
| `COOKIE_SAMESITE` | `none` |
| `UPLOADS_DIR` | `/opt/render/project/src/uploads` |

4. Deploy → copia la URL pública de la API (ej. `https://portafolio-api.onrender.com`).

> El plan free se duerme sin tráfico; el primer request puede tardar ~30–60s.

> Los archivos en `uploads/` **no son persistentes** en el plan free (se pierden al redeploy). Para producción seria: disco persistente de Render o S3/Cloudinary.

---

## 2. Frontend (Static Site)

1. **New +** → **Static Site** → repo `PortafolioFront`.
2. Ajustes:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Variable de entorno **en build**:

| Key | Valor |
|-----|--------|
| `VITE_API_URL` | `https://TU-API.onrender.com/api` |

4. Rewrite SPA (si el panel de Render lo pide):  
   Source `/*` → Destination `/index.html`

5. Deploy.

---

## 3. Cruzar URLs

1. En la **API**, `CLIENT_URL` = URL exacta del Static Site (sin barra final).
2. En el **frontend**, `VITE_API_URL` = `https://…-api.onrender.com/api`.
3. Redeploy del frontend si cambias `VITE_*` (se inyectan en el build).
4. Redeploy de la API si cambias `CLIENT_URL`.

---

## 4. Comprobar

1. `GET https://TU-API.onrender.com/api/health` → `{ ok: true }`
2. Abre el frontend → home / portafolio / contacto
3. Login admin → dashboard
4. Sube una imagen de prueba y verifica que se vea

---

## Blueprint opcional

Cada repo incluye `render.yaml`. Puedes usar **New + → Blueprint** si prefieres infraestructura como código; igual tendrás que rellenar los `sync: false`.

---

## Problemas frecuentes

| Síntoma | Qué revisar |
|---------|-------------|
| CORS error | `CLIENT_URL` idéntica a la URL del front (https, sin `/` final) |
| Login no mantiene sesión | `COOKIE_SAMESITE=none` + HTTPS; `withCredentials` ya está en el cliente |
| API “cold start” lento | Normal en free; espera o usa plan de pago |
| Imágenes 404 tras redeploy | Disco efímero; vuelve a subir o monta persistent disk |
| Build front sin API | `VITE_API_URL` mal puesta o sin redeploy tras cambiarla |
