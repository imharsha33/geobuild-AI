"""Analysis API endpoints"""
from fastapi import APIRouter, HTTPException
from models.schemas import AnalysisRequest, AnalysisResponse
from services.suitability_engine import run_suitability_analysis

router = APIRouter()


@router.post("/run", response_model=AnalysisResponse)
async def run_analysis(req: AnalysisRequest):
    """
    Run full suitability analysis for given location and construction type.
    
    - Fetches GIS/population/traffic/flood data
    - Runs MCDA weighted scoring model
    - Returns ranked candidate zones with pros/cons
    """
    # Resolve coordinates
    lat, lng = req.lat, req.lng
    location_name = req.location or "Analysis Area"

    if lat is None or lng is None:
        # In production: geocode the location name via Nominatim/Google
        # For demo, use Chennai OMR as default
        lat, lng = 13.0827, 80.2707
        location_name = req.location or "Chennai, OMR"

    try:
        result = run_suitability_analysis(
            lat=lat,
            lng=lng,
            construction_type=req.construction_type,
            priorities=req.priorities,
            budget_pct=req.budget_pct,
            risk_tolerance=req.risk_tolerance,
            radius_km=req.radius_km,
        )
        result["location"] = location_name
        return AnalysisResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@router.get("/types")
async def get_construction_types():
    """Return available construction types with metadata"""
    return [
        {"id": "hospital", "label": "Hospital", "icon": "🏥", "hasRoi": False},
        {"id": "school", "label": "School / University", "icon": "🏫", "hasRoi": False},
        {"id": "residential", "label": "Residential Apartments", "icon": "🏢", "hasRoi": True},
        {"id": "industry", "label": "Industrial Zone", "icon": "🏭", "hasRoi": True},
        {"id": "mall", "label": "Shopping Mall", "icon": "🏬", "hasRoi": True},
        {"id": "park", "label": "Park / Green Space", "icon": "🌳", "hasRoi": False},
        {"id": "office", "label": "Office / IT Park", "icon": "🏙️", "hasRoi": True},
        {"id": "township", "label": "Smart Township", "icon": "🏘️", "hasRoi": True},
    ]
