import os
from dotenv import load_dotenv
from google import genai
load_dotenv()


class LLMClient:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise RuntimeError(
                "GEMINI_API_KEY environment variable is not set."
            )

        self.client = genai.Client(
            api_key=api_key
        )

        self.model = "gemini-3.5-flash-lite"

    def generate(self, prompt: str) -> str:
        """
        Send a prompt to the LLM and return the generated text.
        """

        response = self.client.models.generate_content(
            model=self.model,
            contents=prompt
        )

        return response.text