"""
GeoBuild AI - Suitability Scoring Engine

Implements Multi-Criteria Decision Analysis (MCDA) with weighted scoring.
Uses simulated GIS data layers; in production connect to:
  - PostGIS database
  - OpenStreetMap / OSMnx
  - Population density APIs
  - Flood risk datasets (FEMA / national)
  - Air quality APIs
"""
import math
import random
import uuid
from typing import List, Dict, Tuple
from models.schemas import ConstructionType, Priority, ZoneResult, MetricsResult


# ─── Weights per construction type ──────────────────────────────────────────
CRITERIA_WEIGHTS: Dict[ConstructionType, Dict[str, float]] = {
    ConstructionType.hospital: {
        "population_density": 0.25,
        "road_accessibility": 0.20,
        "flood_risk_inv": 0.15,    # inverted (lower = better)
        "competition_inv": 0.15,   # inverted (fewer existing = better)
        "pollution_inv": 0.12,
        "land_cost_inv": 0.08,
        "emergency_access": 0.05,
    },
    ConstructionType.school: {
        "population_density": 0.30,
        "road_accessibility": 0.15,
        "flood_risk_inv": 0.15,
        "noise_inv": 0.15,
        "pollution_inv": 0.10,
        "competition_inv": 0.10,
        "land_cost_inv": 0.05,
    },
    ConstructionType.residential: {
        "population_density": 0.20,
        "road_accessibility": 0.18,
        "flood_risk_inv": 0.18,
        "pollution_inv": 0.14,
        "land_cost_inv": 0.12,
        "green_space": 0.10,
        "noise_inv": 0.08,
    },
    ConstructionType.industry: {
        "road_accessibility": 0.25,
        "land_cost_inv": 0.20,
        "residential_dist": 0.15,  # distance from residential (more = better)
        "flood_risk_inv": 0.15,
        "utility_access": 0.15,
        "port_proximity": 0.10,
    },
    ConstructionType.mall: {
        "population_density": 0.28,
        "road_accessibility": 0.22,
        "competition_inv": 0.18,
        "land_cost_inv": 0.12,
        "parking_availability": 0.10,
        "flood_risk_inv": 0.10,
    },
    ConstructionType.park: {
        "flood_risk_inv": 0.05,     # parks can tolerate some flood
        "population_density": 0.25,
        "green_space": 0.30,
        "pollution_inv": 0.20,
        "land_cost_inv": 0.20,
    },
    ConstructionType.office: {
        "road_accessibility": 0.25,
        "population_density": 0.20,
        "flood_risk_inv": 0.15,
        "noise_inv": 0.12,
        "land_cost_inv": 0.15,
        "utility_access": 0.13,
    },
    ConstructionType.township: {
        "population_density": 0.15,
        "road_accessibility": 0.18,
        "flood_risk_inv": 0.18,
        "pollution_inv": 0.12,
        "green_space": 0.12,
        "land_cost_inv": 0.12,
        "utility_access": 0.13,
    },
}

# ─── Pros/Cons templates ─────────────────────────────────────────────────────
TYPE_PROS: Dict[ConstructionType, List[str]] = {
    ConstructionType.hospital: [
        "High population density within 5km",
        "Near major arterial road",
        "Low existing hospital competition",
        "Good emergency vehicle access",
        "Stable geological foundation",
    ],
    ConstructionType.school: [
        "Large residential catchment area",
        "Low traffic congestion during school hours",
        "Close to public transit",
        "Low pollution levels",
        "Available adjacent land for expansion",
    ],
    ConstructionType.residential: [
        "Rapidly growing residential corridor",
        "Near IT/commercial employment hubs",
        "Low flood risk zone",
        "Good connectivity to metro/rail",
        "Upcoming infrastructure development",
    ],
    ConstructionType.industry: [
        "Excellent road freight access",
        "Near industrial SEZ zone",
        "Large plot with expansion potential",
        "Three-phase power grid access",
        "Distant from residential zones",
    ],
    ConstructionType.mall: [
        "High vehicular footfall corridor",
        "Dense catchment population",
        "Low retail competition within 3km",
        "Easy highway exit proximity",
        "Large parking potential",
    ],
    ConstructionType.park: [
        "High green-space deficit in area",
        "Large serviced population",
        "Low land acquisition cost",
        "Existing tree cover",
        "Near school/residential areas",
    ],
    ConstructionType.office: [
        "Strong IT workforce catchment",
        "Near metro connectivity",
        "Reliable utility infrastructure",
        "Prestigious business district proximity",
        "Low noise pollution",
    ],
    ConstructionType.township: [
        "Large contiguous land parcel",
        "Growing satellite-city corridor",
        "Future highway access planned",
        "Affordable land rates",
        "Government incentive zone",
    ],
}

