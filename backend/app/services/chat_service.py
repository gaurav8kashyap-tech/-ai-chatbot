from google import genai

from app.config.settings import settings
from app.prompts.system_prompt import SYSTEM_PROMPT


class ChatService:

    def __init__(self):
        self.client = genai.Client(
            api_key=settings.gemini_api_key
        )

    def get_response(self, message: str) -> str:

        prompt = f"""
{SYSTEM_PROMPT}

User:
{message}
"""

        response = self.client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return response.text