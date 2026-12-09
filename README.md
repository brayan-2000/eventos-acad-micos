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

Abre la URL que muestra Vite (por defecto `http://localhost:5173`). Vite reenvía las peticiones `/api` al backend local de `http://localhost:3001`.

## Despliegue en Render

El proyecto está configurado como **un solo Web Service**: Render compila React y ejecuta el servidor que sirve la web en `/` y la API bajo `/api`.

El archivo `render.yaml` configura el servicio `eventos-acad-micos-final` como Blueprint. En Render, selecciona **New → Blueprint**, conecta este repositorio en la rama `main` y revisa la configuración antes de aplicarla. Si prefieres configurarlo manualmente, crea un **Web Service** con:

- **Root Directory:** vacío.
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm run server`
- **Plan:** Free es suficiente para una demostración.
- No necesitas configurar `VITE_API_URL` para este despliegue: el frontend y la API comparten el mismo dominio.

La página se abre en la URL raíz del Web Service. La API queda disponible en `/api/events`, `/api/participants` y `/api/registrations`. Render proporciona `PORT`; `server.js` escucha en ese puerto. `VITE_API_URL` es opcional y, si se define, debe ser el origen de la API (sin ruta); el cliente agrega `/api`.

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
