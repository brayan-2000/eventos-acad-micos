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
