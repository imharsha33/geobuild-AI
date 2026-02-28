-- GeoBuild AI - PostGIS Schema Init
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS postgis_topology;

-- Analysis results table
CREATE TABLE IF NOT EXISTS analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP DEFAULT NOW(),
    location TEXT,
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    construction_type TEXT,
    overall_score FLOAT,
    risk_score FLOAT,
    result_json JSONB
);

-- Candidate zones table with geometry
CREATE TABLE IF NOT EXISTS zones (
    id SERIAL PRIMARY KEY,
    analysis_id UUID REFERENCES analyses(id),
    label TEXT,
    score FLOAT,
    risk_level TEXT,
    geom GEOMETRY(Polygon, 4326),
    properties JSONB
);

-- Spatial index
CREATE INDEX IF NOT EXISTS zones_geom_idx ON zones USING GIST (geom);

-- Sample seed data
INSERT INTO analyses (location, lat, lng, construction_type, overall_score) VALUES
    ('Chennai, OMR', 13.0827, 80.2707, 'hospital', 87.3),
    ('Mumbai, BKC', 19.0596, 72.8657, 'office', 84.1),
    ('Bengaluru, Whitefield', 12.9716, 77.7479, 'residential', 82.7)
ON CONFLICT DO NOTHING;
