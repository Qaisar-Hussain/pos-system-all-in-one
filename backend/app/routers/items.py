from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.storage import items_db

router = APIRouter()

# Pydantic models for request/response
class Item(BaseModel):
    name: str
    description: Optional[str] = None
    price: float

class ItemResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float

# GET endpoint - Get all items
@router.get("/", response_model=List[ItemResponse])
async def get_items():
    """
    Get all items
    Simple GET request endpoint
    """
    return items_db

# GET endpoint - Get single item by ID
@router.get("/{item_id}", response_model=ItemResponse)
async def get_item(item_id: int):
    """
    Get a single item by ID
    Simple GET request endpoint with path parameter
    """
    item = next((item for item in items_db if item["id"] == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

