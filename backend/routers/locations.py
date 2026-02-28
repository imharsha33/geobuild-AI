"""Location search and geocoding endpoints"""
from fastapi import APIRouter, Query
from typing import List
from models.schemas import LocationSuggest

router = APIRouter()

# Sample cities for demo autocomplete
DEMO_CITIES = [
    {"name": "Chennai, OMR", "lat": 13.0827, "lng": 80.2707, "country": "India", "type": "district"},
    {"name": "Chennai, Anna Nagar", "lat": 13.0850, "lng": 80.2101, "country": "India", "type": "district"},
    {"name": "Mumbai, Andheri East", "lat": 19.1136, "lng": 72.8697, "country": "India", "type": "district"},
    {"name": "Mumbai, BKC", "lat": 19.0596, "lng": 72.8657, "country": "India", "type": "district"},
    {"name": "Bengaluru, Whitefield", "lat": 12.9716, "lng": 77.7479, "country": "India", "type": "district"},
    {"name": "Bengaluru, Electronic City", "lat": 12.8399, "lng": 77.6770, "country": "India", "type": "district"},
    {"name": "Hyderabad, HITEC City", "lat": 17.4435, "lng": 78.3772, "country": "India", "type": "district"},
    {"name": "Delhi NCR, Gurugram", "lat": 28.4595, "lng": 77.0266, "country": "India", "type": "district"},
    {"name": "Pune, Hinjewadi", "lat": 18.5912, "lng": 73.7389, "country": "India", "type": "district"},
    {"name": "Kolkata, Rajarhat", "lat": 22.5958, "lng": 88.4698, "country": "India", "type": "district"},
]


@router.get("/suggest", response_model=List[LocationSuggest])
async def suggest_locations(q: str = Query(..., min_length=2)):
    """Return location suggestions matching query string"""
    q_lower = q.lower()
    matches = [
        LocationSuggest(**city)
        for city in DEMO_CITIES
        if q_lower in city["name"].lower()
    ]
    return matches[:6]


@router.get("/geocode")
async def geocode(location: str = Query(...)):
    """
    Geocode a location name to coordinates.
    In production: use Nominatim or Google Geocoding API.
    """
    # Demo: return Chennai for any query
    return {
        "location": location,
        "lat": 13.0827,
        "lng": 80.2707,
        "confidence": 0.85,
    }
