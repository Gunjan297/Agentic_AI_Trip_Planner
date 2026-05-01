import json
import os
from .base_agent import BaseAgent
from helper import Helper
from tavily import TavilyClient

class HotelsAgent(BaseAgent):
    """Agent responsible for finding hotels with web search"""
    
    def __init__(self):
        super().__init__()
        tavily_key = os.getenv("TAVILY_API_KEY")
        self.tavily = TavilyClient(api_key=tavily_key) if tavily_key else None
        self.helper = Helper()
    
    def find_hotels(self, travel_details: dict) -> list:
        """Find hotel recommendations with real data"""
        
        destination = travel_details.get('destination', 'Unknown')
        budget = travel_details.get('budget', 2000)
        duration = travel_details.get('duration', 7)
        travelers = travel_details.get('travelers', 2)
        travel_type = travel_details.get('travel_type', 'General')
        
        # Web search for real hotels
        search_results = []
        if self.tavily:
            try:
                # Reduced max_results to 3 to save input tokens
                query = f"best hotels to stay in {destination} accommodation reviews"
                search_response = self.tavily.search(query, max_results=3)
                search_results = search_response.get('results', [])
            except Exception as e:
                print(f"Tavily search error: {e}")
        
        # Shortened context character limit to save tokens
        web_context = "\n".join([
            f"- {result.get('title', '')}: {result.get('content', '')[:150]}"
            for result in search_results[:3]
        ]) if search_results else "No web data available"
        
        # Added token-saving and anti-markdown instructions
        system_prompt = (
            "You are a hotel and accommodation expert. Use web search results to recommend real hotels. "
            "Return ONLY valid raw JSON array. Be extremely concise to save tokens. "
            "Do not wrap the output in markdown formatting or backticks."
        )
        
        # Capped to 3 hotels, shortened descriptions, and limited amenities array
        user_prompt = f"""Based on web search results, recommend hotels in {destination} for {travelers} travelers, {duration} days.

Web Search Results:
{web_context}

Total Budget: ${budget}
Travel Type: {travel_type}

Create a JSON array of EXACTLY 3 hotels across different budget ranges:
[
    {{
        "name": "Hotel name",
        "category": "Budget/3-Star/4-Star/5-Star/Boutique",
        "description": "1 short sentence. MAXIMUM 15 words.",
        "location": "neighborhood/area",
        "price_per_night": "$100",
        "total_estimated": "$700",
        "rating": 4.5,
        "amenities": ["WiFi", "Pool", "Gym"], // MAXIMUM 3 amenities
        "room_type": "Standard Double",
        "proximity": "near main attraction",
        "booking_tip": "best platform",
        "source_url": "url or N/A"
    }}
]

Return ONLY the raw JSON array. Do not include ```json or ``` tags."""
        
        response = self.invoke(system_prompt, user_prompt)
        
        try:
            # Safer, cleaner markdown stripping logic
            cleaned_response = response.strip()
            cleaned_response = cleaned_response.replace("```json", "").replace("```", "").strip()
            
            hotels = json.loads(cleaned_response)
            
            # Add image URLs from Google and Maps links
            for i, hotel in enumerate(hotels):
                if i < len(search_results) and 'url' in search_results[i]:
                    hotel['source_url'] = search_results[i]['url']
                
                # Get image from Google Custom Search
                hotel_query = f"{hotel.get('name', '')} {destination} hotel"
                images = self.helper.search_images(hotel_query)
                
                # Fixed deprecated Unsplash URL with a working static fallback image
                fallback_img = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
                hotel['image_url'] = images[0] if images else fallback_img
                
                # Add Google Maps link
                hotel['maps_link'] = self.helper.get_maps_link(hotel.get('name', ''), destination)
            
            return hotels
            
        except json.JSONDecodeError as e:
            print(f"JSON decode error in hotels: {e}")
            print(f"Response was: {response}")
            return []