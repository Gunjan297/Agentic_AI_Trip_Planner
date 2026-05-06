import json
import os
from .base_agent import BaseAgent
from tavily import TavilyClient

class EmergencyAgent(BaseAgent):
    """Agent responsible for gathering SOS and emergency contacts"""

    def __init__(self):
        super().__init__()
        tavily_key = os.getenv("TAVILY_API_KEY")
        self.tavily = TavilyClient(api_key=tavily_key) if tavily_key else None

    def get_emergency_info(self, travel_details: dict) -> dict:
        destination = travel_details.get('destination', 'Unknown')

        search_results = []
        if self.tavily:
            try:
                query = f"emergency numbers police ambulance fire tourist helpline in {destination}"
                search_response = self.tavily.search(query, max_results=3)
                search_results = search_response.get('results', [])
            except Exception as e:
                print(f"Tavily search error: {e}")

        web_context = "\n".join([
            f"- {result.get('title', '')}: {result.get('content', '')[:150]}"
            for result in search_results[:3]
        ]) if search_results else "No web data available"

        system_prompt = (
            "You are a travel safety expert. "
            "Use the web search results to provide accurate emergency contact information. "
            "Return ONLY a valid raw JSON object. Be extremely concise to save tokens. "
            "Do not wrap the output in markdown formatting or backticks."
        )

        user_prompt = f"""Based on web search results, compile emergency contact information for {destination}.

            Web Search Results:
            {web_context}

            Create a JSON object with this exact structure:
            {{
                "police": "number",
                "ambulance": "number",
                "fire": "number",
                "tourist_helpline": "number or 'N/A'",
                "general_advice": "1 short safety tip. MAXIMUM 15 words."
            }}

        Return ONLY the raw JSON object, no other text."""

        response = self.invoke(system_prompt, user_prompt)

        try:
            cleaned_response = response.strip()
            cleaned_response = cleaned_response.replace("```json", "").replace("```", "").strip()
            return json.loads(cleaned_response)
        except json.JSONDecodeError as e:
            print(f"JSON decode error in emergency agent : {e}")
            print(f"Response was: {response}")
            return {}