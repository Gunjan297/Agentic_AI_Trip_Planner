import json
import os
from .base_agent import BaseAgent
from helper import Helper
from tavily import TavilyClient

class ServiceFinderAgent(BaseAgent):
    """Agent responsible for finding essential nearby services"""

    def __init__(self):
        super().__init__()
        tavily_key = os.getenv("TAVILY_API_KEY")
        self.tavily = TavilyClient(api_key=tavily_key) if tavily_key else None
        self.helper = Helper()

    def find_services(self, travel_details: dict) -> list:
        destination = travel_details.get('destination', 'Unknown')

        # Web search for essential services
        search_results = []
        if self.tavily:
            try:
                query = f"top hospitals 24/7 pharmacies essential services in {destination}"
                search_response = self.tavily.search(query, max_results=3)
                search_results = search_response.get('results', [])
            except Exception as e:
                print(f"Tavily search error: {e}")
        
        web_context = "\n".join([
            f"- {result.get('title', '')}: {result.get('content', '')[:150]}"
            for result in search_results[:3]
        ]) if search_results else "No web data available"

        system_prompt = (
            "You are a local travel expert focused on health, safety, and logistics. "
            "Use the web search results to provide accurate information about essential services. "
            "Return ONLY a valid raw JSON array. Be extremely concise to save tokens. "
            "Do not wrap the output in markdown formatting or backticks."
        )

        user_prompt = f"""Based on web search results, create a list of essential nearby services in {destination}.

            Web Search Results:
            {web_context}

            Create a JSON array of EXACTLY 5 services (mix of hospitals, pharmacies, and police stations) with this exact structure:
            [
                {{
                    "name": "Service name",
                    "type": "Hospital/Pharmacy/Police Station/Other",
                    "description": "1 short sentence. MAXIMUM 15 words.",
                    "location": "specific area/district",
                    "operating_hours": "24/7 or specific hours",
                    "contact_info": "phone number or 'N/A'",
                    "coordinates": "approximate lat,long if known or 'N/A'"
                }}
            ]

        Return ONLY the raw JSON array, no other text."""

        response = self.invoke(system_prompt, user_prompt)

        try:
            cleaned_response = response.strip()
            cleaned_response = cleaned_response.replace("```json", "").replace("```", "").strip()
            services = json.loads(cleaned_response)
            
            for i, service in enumerate(services):
                if i < len(search_results) and 'url' in search_results[i]:
                    service['source_url'] = search_results[i]['url']
                
                # Add Google Maps link
                service['maps_link'] = self.helper.get_maps_link(service.get('name', ''), destination)
                
            return services
        except json.JSONDecodeError as e:
            print(f"JSON decode error in service finder agent : {e}")
            print(f"Response was: {response}")
            return []