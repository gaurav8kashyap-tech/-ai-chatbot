from fastapi import FastAPI
from app.api.chat import router as chat_router

app = FastAPI(
    title="GenAI Chatbot API",
    version="1.0"
)

app.include_router(chat_router, prefix="/api", tags=["Chat"])


@app.get("/")
def home():
    return {"message": "Welcome"}