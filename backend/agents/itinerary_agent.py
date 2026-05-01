import json
from .base_agent import BaseAgent

class ItineraryAgent(BaseAgent):
    """Agent responsible for creating day-by-day itinerary"""
    
    def create_itinerary(self, travel_details: dict, places: list, restaurants: list) -> list:
        """Create detailed day-by-day itinerary using places and restaurants"""
        
        destination = travel_details.get('destination', 'Unknown')
        duration = travel_details.get('duration', 7)
        interests = travel_details.get('interests', [])
        budget = travel_details.get('budget', 2000)

        # Capped to 5 items to save input tokens
        places_summary = "\n".join([
            f"- {p.get('name', '')}: {p.get('category', '')} - {p.get('location', '')}"
            for p in places[:5]
        ]) if places else "No places data"
        
        # Capped to 5 items to save input tokens
        restaurants_summary = "\n".join([
            f"- {r.get('name', '')}: {r.get('cuisine', '')} - {r.get('budget_level', '')}"
            for r in restaurants[:5]
        ]) if restaurants else "No restaurants data"
        
        system_prompt = (
            "You are an expert itinerary planner creating realistic, well-paced daily schedules. "
            "Use the provided places and restaurants to create a cohesive plan. "
            "Return ONLY a valid raw JSON array. Be extremely concise to save tokens. "
            "Do not wrap the output in markdown formatting or backticks."
        )

        user_prompt = f"""Create a detailed day-by-day itinerary for {duration} days in {destination}.

        Available Places to Visit:
        {places_summary}

        Available Restaurants:
        {restaurants_summary}

        Travelers: {travel_details.get('travelers', 2)} people
        Interests: {', '.join(interests)}
        Budget: ${budget}

        Create a JSON array with daily plans.
        CRITICAL: Limit to EXACTLY 3 activities per day (Morning, Afternoon, Evening) to save space.
        [
            {{
                "day": 1,
                "title": "Short title",
                "activities": [
                    {{
                        "time": "9:00 AM",
                        "activity": "activity name",
                        "description": "1 short sentence describing what to do.",
                        "location": "specific location",
                        "duration": "2 hours",
                        "cost": "$20"
                    }}
                ],
                "meals": {{
                    "breakfast": "restaurant name",
                    "lunch": "restaurant name",
                    "dinner": "restaurant name"
                }},
                "estimated_cost": "$150",
                "tips": "1 short sentence with a daily tip."
            }}
        ]

        Return ONLY the raw JSON array, no other text."""

        response = self.invoke(system_prompt, user_prompt)
        
        try:
            # Safer, cleaner markdown stripping logic
            cleaned_response = response.strip()
            cleaned_response = cleaned_response.replace("```json", "").replace("```", "").strip()
            
            return json.loads(cleaned_response)
            
        except json.JSONDecodeError as e:
            print(f"JSON decode error in itinerary: {e}")
            print(f"Response was: {response}")
            return []