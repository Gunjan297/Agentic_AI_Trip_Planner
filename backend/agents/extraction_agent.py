import json
from .base_agent import BaseAgent

class ExtractionAgent(BaseAgent):
    """Agent responsible for extracting useful information from the user's prompt"""

    def extract_details(self, user_input: str) -> dict:
        
        # Added strict instruction for conciseness and raw JSON format
        system_prompt = (
            "You are a travel data extraction expert. Extract travel information and return ONLY valid raw JSON. "
            "Be extremely concise to save tokens. Do not wrap the output in markdown formatting or backticks."
        )

        # Added hard limits to 'interests' and 'overview'
        user_prompt = f"""Extract the following information from the user's travel request:

        User_Request : "{user_input}"

        Return a JSON object with EXACTLY this structure:
        {{
            "destination": "city, country",
            "duration": number of days (estimate if not specified, default 7),
            "budget": estimated budget in USD as a number (estimate if not specified, default 2000),
            "travel_type": "Adventure/Cultural/Relaxation/Family/Romantic/Business/Solo",
            "travelers": number of people (default 2),
            "interests": ["interest1", "interest2"], // MAXIMUM 3 interests
            "overview": "1 short sentence destination overview. MAXIMUM 20 words."
        }}
        Return ONLY the raw JSON object. Do not include ```json or ``` tags.
        """
        
        response = self.invoke(system_prompt, user_prompt)
        print(response)

        try:
            # Safer markdown stripping
            cleaned_response = response.strip()
            cleaned_response = cleaned_response.replace("```json", "").replace("```", "").strip()

            return json.loads(cleaned_response)
        
        except json.JSONDecodeError as e:
            print(f"JSON decode error: {e}")
            print(f"Response was: {response}")

            # Updated fallback data to match the new types and limits
            return {
                "destination": "unknown",
                "duration": 7,
                "budget": 2000,
                "travel_type": "General",
                "travelers": 2,
                "interests": ["sightseeing"],
                "overview": "Exciting destination to explore."
            }