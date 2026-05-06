from .base_agent import BaseAgent
import json

class ElderlyAgent(BaseAgent):

    def create_elderly_plan(self, user_input: str):

        system_prompt = """
You are an expert elderly travel planner.

STRICT RULES:
- Max 3 activities per day
- Add rest after every activity
- Avoid long walking
- Prefer taxi / cab
- Avoid crowded places
- Use accessible locations

Return ONLY JSON.

FORMAT:
{
  "destination": "",
  "duration": 5,
  "itinerary": [
    {
      "day": 1,
      "activities": [
        {
          "time": "9:00 AM",
          "activity": "",
          "description": "",
          "rest_stop": true
        }
      ]
    }
  ]
}
"""

        user_prompt = f"""
User Request:
{user_input}

Create a full elderly-friendly travel plan.
"""

        response = self.invoke(system_prompt, user_prompt)
        print("🧠 RAW MODEL RESPONSE:", response)
        if not response:
          raise ValueError("model returned empty response")
        
        try:
            cleaned = response.replace("```json", "").replace("```", "").strip()

            # 🔥 extract only JSON part
            start = cleaned.find("{")
            end = cleaned.rfind("}") + 1

            if start == -1 or end == -1:
                raise ValueError("No JSON found")

            cleaned = cleaned[start:end]

            return json.loads(cleaned)

        except Exception as e:
            print("❌ JSON ERROR:", e)
            print("🔴 RAW RESPONSE:", response)

            return {
                "destination": "Fallback Destination",
                "duration": 3,
                "itinerary": [
                    {
                        "day": 1,
                        "activities": [
                            {
                                "time": "10:00 AM",
                                "activity": "Relaxed sightseeing",
                                "description": "Easy-paced activity with minimal walking",
                                "rest_stop": True
                            }
                        ]
                    }
                ]
            }