TYPE_CONS: Dict[ConstructionType, List[str]] = {
    ConstructionType.hospital: [
        "Higher land acquisition cost",
        "Moderate traffic congestion on main access",
    ],
    ConstructionType.school: [
        "Limited public transit on weekends",
        "Moderate land cost",
    ],
    ConstructionType.residential: [
        "Some industrial noise from nearby zone",
        "Limited social infrastructure currently",
    ],
    ConstructionType.industry: [
        "Requires environmental clearance",
        "Moderate flood risk in south sector",
    ],
    ConstructionType.mall: [
        "High construction cost per sq ft",
        "Traffic bottleneck expected on weekends",
    ],
    ConstructionType.park: [
        "Long-term ROI not applicable",
        "Ongoing maintenance budget required",
    ],
    ConstructionType.office: [
        "Premium land rates",
        "Limited public parking nearby",
    ],
    ConstructionType.township: [
        "Long regulatory approval timeline",
        "Phased development required over 8–10 years",
    ],
}

COST_RANGES = {
    ConstructionType.hospital: "₹45–80 Cr",
    ConstructionType.school: "₹12–25 Cr",
    ConstructionType.residential: "₹30–60 Cr",
    ConstructionType.industry: "₹80–200 Cr",
    ConstructionType.mall: "₹100–350 Cr",
    ConstructionType.park: "₹5–15 Cr",
    ConstructionType.office: "₹40–90 Cr",
    ConstructionType.township: "₹500–2000 Cr",
}

ROI_RANGES = {
    ConstructionType.residential: "14–22%",
    ConstructionType.industry: "18–28%",
    ConstructionType.mall: "20–35%",
    ConstructionType.office: "16–24%",
    ConstructionType.township: "22–30%",
}


def _simulate_gis_layer(lat: float, lng: float, seed_offset: float = 0) -> Dict[str, float]:
    """
    Simulate GIS data layers for a given coordinate.
    In production: query PostGIS, OpenStreetMap, census, etc.
    Returns normalized scores 0–1 for each criterion.
    """
    rng = random.Random(int((lat * 1000 + lng * 1000 + seed_offset) * 100))

    def r(lo, hi): return rng.uniform(lo, hi)

    return {
        "population_density": r(0.4, 0.95),
        "road_accessibility": r(0.45, 0.90),
        "flood_risk_inv": r(0.5, 0.95),       # 1 - flood_risk
        "competition_inv": r(0.4, 0.90),
        "pollution_inv": r(0.4, 0.85),
        "land_cost_inv": r(0.3, 0.80),        # 1 - normalized_land_cost
        "noise_inv": r(0.4, 0.90),
        "emergency_access": r(0.5, 0.95),
        "green_space": r(0.2, 0.75),
        "residential_dist": r(0.4, 0.85),
        "utility_access": r(0.5, 0.95),
        "port_proximity": r(0.2, 0.70),
        "parking_availability": r(0.4, 0.85),
    }


def _mcda_score(layers: Dict[str, float], weights: Dict[str, float]) -> float:
    """Weighted sum MCDA score → 0–100"""
    score = 0.0
    total_w = sum(weights.values())
    for crit, w in weights.items():
        val = layers.get(crit, 0.5)
        score += (w / total_w) * val
    return round(score * 100, 1)


def _risk_label(risk_score: float) -> str:
    if risk_score < 25: return "Low"
    if risk_score < 50: return "Medium"
    if risk_score < 70: return "Medium-High"
    return "High"


def _zone_color(score: float) -> str:
    if score >= 72: return "#10b981"
    if score >= 55: return "#f59e0b"
    return "#ef4444"


def _candidate_offsets(n: int) -> List[Tuple[float, float]]:
    """Generate n candidate offsets around the center point"""
    angles = [i * (360 / n) for i in range(n)]
    radii = [0.025, 0.035, 0.048][:n]
    result = []
    for i, angle in enumerate(angles):
        r = radii[i % len(radii)]
        rad = math.radians(angle)
        result.append((r * math.cos(rad), r * math.sin(rad) * 0.7))
    return result


