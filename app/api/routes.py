from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.schemas.post_schema import ContentRequest, ContentResponse
from app.db.database import get_db
from app.models.post_model import Post
from app.services.llm_service import generate_social_post

router = APIRouter()

@router.post("/generate", response_model=ContentResponse)
def generate_and_save_post(request: ContentRequest, db: Session = Depends(get_db)):
    # 1. Generate text using Groq
    generated_text = generate_social_post(request)
    
    # 2. Save to Database
    new_post = Post(
        topic=request.topic,
        platform=request.platform,
        generated_content=generated_text
    )
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    
    # 3. Return to React
    return new_post