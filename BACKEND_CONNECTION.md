FastAPI backend connection instructions
=====================================

Follow these steps to connect a FastAPI backend (hosted on Render) with this Vite React frontend (deployed to Vercel).

1) Environment variable (frontend)
 - Set `VITE_API_URL` in your Vercel Project Settings (Preview & Production) to the full base URL of your Render service, e.g. `https://my-backend.onrender.com`.
 - Vite bakes `import.meta.env.VITE_API_URL` at build-time; ensure the value is present during Vercel builds.

2) CORS (backend)
 - Use FastAPI's CORSMiddleware and allow your Vercel origin(s).

Example `app/main.py` snippet:

```python
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-vercel-app.vercel.app"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

@app.get('/health')
def health():
    return {"ok": True}

# Example transacciones endpoints (simplified)
from pydantic import BaseModel
from typing import List, Optional

class Linea(BaseModel):
    id_cuenta: int
    descripcion_linea: Optional[str]
    debe: float = 0
    haber: float = 0

class TransaccionCreate(BaseModel):
    fecha_tsc: str
    glosa: Optional[str]
    lineas: List[Linea]

@app.post('/transacciones')
def crear_transaccion(payload: TransaccionCreate):
    # persist and return JSON
    return {"ok": True, "id_tsc": 1}

@app.delete('/transacciones/{id_tsc}')
def eliminar_transaccion(id_tsc: int):
    # delete and return JSON confirmation (avoid empty body)
    return {"ok": True, "detail": "deleted"}
```

Notes:
 - Prefer returning a small JSON body on DELETE (e.g., `{"ok":true}`) so the frontend can always parse the response. If you return 204 No Content, the frontend handles it but returning JSON is simpler.
 - If you use cookies for auth, add `allow_credentials=True` and set `credentials: 'include'` in fetch calls (and update `httpClient` to forward credentials).

3) Run locally
 - Backend: `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`
 - Frontend: `npm run dev`

4) Deploying
 - Backend (Render): create a Web Service pointing to your repo; use the `uvicorn` start command and ensure the service's health check (e.g., `/health`) passes.
 - Frontend (Vercel): configure `VITE_API_URL` in Project Settings, then deploy.

5) Troubleshooting
 - CORS errors: confirm `Access-Control-Allow-Origin` matches your Vercel URL and preflight OPTIONS is allowed.
 - Mixed content: ensure backend uses HTTPS when frontend served over HTTPS.
 - Empty DELETE responses: either return JSON or the frontend will get `null` (handled by the client helper).