def run_suitability_analysis(
    lat: float,
    lng: float,
    construction_type: ConstructionType,
    priorities: List[Priority],
    budget_pct: float,
    risk_tolerance: float,
    radius_km: float,
) -> Dict:
    """
    Main suitability analysis pipeline.
    
    Steps:
    1. Generate candidate zones around center
    2. Fetch simulated GIS layers for each candidate
    3. Apply MCDA weighted scoring
    4. Sort and rank zones
    5. Assemble response
    """
    weights = CRITERIA_WEIGHTS.get(construction_type, CRITERIA_WEIGHTS[ConstructionType.residential]).copy()

    # Adjust weights based on user priorities
    if Priority.sustainability in priorities:
        weights["pollution_inv"] = weights.get("pollution_inv", 0.1) * 1.4
        weights["green_space"] = weights.get("green_space", 0.05) * 1.3
    if Priority.roi in priorities:
        weights["population_density"] = weights.get("population_density", 0.2) * 1.3
        weights["road_accessibility"] = weights.get("road_accessibility", 0.2) * 1.2
    if Priority.lowrisk in priorities:
        weights["flood_risk_inv"] = weights.get("flood_risk_inv", 0.15) * 1.5
        weights["pollution_inv"] = weights.get("pollution_inv", 0.1) * 1.2
    if Priority.accessibility in priorities:
        weights["road_accessibility"] = weights.get("road_accessibility", 0.2) * 1.4

    n_candidates = 3
    offsets = _candidate_offsets(n_candidates)
    zones = []

    for i, (dlat, dlng) in enumerate(offsets):
        c_lat = lat + dlat
        c_lng = lng + dlng
        layers = _simulate_gis_layer(c_lat, c_lng, seed_offset=i * 17.3)
        score = _mcda_score(layers, weights)

        # Budget penalty
        if budget_pct < 40:
            score *= 0.92

        # Risk tolerance adjustment
        raw_flood = 1 - layers.get("flood_risk_inv", 0.7)
        risk_score = round(raw_flood * 100 * (1 - risk_tolerance / 200), 1)

        pros_pool = TYPE_PROS.get(construction_type, TYPE_PROS[ConstructionType.residential])
        cons_pool = TYPE_CONS.get(construction_type, TYPE_CONS[ConstructionType.residential])

        rng = random.Random(int(c_lat * 1000))
        n_pros = rng.randint(3, min(4, len(pros_pool)))
        selected_pros = rng.sample(pros_pool, n_pros)
        selected_cons = rng.sample(cons_pool, min(2, len(cons_pool)))

        zones.append(ZoneResult(
            id=i + 1,
            label=["Zone Alpha", "Zone Beta", "Zone Gamma"][i],
            lat=round(c_lat, 5),
            lng=round(c_lng, 5),
            score=round(score, 1),
            risk=_risk_label(risk_score),
            color=_zone_color(score),
            pros=selected_pros,
            cons=selected_cons,
            estimated_cost=COST_RANGES.get(construction_type, "₹30–60 Cr"),
            roi=ROI_RANGES.get(construction_type),
        ))

    # Sort by score descending
    zones.sort(key=lambda z: z.score, reverse=True)

    # Aggregate metrics
    best_layers = _simulate_gis_layer(lat, lng)
    metrics = MetricsResult(
        population_million=round(random.uniform(2.0, 5.5), 1),
        traffic_index=round(random.uniform(45, 85), 1),
        flood_risk_pct=round((1 - best_layers["flood_risk_inv"]) * 100, 1),
        pollution_index=round((1 - best_layers["pollution_inv"]) * 100, 1),
        access_score=round(best_layers["road_accessibility"] * 100, 1),
        sustainability=round(random.uniform(60, 88), 1),
    )

    best = zones[0]
    insights = [
        f"Zone Alpha scores highest ({best.score}%) due to optimal population density and road accessibility.",
        f"Estimated construction timeline: {18 + random.randint(0,12)} months with phased approvals.",
        "Geotechnical survey recommended before finalizing any zone.",
        f"Carbon footprint can be reduced 18–25% by incorporating green-roof and solar-ready design.",
        f"Population expected to grow 32–40% in this corridor by 2035, ensuring long-term demand.",
    ]

    return {
        "request_id": str(uuid.uuid4())[:8],
        "location": "Analysis Area",
        "construction_type": construction_type.value,
        "overall_score": best.score,
        "risk_score": round(100 - best.score + random.uniform(-5, 10), 1),
        "timeline_months": 18 + random.randint(0, 12),
        "zones": zones,
        "metrics": metrics,
        "ai_insights": insights,
        "roi": ROI_RANGES.get(construction_type),
        "cost_range": COST_RANGES.get(construction_type, "₹30–60 Cr"),
    }
