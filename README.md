# TaskFlow — Gestor de Tareas y Proyectos

Aplicación full-stack para organizar tareas personales agrupadas por proyecto, con un dashboard de métricas en tiempo real.

## Características

- CRUD completo de tareas y proyectos
- Filtros por estado (pendiente, en progreso, completada)
- Dashboard con métricas: total de tareas, vencidas, % de avance y gráfico de tareas por estado
- API REST documentada automáticamente (Swagger UI en `/docs`)
- Interfaz responsiva construida con React

## Stack técnico

**Frontend:** React, Vite, Axios, Recharts
**Backend:** FastAPI, SQLAlchemy, SQLite
**Otros:** Pydantic, CORS

## Capturas

*(Agrega aquí 2-3 capturas de pantalla del dashboard y del tablero de tareas, o un GIF corto del flujo de uso. Esto es lo primero que mira un reclutador.)*

## Cómo ejecutar el proyecto localmente

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # En Windows: venv\Scripts\activate
pip install -r requirements.txt
python seed.py                 # opcional: crea datos de ejemplo para la demo
uvicorn main:app --reload
```

La API queda disponible en `http://localhost:8000` y la documentación interactiva en `http://localhost:8000/docs`.

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

## Arquitectura del proyecto

```
taskflow/
├── backend/
│   ├── main.py        # Endpoints de la API (FastAPI)
│   ├── models.py      # Modelos de SQLAlchemy (Project, Task)
│   ├── schemas.py     # Esquemas de validación (Pydantic)
│   ├── crud.py        # Lógica de acceso a datos
│   ├── database.py    # Configuración de la base de datos
│   └── seed.py         # Script para poblar datos de ejemplo
└── frontend/
    └── src/
        ├── components/  # Componentes de React (Sidebar, Dashboard, TaskCard, etc.)
        ├── api.js        # Cliente HTTP (Axios)
        └── App.jsx       # Componente raíz y manejo de estado
```

## Decisiones de diseño

El backend usa SQLite por simplicidad de configuración (no requiere un servidor de base de datos externo), pero al estar construido sobre SQLAlchemy se puede migrar a PostgreSQL cambiando una sola línea en `database.py`.

## Posibles mejoras futuras

- Autenticación de usuarios (JWT)
- Tablero estilo Kanban con arrastrar y soltar entre estados
- Notificaciones de tareas próximas a vencer
- Despliegue del frontend en Vercel y del backend en Render o Railway
