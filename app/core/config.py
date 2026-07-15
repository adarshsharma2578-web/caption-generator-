from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    GROQ_API_KEY: str = "default_key_or_empty"
    
    class Config:
        env_file = ".env"

settings = Settings()