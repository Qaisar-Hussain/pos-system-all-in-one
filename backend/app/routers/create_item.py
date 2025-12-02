from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.storage import items_db

router = APIRouter()

# Pydantic model for POST request body
class CreateItemRequest(BaseModel):
    name: str
    description: Optional[str] = None
    price: float

class ItemResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float

# POST endpoint - Create a new item
@router.post("/", response_model=ItemResponse, status_code=201)
async def create_item(item: CreateItemRequest):
    """
    Create a new item
    Simple POST request endpoint
    """
    # Generate a new ID
    new_id = max([item["id"] for item in items_db], default=0) + 1
    
    # Create new item
    new_item = {
        "id": new_id,
        "name": item.name,
        "description": item.description,
        "price": item.price
    }
    
    # Add to database (in-memory for demo)
    items_db.append(new_item)
    
    return new_item

