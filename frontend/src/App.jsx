import { useState } from "react";
import HeroSection from "./components/HeroSection";
import InputPanel from "./components/InputPanel";
import ProcessingScreen from "./components/ProcessingScreen";
import ResultsDashboard from "./components/ResultsDashboard";
import "./styles/globals.css";

export default function App() {
  const [screen, setScreen] = useState("hero"); // hero | input | processing | results
  const [analysisData, setAnalysisData] = useState(null);
  const [formData, setFormData] = useState(null);

  const startAnalysis = () => setScreen("input");

  const submitForm = (data) => {
    setFormData(data);
    setScreen("processing");
    // Simulate AI processing then show results
    setTimeout(() => {
      setAnalysisData(generateMockResults(data));
      setScreen("results");
    }, 5000);
  };

  const resetApp = () => {
    setScreen("hero");
    setAnalysisData(null);
    setFormData(null);
  };

  return (
    <div className="app-root">
      {screen === "hero" && <HeroSection onStart={startAnalysis} />}
      {screen === "input" && <InputPanel onSubmit={submitForm} onBack={() => setScreen("hero")} />}
      {screen === "processing" && <ProcessingScreen formData={formData} />}
      {screen === "results" && <ResultsDashboard data={analysisData} formData={formData} onReset={resetApp} />}
    </div>
  );
}

function generateMockResults(formData) {
  const typeScores = {
    hospital: { base: 82, roi: null, costCr: "45–80" },
    school: { base: 78, roi: null, costCr: "12–25" },
    residential: { base: 85, roi: "14–22%", costCr: "30–60" },
    industry: { base: 71, roi: "18–28%", costCr: "80–200" },
    mall: { base: 79, roi: "20–35%", costCr: "100–350" },
    park: { base: 91, roi: null, costCr: "5–15" },
    office: { base: 83, roi: "16–24%", costCr: "40–90" },
    township: { base: 77, roi: "22–30%", costCr: "500–2000" },
  };
  const meta = typeScores[formData.constructionType] || typeScores.residential;
  return {
    location: formData.location || "Selected Area",
    constructionType: formData.constructionType,
    overallScore: meta.base + Math.floor(Math.random() * 8),
    riskScore: 100 - meta.base + Math.floor(Math.random() * 10),
    roi: meta.roi,
    costCr: meta.costCr,
    zones: [
      {
        id: 1,
        label: "Zone Alpha",
        lat: 13.082 + Math.random() * 0.05,
        lng: 80.27 + Math.random() * 0.05,
        score: meta.base + 5,
        risk: "Low",
        color: "#10b981",
        pros: ["High population density", "Near major highway", "Low flood risk", "Good utility access"],
        cons: ["Higher land cost", "Moderate traffic"],
        cost: `₹${meta.costCr} Cr`,
        roi: meta.roi,
      },
      {
        id: 2,
        label: "Zone Beta",
        lat: 13.072 + Math.random() * 0.05,
        lng: 80.265 + Math.random() * 0.05,
        score: meta.base - 3,
        risk: "Medium",
        color: "#f59e0b",
        pros: ["Lower land cost", "Expanding residential area", "Near public transit"],
        cons: ["Moderate flood risk", "Limited existing infrastructure"],
        cost: `₹${meta.costCr} Cr`,
        roi: meta.roi,
      },
      {
        id: 3,
        label: "Zone Gamma",
        lat: 13.09 + Math.random() * 0.05,
        lng: 80.28 + Math.random() * 0.05,
        score: meta.base - 8,
        risk: "Medium-High",
        color: "#ef4444",
        pros: ["Strategic location", "Large plot availability"],
        cons: ["High pollution levels", "Far from essential services", "Traffic bottleneck"],
        cost: `₹${meta.costCr} Cr`,
        roi: meta.roi,
      },
    ],
    metrics: {
      population: 4.2,
      trafficIndex: 68,
      floodRisk: 18,
      pollutionIndex: 34,
      accessScore: 79,
      sustainability: 72,
    },
    timelineMonths: 18 + Math.floor(Math.random() * 12),
  };
}
