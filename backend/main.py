from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="POS System API",
    description="Point of Sale System API - API First Development",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

# CORS middleware for headless architecture
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "POS System API", "version": "1.0.0"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "pos-api"}

# Import routers
from app.routers import items, create_item

# Register routers
app.include_router(items.router, prefix="/api/items", tags=["items"])
app.include_router(create_item.router, prefix="/api/create-item", tags=["create-item"])

# Import routers (to be created)
# from app.routers import products, sales, inventory, auth

# app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
# app.include_router(products.router, prefix="/api/products", tags=["products"])
# app.include_router(sales.router, prefix="/api/sales", tags=["sales"])
# app.include_router(inventory.router, prefix="/api/inventory", tags=["inventory"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

