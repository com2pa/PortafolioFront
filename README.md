# Portafolio — Frontend

Interfaz pública y panel de administración del portafolio de **Merwil Vegas** (Ingeniero en Informática).

Stack: **React 19**, **Vite 8**, **React Router 7**, **Axios**, **Motion**, **Lucide** y CSS propio (sin Tailwind).

---

## Requisitos

- Node.js 20+ recomendado
- Backend del proyecto corriendo en `http://localhost:5000` (carpeta `../backend`)

---

## Arranque rápido

```bash
cd frontend
npm install
cp .env.example .env   # si aún no tienes .env
npm run dev
```

App en: [http://localhost:5173](http://localhost:5173)

Otros scripts:

| Comando         | Descripción              |
|-----------------|--------------------------|
| `npm run dev`   | Desarrollo (Vite)        |
| `npm run build` | Build de producción      |
| `npm run preview` | Previsualiza el build  |
| `npm run lint`  | Lint con Oxlint          |

---

## Variables de entorno

Archivo `.env` en esta carpeta:

```env
VITE_API_URL=/api
```

| Variable         | Uso |
|------------------|-----|
| `VITE_API_URL`   | Base de la API. Con `/api`, Vite hace proxy al backend y las cookies de sesión funcionan en el mismo origen. También puedes usar `http://localhost:5000/api` (CORS + `credentials`). |

> No pongas secretos en variables `VITE_*`: quedan expuestas en el bundle.

---

## Rutas

| Ruta                 | Acceso     | Descripción                          |
|----------------------|------------|--------------------------------------|
| `/`                  | Público    | Home cinematográfico                 |
| `/sobre-mi`          | Público    | Sobre mí                             |
| `/portafolio`        | Público    | Proyectos + galería / lightbox       |
| `/cv`                | Público    | CV y descarga PDF                    |
| `/contacto`          | Público    | Formulario + redes                   |
| `/login`             | Público    | Acceso admin                         |
| `/admin/dashboard`   | Protegida  | CRUD proyectos, contenido y perfil   |

La ruta admin exige sesión válida y rol `admin` (`ProtectedRoute`).

---

## Estructura

```
frontend/
├── public/                 # Favicon y estáticos
├── src/
│   ├── app/                # App, router, providers
│   ├── components/
│   │   ├── auth/           # Rutas protegidas
│   │   ├── dashboard/      # Paneles del admin
│   │   ├── layout/         # Navbar, título de documento
│   │   └── icons/
│   ├── constants/          # Nav, motion, títulos
│   ├── context/            # Auth, Projects, Content
│   ├── pages/              # Páginas por ruta
│   ├── services/api/       # Cliente Axios + endpoints
│   ├── styles/             # App.css (design system)
│   └── main.jsx
├── .env.example
├── vite.config.js
└── package.json
```

---

## Diseño

Sistema visual **blanco / negro** con acento azul futurista (`#00b4ff`):

- Tipografía Inter
- CSS variables en `src/styles/App.css`
- Motion con ease `[0.16, 1, 0.3, 1]`
- Layout minimalista: poco ruido, CTAs negros, acento en estados activos y detalles

---

## Auth y API

- Login contra `POST /api/auth/login`
- Sesión con **cookie httpOnly** (`withCredentials: true`); no se guarda el JWT en `localStorage`
- El cliente Axios vive en `src/services/api/client.js`
- Proxy de Vite (`vite.config.js`) reenvía `/api` y `/uploads` al puerto `5000`

Si cierras sesión o recibes `401` en rutas autenticadas, el frontend limpia la sesión en memoria.

---

## Panel admin

Pestañas en `/admin/dashboard`:

1. **Proyectos** — galería multi-imagen, demo URL  
2. **Sobre mí** — textos editables  
3. **Mi CV** — perfil + PDF  
4. **Contacto & Redes** — LinkedIn / YouTube  
5. **Perfil** — nombre, email y contraseña (requiere contraseña actual)

---

## Relación con el backend

Este frontend **no** incluye la API. El servidor Express (MongoDB, JWT, Nodemailer, uploads) está en:

```text
../backend
```

Flujo típico en local:

```bash
# terminal 1
cd backend && npm run dev

# terminal 2
cd frontend && npm run dev
```

---

## Notas de seguridad (lado cliente)

- Formularios con límites de longitud y honeypot en contacto
- Enlaces externos validados a `http`/`https` cuando aplica
- Meta CSP básica en `index.html`
- La autorización real siempre la impone el backend

---

## Despliegue (Render)

Instrucciones paso a paso: **[DEPLOY-RENDER.md](./DEPLOY-RENDER.md)**

Resumen:

1. Despliega la API (`PortafolioBack`) como Web Service.
2. Despliega este repo como Static Site con `VITE_API_URL=https://TU-API.onrender.com/api`.
3. En la API, `CLIENT_URL` = URL del Static Site y `COOKIE_SAMESITE=none`.

---

## Autor

**Merwil Vegas** — Ingeniero en Informática  
Portafolio personal · Stack MERN · sistemas y robótica
