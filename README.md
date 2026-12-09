# CampusEventos

Aplicación React para administrar eventos académicos, participantes e inscripciones. El proyecto utiliza React Router, Axios, Bootstrap 5, `json-server`, Jest y React Testing Library.

## Requisitos

- Node.js 18 o posterior.
- npm.

## Instalación y ejecución

```bash
npm install
```

Inicia el backend simulado en una terminal:

```bash
npm run server
```

Inicia la interfaz en otra terminal:

```bash
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`). La API está disponible en `http://localhost:3001`.

## Despliegue en Render

El archivo `render.yaml` permite configurar la API y el frontend como un Blueprint desde el repositorio. En Render, selecciona **New → Blueprint**, conecta este repositorio y revisa los servicios antes de aplicar. Los nombres del archivo coinciden con `eventos-acad-micos-1` (API) y `eventos-acad-micos-3` (frontend) para actualizar esos servicios existentes. Si tus servicios tienen otros nombres, edita `render.yaml` antes de sincronizarlo.

La configuración equivalente, si prefieres crear los servicios manualmente, es la siguiente.

### 1. API simulada (Web Service)

- **Root Directory:** vacío.
- **Build Command:** `npm install`
- **Start Command:** `npm run server`
- **Plan:** Free es suficiente para una demostración.

Render proporciona `PORT`; `server.js` lo usa automáticamente y escucha en `0.0.0.0`. Al terminar el despliegue, copia la URL pública del servicio, por ejemplo `https://eventos-api.onrender.com`.

### 2. Interfaz React (Static Site)

- **Root Directory:** vacío.
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variable:** `VITE_API_URL` con la URL pública de la API, por ejemplo `https://eventos-api.onrender.com`.
- No se configura Start Command para un Static Site.

Configura `VITE_API_URL` antes de desplegar el Static Site: Vite incorpora esta variable durante el build. Si la cambias después, vuelve a desplegar el frontend. El valor local alternativo sigue siendo `http://localhost:3001`.

`json-server` sirve como backend de demostración. En Render Free el almacenamiento del sistema de archivos es efímero; los cambios en `db.json` no deben considerarse persistentes. Para producción, reemplázalo por una API y base de datos persistentes.

## Pruebas y compilación

```bash
npm test
npm run build
```

`npm run test:ci` ejecuta la suite en modo secuencial con cobertura.

## Estructura

```text
src/
├── __tests__/       # Pruebas unitarias, de componentes e integración
├── components/      # Formularios, tarjetas y estados compartidos
├── pages/           # Vistas y flujos de eventos y participantes
├── services/        # Cliente Axios y acceso a la API REST
├── utils/           # Formato de fechas y errores
├── App.jsx          # Rutas principales
├── main.jsx         # Punto de entrada
└── styles.css       # Personalización responsive sobre Bootstrap
db.json              # Datos para json-server
```

## Funcionalidades

- Crear, listar, buscar, filtrar, editar y eliminar eventos.
- Registrar participantes con rol, correo y código/DNI; se rechazan correos y códigos duplicados.
- Inscribir participantes en eventos, evitando duplicados y respetando el cupo disponible.
- Consultar las inscripciones desde el detalle de cada evento.
- Estados de carga y mensajes de error para operaciones de API.
- Interfaz responsive con resumen visual, tarjetas por categoría, disponibilidad de cupos y filtros limpiables.

El control de inscripciones del frontend mejora la experiencia de usuario, pero un backend de producción también debe garantizar la unicidad y capacidad de forma atómica.
