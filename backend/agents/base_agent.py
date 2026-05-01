import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
from dotenv import load_dotenv

load_dotenv()

class BaseAgent:
    """Base Agent using Google Gemini (Free Tier)"""

    def __init__(self):
        # Swapped AzureChatOpenAI for ChatGoogleGenerativeAI
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash", # Fast, reliable, and free
            api_key=os.getenv("GOOGLE_API_KEY"),
            temperature=0.7,
            max_tokens=8192
        )

    def invoke(self, system_prompt:str, user_prompt:str) -> str:
        """Invoke the LLM with user and system prompt"""
        messages = [
            SystemMessage(content=system_prompt),
            HumanMessage(content=user_prompt)
        ]

        response = self.llm.invoke(messages)

        return response.content