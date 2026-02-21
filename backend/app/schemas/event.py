from pydantic import BaseModel

class EventCreate(BaseModel):
    title: str
    description: str
    total_seats: int
    # image_url: str | None = None  # new field
    
class EventResponse(BaseModel):
    id: int
    title: str
    description: str
    total_seats: int
    available_seats: int

    class Config:
        from_attributes = True
