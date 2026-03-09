# FortAI-API

Mini app web con estado en memoria y API para leer/modificar el valor.

## Endpoints

- `GET /healthz` -> healthcheck para Render.
- `GET /api/state` -> obtiene el estado actual.
- `PUT /api/state` -> actualiza el estado (`{ "value": ... }`).

## Desarrollo local

```bash
npm install
npm start
```

App: `http://localhost:3000`

## Deploy en Render

1. Subir este proyecto a GitHub.
2. En Render, crear **New Web Service** y conectar el repo.
3. Render puede usar `render.yaml` automaticamente.
4. Si pide comandos manuales:
   - Build Command: `npm install`
   - Start Command: `npm start`

Nota: el estado se guarda en memoria; se pierde al reiniciar o redeployar.
