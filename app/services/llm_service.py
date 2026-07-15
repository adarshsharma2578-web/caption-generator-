from groq import Groq
from app.schemas.post_schema import ContentRequest
from app.core.config import settings

client = Groq(api_key=settings.GROQ_API_KEY)

def generate_social_post(request: ContentRequest) -> str:
    prompt = f"""
    Topic: {request.topic}
    Platform: {request.platform}
    Target Audience: {request.audience}
    Brand Voice: {request.brand_voice}
    
    Write a highly engaging social media post based on these parameters.
    """
    
    chat_completion = client.chat.completions.create(
        messages=[
            {"role": "system", "content": "You are an expert Social Media Strategist."},
            {"role": "user", "content": prompt}
        ],
        model="llama-3.1-8b-instant", 
        temperature=0.7,
    )
    
    return chat_completion.choices[0].message.content