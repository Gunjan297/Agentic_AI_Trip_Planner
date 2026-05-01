import json
import os
from .base_agent import BaseAgent
from helper import Helper
from tavily import TavilyClient

class PlaceAgent(BaseAgent):

    def __init__(self):
        super().__init__()
        tavily_key = os.getenv("TAVILY_API_KEY")
        self.tavily = TavilyClient(api_key=tavily_key) if tavily_key else None
        self.helper = Helper()

    def find_places(self, travel_details:dict) -> list:
        """Find top places to visit with real data from web search"""
        
        destination = travel_details.get('destination', 'Unknown')
        duration = travel_details.get('duration', 7)
        interests = travel_details.get('interests', [])

        # Web search for real places
        search_results = []
        if self.tavily:
            try:
                # Reduced max_results to 3 to save input tokens
                query = f"top tourist attractions places to visit in {destination} {' '.join(interests[:3])}"
                search_response = self.tavily.search(query, max_results=3)
                search_results = search_response.get('results', [])
            except Exception as e:
                print(f"Tavily search error: {e}")
        
        # Trimmed context to 150 characters to save tokens
        web_context = "\n".join([
            f"- {result.get('title', '')}: {result.get('content', '')[:150]}"
            for result in search_results[:3]
        ]) if search_results else "No web data available"

        # Added explicit formatting constraints
        system_prompt = (
            "You are a local travel expert with deep knowledge of tourist attractions. "
            "Use the web search results to provide accurate, real information about places. "
            "Return ONLY a valid raw JSON array. Be extremely concise to save tokens. "
            "Do not wrap the output in markdown formatting or backticks."
        )

        # Capped to 5 places, shortened descriptions, and limited tips length
        user_prompt = f"""Based on web search results and your knowledge, create a detailed list of must-visit places in {destination} for a {duration}-day trip.

            Web Search Results:
            {web_context}

            Interests: {', '.join(interests)}
            Budget level: ${travel_details.get('budget', 2000)}

            Create a JSON array of EXACTLY 5 places with this exact structure:
            [
                {{
                    "name": "Place name",
                    "description": "1 short sentence. MAXIMUM 15 words.",
                    "category": "Museum/Landmark/Park/Market/Temple/etc",
                    "location": "specific area/district in the city",
                    "how_to_reach": "brief transit info",
                    "best_time": "morning/afternoon/evening",
                    "duration": "1-2 hours",
                    "entry_fee": "$20 or 'Free'",
                    "rating": 4.5,
                    "tips": "1 short tip (max 10 words)",
                    "coordinates": "approximate lat,long if known or 'N/A'"
                }}
            ]

        Return ONLY the raw JSON array, no other text."""

        response = self.invoke(system_prompt, user_prompt)

        try:
            # Safer, cleaner markdown stripping logic
            cleaned_response = response.strip()
            cleaned_response = cleaned_response.replace("```json", "").replace("```", "").strip()

            places = json.loads(cleaned_response)
            
            # Add image URLs from Google and Maps links
            for i, place in enumerate(places):
                if i < len(search_results) and 'url' in search_results[i]:
                    place['source_url'] = search_results[i]['url']
                
                # Get image from Google Custom Search
                place_query = f"{place.get('name', '')} {destination} landmark"
                images = self.helper.search_images(place_query)
                
                # Fixed deprecated Unsplash URL with a working static fallback image (travel/landscape)
                fallback_img = "https://images.unsplash.com/photo-1488646953014-c8cb21422703?auto=format&fit=crop&w=800&q=80"
                place['image_url'] = images[0] if images else fallback_img
                
                # Add Google Maps link
                place['maps_link'] = self.helper.get_maps_link(place.get('name', ''), destination)
                place['image_search'] = f"{place.get('name', '')} {destination} tourist attraction"
                
            return places
        except json.JSONDecodeError as e:
            print(f"JSON decode error in place agent : {e}")
            print(f"Response was: {response}")
            return []