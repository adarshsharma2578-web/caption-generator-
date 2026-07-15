from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import routes
from app.db.database import engine, Base
# Create database tables automatically if they don't exist
Base.metadata.create_all(bind=engine)

app = FastAPI()

# 1. Setup CORS to allow React to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Your Vite/React URL
    allow_credentials=True,
    allow_methods=["*"], # Allows POST, GET, OPTIONS, etc.
    allow_headers=["*"],
)

# 2. Attach your routes (endpoints) to the app
app.include_router(routes.router, prefix="/api")