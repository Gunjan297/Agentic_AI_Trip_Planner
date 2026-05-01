import json
import os
from .base_agent import BaseAgent
from helper import Helper
from tavily import TavilyClient

class RestaurantsAgent(BaseAgent):
    """Agent responsible for finding restaurants with web search"""
    
    def __init__(self):
        super().__init__()
        tavily_key = os.getenv("TAVILY_API_KEY")
        self.tavily = TavilyClient(api_key=tavily_key) if tavily_key else None
        self.helper = Helper()
    
    def find_restaurants(self, travel_details: dict) -> list:
        """Find restaurant recommendations with real data"""
        
        destination = travel_details.get('destination', 'Unknown')
        budget = travel_details.get('budget', 2000)
        interests = travel_details.get('interests', [])
        travelers = travel_details.get('travelers', 2)
        
        # Web search for real restaurants
        search_results = []
        if self.tavily:
            try:
                # Reduced max_results to 3 to save input tokens
                query = f"best restaurants to eat in {destination} local cuisine food"
                search_response = self.tavily.search(query, max_results=3)
                search_results = search_response.get('results', [])
            except Exception as e:
                print(f"Tavily search error: {e}")
        
        # Trimmed context to 150 characters to save tokens
        web_context = "\n".join([
            f"- {result.get('title', '')}: {result.get('content', '')[:150]}"
            for result in search_results[:3]
        ]) if search_results else "No web data available"
        
        # Added token-saving and anti-markdown instructions
        system_prompt = (
            "You are a food and dining expert with extensive knowledge of restaurants worldwide. "
            "Use web search results to provide accurate information about real restaurants. "
            "Return ONLY a valid raw JSON array. Be extremely concise to save tokens. "
            "Do not wrap the output in markdown formatting or backticks."
        )
        
        # Capped to 5 restaurants, shortened descriptions, and limited specialties
        user_prompt = f"""Based on web search results, recommend restaurants in {destination} for {travelers} travelers.

        Web Search Results:
        {web_context}

        Budget: ${budget} total trip budget
        Preferences: {', '.join(interests)}

        Create a JSON array of EXACTLY 5 restaurants across different budget ranges:
        [
            {{
                "name": "Restaurant name",
                "cuisine": "type of cuisine",
                "description": "1 short sentence about what makes it special. MAXIMUM 15 words.",
                "budget_level": "Budget/Mid-range/Fine Dining",
                "avg_cost_per_person": "$25-50",
                "location": "specific area/address",
                "rating": 4.5,
                "specialties": ["dish1", "dish2"], // MAXIMUM 3 specialties
                "atmosphere": "casual/romantic/family-friendly/upscale/traditional",
                "best_time": "lunch/dinner/both/breakfast",
                "reservation_needed": true,
                "image_search": "restaurant name + city for image search",
                "source_url": "url or N/A"
            }}
        ]

        Return ONLY the raw JSON array, no other text. Do not include ```json or ``` tags."""
        
        response = self.invoke(system_prompt, user_prompt)
        
        try:
            # Safer, cleaner markdown stripping logic
            cleaned_response = response.strip()
            cleaned_response = cleaned_response.replace("```json", "").replace("```", "").strip()
            
            restaurants = json.loads(cleaned_response)
            
            # Add image URLs from Google and Maps links
            for i, restaurant in enumerate(restaurants):
                if i < len(search_results) and 'url' in search_results[i]:
                    restaurant['source_url'] = search_results[i]['url']
                
                # Get image from Google Custom Search
                restaurant_query = f"{restaurant.get('name', '')} {destination} restaurant food"
                images = self.helper.search_images(restaurant_query)
                
                # Fixed deprecated Unsplash URL with a working static fallback image (nice restaurant interior)
                fallback_img = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                restaurant['image_url'] = images[0] if images else fallback_img
                
                # Add Google Maps link
                restaurant['maps_link'] = self.helper.get_maps_link(restaurant.get('name', ''), destination)
            
            return restaurants
        except json.JSONDecodeError as e:
            print(f"JSON decode error in restaurants: {e}")
            print(f"Response was: {response}")
            return []