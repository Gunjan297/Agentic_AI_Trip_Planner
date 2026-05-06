import os
import re
import json
from datetime import datetime, timedelta

import requests
from .base_agent import BaseAgent
from helper import Helper


class FlightsAgent(BaseAgent):

    def __init__(self):
        super().__init__()
        self.api_key = os.getenv("AVIATIONSTACK_API_KEY")
        self.helper = Helper()

        # Cache to reduce repeated lookups
        self.iata_cache = {}

        # Small fast mapping for common cities
        self.city_to_iata = {
            "delhi": "DEL",
            "new delhi": "DEL",
            "mumbai": "BOM",
            "bombay": "BOM",
            "jaipur": "JAI",
            "kathmandu": "KTM",
            "bangalore": "BLR",
            "bengaluru": "BLR",
            "kolkata": "CCU",
            "calcutta": "CCU",
            "chennai": "MAA",
            "madras": "MAA",
            "hyderabad": "HYD",
            "pune": "PNQ",
            "goa": "GOI",
            "ahmedabad": "AMD",
            "surat": "STV",
            "kochi": "COK",
            "cochin": "COK",
            "thiruvananthapuram": "TRV",
            "trivandrum": "TRV",
            "lucknow": "LKO",
            "varanasi": "VNS",
            "noida": "DEL",
            "gurgaon": "DEL",
            "gurugram": "DEL",
            "paris": "CDG",
            "london": "LHR",
            "tokyo": "HND",
            "sydney": "SYD",
            "singapore": "SIN",
            "dubai": "DXB",
            "bangkok": "BKK",
            "new york": "JFK",
            "toronto": "YYZ",
            "kathmandu, nepal": "KTM",
            "paris, france": "CDG",
        }

    def _normalize_city(self, city):
        if not city:
            return ""
        city = str(city).strip().lower()
        city = re.sub(r"\(.*?\)", "", city)   # remove parentheses text
        city = city.split(",")[0].strip()     # keep city before country
        city = re.sub(r"\s+", " ", city)
        return city

    def _looks_like_iata(self, value):
        return isinstance(value, str) and len(value.strip()) == 3 and value.strip().isalpha()

    def get_iata_code(self, city):
        """
        Resolve city/name to IATA code.
        Uses:
        1) direct IATA input like DEL
        2) cache
        3) local mapping
        4) Aviationstack airport search
        """
        if not city:
            return None

        raw = str(city).strip()

        # direct IATA code already supplied
        if self._looks_like_iata(raw):
            return raw.upper()

        normalized = self._normalize_city(raw)
        if not normalized:
            return None

        # cache hit
        if normalized in self.iata_cache:
            return self.iata_cache[normalized]

        # local mapping hit
        if normalized in self.city_to_iata:
            code = self.city_to_iata[normalized]
            self.iata_cache[normalized] = code
            return code

        # optional airport lookup via Aviationstack
        code = self._resolve_iata_with_aviationstack(normalized)
        if code:
            self.iata_cache[normalized] = code
            return code

        return None

    def _resolve_iata_with_aviationstack(self, city):
        """
        Try to resolve an IATA code using Aviationstack airport search.
        This is a best-effort lookup. If the endpoint or data is unavailable,
        it safely returns None.
        """
        if not self.api_key or not city:
            return None

        try:
            url = "http://api.aviationstack.com/v1/airports"
            params = {
                "access_key": self.api_key,
                "search": city,
                "limit": 5,
            }

            response = requests.get(url, params=params, timeout=15)
            data = response.json().get("data", [])

            if not isinstance(data, list):
                return None

            # Prefer exact city/airport matches first
            for item in data:
                if not isinstance(item, dict):
                    continue

                code = item.get("iata_code") or item.get("iata")
                if not code:
                    continue

                airport_name = str(item.get("airport_name", "")).lower()
                city_name = str(item.get("city_name", "")).lower()
                country_name = str(item.get("country_name", "")).lower()

                if city in city_name or city in airport_name or city in country_name:
                    return str(code).upper()

            # Fallback to first valid IATA code
            for item in data:
                if not isinstance(item, dict):
                    continue
                code = item.get("iata_code") or item.get("iata")
                if code and self._looks_like_iata(str(code)):
                    return str(code).upper()

        except Exception as e:
            print(f"⚠️ Aviationstack airport lookup failed for '{city}': {e}")

        return None

    def _format_time(self, dt_value):
        if not dt_value:
            return "N/A"
        try:
            # Handles ISO timestamps like 2026-05-01T10:30:00+00:00
            dt = datetime.fromisoformat(str(dt_value).replace("Z", "+00:00"))
            return dt.strftime("%H:%M")
        except Exception:
            text = str(dt_value).strip()
            return text[:16] if len(text) > 16 else text

    def _format_duration(self, departure_value, arrival_value):
        try:
            dep = datetime.fromisoformat(str(departure_value).replace("Z", "+00:00"))
            arr = datetime.fromisoformat(str(arrival_value).replace("Z", "+00:00"))
            if arr < dep:
                arr = arr + timedelta(days=1)
            delta = arr - dep
            total_minutes = int(delta.total_seconds() // 60)
            hours = total_minutes // 60
            minutes = total_minutes % 60
            if hours > 0 and minutes > 0:
                return f"{hours}h {minutes}m"
            if hours > 0:
                return f"{hours}h"
            return f"{minutes}m"
        except Exception:
            return "N/A"

    def _image_for_airline(self, airline_name):
        try:
            if not airline_name:
                return "https://images.unsplash.com/photo-1504198453319-5ce911bafcde"
            images = self.helper.search_images(f"{airline_name} airplane")
            return images[0] if images else "https://images.unsplash.com/photo-1504198453319-5ce911bafcde"
        except Exception:
            return "https://images.unsplash.com/photo-1504198453319-5ce911bafcde"

    def _build_estimated_fallback(self, origin_label, destination_label, origin_code, destination_code):
        """
        Local non-LLM fallback.
        These are clearly marked as estimated suggestions, not live inventory.
        """
        now = datetime.now()
        route_label = f"{origin_label} → {destination_label}"

        suggestions = [
            ("Morning Saver", 2, 45, "Book early morning for lower fares"),
            ("Midday Flex", 5, 15, "Check baggage rules before booking"),
            ("Evening Comfort", 8, 30, "Confirm terminal and airport transfer time"),
        ]

        results = []
        for idx, (label, add_hours, add_minutes, tip) in enumerate(suggestions, start=1):
            dep = now + timedelta(hours=add_hours, minutes=add_minutes)
            arr = dep + timedelta(hours=2 + idx, minutes=15)

            results.append({
                "airline": f"Estimated Option {idx}",
                "route": route_label if origin_label and destination_label else f"{origin_code} → {destination_code}",
                "departure": dep.strftime("%H:%M"),
                "arrival": arr.strftime("%H:%M"),
                "duration": self._format_duration(dep.isoformat(), arr.isoformat()),
                "price": "Check live fare",
                "class": "Economy",
                "booking_tip": tip,
                "image_url": "https://images.unsplash.com/photo-1504198453319-5ce911bafcde",
            })

        return results

    def _format_api_flights(self, flights_data, origin_code, destination_code):
        results = []

        for flight in flights_data[:3]:
            if not isinstance(flight, dict):
                continue

            airline_name = (
                flight.get("airline", {}).get("name")
                or flight.get("airline_name")
                or "Unknown Airline"
            )

            departure = flight.get("departure", {}) or {}
            arrival = flight.get("arrival", {}) or {}

            dep_airport = departure.get("airport") or origin_code or "N/A"
            arr_airport = arrival.get("airport") or destination_code or "N/A"

            dep_time_raw = departure.get("scheduled") or departure.get("estimated")
            arr_time_raw = arrival.get("scheduled") or arrival.get("estimated")

            dep_time = self._format_time(dep_time_raw)
            arr_time = self._format_time(arr_time_raw)
            duration = self._format_duration(dep_time_raw, arr_time_raw)

            flight_number = (
                flight.get("flight", {}).get("iata")
                or flight.get("flight", {}).get("number")
                or ""
            )

            results.append({
                "airline": airline_name,
                "route": f"{origin_code} → {destination_code}",
                "departure": dep_time,
                "arrival": arr_time,
                "duration": duration,
                "price": "Check live fare",
                "class": "Economy",
                "booking_tip": "Use airline website or Google Flights for live prices",
                "image_url": self._image_for_airline(airline_name),
                "flight_number": str(flight_number) if flight_number else "",
                "departure_airport": dep_airport,
                "arrival_airport": arr_airport,
            })

        return results

    def find_flights(self, travel_details: dict) -> list:
        """
        Primary flow:
        1) Resolve IATA codes
        2) Query Aviationstack
        3) Format live flights
        4) If none found, return a local estimated fallback
        """
        destination = travel_details.get("destination", "mumbai")
        origin = travel_details.get("origin", "delhi")

        # Allow extractor to pass explicit IATA codes if available
        origin_code = travel_details.get("origin_iata") or self.get_iata_code(origin)
        destination_code = travel_details.get("destination_iata") or self.get_iata_code(destination)

        # If either code is missing, try one more time using the city string
        if not origin_code and origin:
            origin_code = self.get_iata_code(origin)

        if not destination_code and destination:
            destination_code = self.get_iata_code(destination)

        print(f"🔍 Searching flights: {origin_code or origin} → {destination_code or destination}")

        flights_data = []

        # Only call Aviationstack if both codes exist
        if origin_code and destination_code and self.api_key:
            try:
                url = "http://api.aviationstack.com/v1/flights"
                params = {
                    "access_key": self.api_key,
                    "dep_iata": origin_code,
                    "arr_iata": destination_code,
                    "limit": 5,
                }

                response = requests.get(url, params=params, timeout=20)
                response.raise_for_status()
                payload = response.json()

                if isinstance(payload, dict) and isinstance(payload.get("data"), list):
                    flights_data = payload.get("data", [])[:3]

            except Exception as e:
                print(f"❌ Aviationstack error: {e}")

        # Real API results
        if flights_data:
            formatted = self._format_api_flights(flights_data, origin_code, destination_code)
            if formatted:
                return formatted

        # Local fallback when Aviationstack has no results
        print("⚠️ No live flights found, using estimated fallback")

        origin_label = str(origin).split(",")[0].strip()
        destination_label = str(destination).split(",")[0].strip()

        return self._build_estimated_fallback(
            origin_label=origin_label,
            destination_label=destination_label,
            origin_code=origin_code or "N/A",
            destination_code=destination_code or "N/A",
        )