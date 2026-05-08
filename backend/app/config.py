import os
from dotenv import load_dotenv

# Load .env file if it exists (for local development)
load_dotenv()

class Settings:
    # ✅ Safe: reads from environment variable, NOT hardcoded
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")

    GROQ_MODEL: str = "llama-3.1-70b-versatile"

    MAX_FILE_SIZE: int = 10 * 1024 * 1024  # 10MB
    ALLOWED_EXTENSIONS: list = [".pdf"]

    CHUNK_SIZE: int = 1000
    CHUNK_OVERLAP: int = 200

    SIMILARITY_TOP_K: int = 4
    SIMILARITY_THRESHOLD: float = 1.5

    TEMPERATURE: float = 0.7
    MAX_TOKENS: int = 1000
    MAX_CHAT_HISTORY: int = 10

settings = Settings()
