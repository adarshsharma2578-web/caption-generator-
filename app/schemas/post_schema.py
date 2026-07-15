from pydantic import BaseModel

class ContentRequest(BaseModel):
    topic: str
    platform: str
    audience: str
    brand_voice: str

class ContentResponse(BaseModel):
    id: int
    topic: str
    platform: str
    generated_content: str