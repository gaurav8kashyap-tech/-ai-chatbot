from google import genai

from app.config.settings import settings
from app.models.chat_message import ChatMessage
from app.prompts.system_prompt import SYSTEM_PROMPT


class ChatService:

    def __init__(self):
        self.client = genai.Client(
            api_key=settings.gemini_api_key
        )
        # Temporary in-memory history
        # Later we'll replace this with session-based memory.
        self.history : list[ChatMessage] = []

    def get_response(self, message: str) -> str:
        # Store user message
        self.history.append(
            ChatMessage(
                role="User",
                content=message
            )
        )
         # Build prompt
        conversation = SYSTEM_PROMPT + "\n\n"

        for chat in self.history:
            conversation += f"{chat.role}: {chat.content}\n"

        conversation += "\nAssistant:"
         # Call Gemini
        response = self.client.models.generate_content(
            model="gemini-2.5-flash",
            contents=conversation
        )

        answer = response.text

        # Store assistant reply
        self.history.append(
            ChatMessage(
                role="Assistant",
                content=answer
            )
        )

        return answer