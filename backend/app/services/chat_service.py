from google import genai

from app.config.settings import settings


class ChatService:

    def __init__(self):
        self.client = genai.Client(api_key=settings.gemini_api_key)

    def get_response(self, message: str) -> str:
        response = self.client.models.generate_content(
            model="gemini-2.5-flash",
            contents=message
        )

        return response.text