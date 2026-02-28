"""Pydantic data models for GeoBuild AI API"""
from pydantic import BaseModel, Field
from typing import Optional, List, Literal
from enum import Enum


class ConstructionType(str, Enum):
    hospital = "hospital"
    school = "school"
    residential = "residential"
    industry = "industry"
    mall = "mall"
    park = "park"
    office = "office"
    township = "township"


class Priority(str, Enum):
    sustainability = "sustainability"
    accessibility = "accessibility"
    roi = "roi"
    lowrisk = "lowrisk"


class AnalysisRequest(BaseModel):
    location: Optional[str] = Field(None, description="City / area name")
    lat: Optional[float] = Field(None, ge=-90, le=90)
    lng: Optional[float] = Field(None, ge=-180, le=180)
    construction_type: ConstructionType
    budget_pct: float = Field(50, ge=5, le=100, description="Budget as % of market max")
    risk_tolerance: float = Field(40, ge=0, le=100)
    priorities: List[Priority] = []
    radius_km: float = Field(5, ge=1, le=20)


class ZoneResult(BaseModel):
    id: int
    label: str
    lat: float
    lng: float
    score: float = Field(..., ge=0, le=100)
    risk: Literal["Low", "Medium", "Medium-High", "High"]
    color: str
    pros: List[str]
    cons: List[str]
    estimated_cost: str
    roi: Optional[str] = None
    geojson: Optional[dict] = None


class MetricsResult(BaseModel):
    population_million: float
    traffic_index: float
    flood_risk_pct: float
    pollution_index: float
    access_score: float
    sustainability: float


class AnalysisResponse(BaseModel):
    request_id: str
    location: str
    construction_type: str
    overall_score: float
    risk_score: float
    timeline_months: int
    zones: List[ZoneResult]
    metrics: MetricsResult
    ai_insights: List[str]
    roi: Optional[str] = None
    cost_range: str


class LocationSuggest(BaseModel):
    name: str
    lat: float
    lng: float
    country: str
    type: str


class HealthResponse(BaseModel):
    status: str
    version: str
    service: str
