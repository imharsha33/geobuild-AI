# GeoBuild AI – Smart Construction Location Advisor

AI-powered construction site suitability analysis with MCDA scoring, animated futuristic UI, and real-time GIS intelligence.

## Quick Start

**Docker (full stack):**
```bash
docker compose up --build
# Frontend: http://localhost:3000
# API Docs: http://localhost:8000/api/docs
```

**Manual:**
```bash
# Frontend
cd frontend && npm install && npm run dev

# Backend
cd backend && pip install -r requirements.txt && uvicorn main:app --reload
```

## Features
- 8 construction types (Hospital, School, Residential, Industry, Mall, Park, Office, Township)
- MCDA weighted suitability scoring per type
- Animated neural-network AI processing screen
- Interactive canvas heatmap with ranked zones
- Animated score gauges, metric bars, sparkline charts
- AI chat assistant for follow-up analysis
- PDF export & GeoJSON download endpoints
- PostGIS database for spatial queries

## Tech Stack
- **Frontend**: React 18, Vite, Canvas API, CSS animations, Orbitron/Rajdhani/JetBrains fonts
- **Backend**: FastAPI, Pydantic v2, MCDA engine, GeoPandas, OSMnx, Scikit-learn
- **Database**: PostgreSQL + PostGIS
- **Deploy**: Docker Compose, Vercel (frontend), GCP/AWS (backend)

## API
- `POST /api/analysis/run` — Run suitability analysis
- `GET /api/locations/suggest` — Location autocomplete
- `GET /api/reports/geojson/{zone_id}` — Download GeoJSON
