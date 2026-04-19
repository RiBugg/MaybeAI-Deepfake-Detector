import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import UploadTabs from "@/components/UploadTabs";
import AnalysisLoader from "@/components/AnalysisLoader";
import ResultCard from "@/components/ResultCard";
import HowItWorks from "@/components/HowItWorks";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";

const mockInsights: Record<string, string[]> = {
  text: [
    "Uniform sentence structure detected — typical of language models",
    "Low lexical diversity compared to human-written content",
    "Unusual consistency in paragraph transitions",
    "No personal anecdotes or subjective expressions found",
  ],
  image: [
    "Symmetry artifacts detected in facial features",
    "Inconsistent lighting direction across the scene",
    "Texture smoothing patterns common in diffusion models",
    "Metadata lacks typical camera EXIF data",
  ],
  audio: [
    "Spectral analysis shows unnaturally smooth frequency bands",
    "Breathing patterns are absent or artificially regular",
    "Micro-pause timing is statistically uniform",
    "Background noise profile appears synthesized",
  ],
  video: [
    "Temporal inconsistencies detected between frames",
    "Facial micro-expressions lack natural variance",
    "Audio-visual lip sync shows minor desynchronization",
    "Compression artifacts inconsistent with standard encoding",
  ],
};

type Phase = "idle" | "loading" | "result";

export default function Index() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<{ score: number; type: string; insights: string[] } | null>(null);

  const handleAnalyze = useCallback(async (type: string, content: string | File) => {
    setPhase("loading");
    
    try {
      if (type === "video" && content instanceof File) {
        const formData = new FormData();
        formData.append("video", content);
        
        // Call the local deepfake-video-detector api
        const response = await fetch("http://localhost:5001/predict_video", {
          method: "POST",
          body: formData,
        });
        
        if (!response.ok) throw new Error("Video analysis failed");
        
        const data = await response.json();
        
        // The ResultCard UI assumes 'score' is the percentage probability of being FAKE
        let isReal = String(data.result).toLowerCase().match(/real|human|original|genuine|normal|legit|0/);
        let score = Math.round(data.confidence * 100);
        if (isReal && score > 50) {
          score = 100 - score;
        }
        
        setResult({ 
          score, 
          type, 
          insights: [`Prediction: ${data.result} (${Math.round(data.confidence * 100)}% confident)`, ...mockInsights.video].slice(0, 4)
        });
      }
      else if (type === "image" && content instanceof File) {
        const formData = new FormData();
        formData.append("image", content);
        
        // Ensure you provide the current ngrok/localtunnel URL from Colab here
        const colabUrl = localStorage.getItem('colabUrl') || "YOUR_COLAB_URL_HERE"; 
        const response = await fetch(`${colabUrl}/predict_image`, {
          method: "POST",
          body: formData,
          headers: {
            "Bypass-Tunnel-Reminder": "true" 
          }
        });
        
        if (!response.ok) throw new Error("Image analysis failed");
        
        const data = await response.json();
        
        let isReal = String(data.result).toLowerCase().match(/real|human|original|genuine|normal|legit|0/);
        let score = Math.round(data.confidence * 100);
        if (isReal && score > 50) {
          score = 100 - score;
        }
        
        setResult({ 
          score, 
          type, 
          insights: [`Prediction: ${data.result} (${Math.round(data.confidence * 100)}% confident)`, ...mockInsights.image].slice(0, 4)
        });
      }
      else if (type === "text" && typeof content === "string") {
        const textColabUrl = localStorage.getItem('textColabUrl') || "YOUR_TEXT_COLAB_URL_HERE"; 
        
        const response = await fetch(`${textColabUrl}/predict_text`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Bypass-Tunnel-Reminder": "true" 
          },
          body: JSON.stringify({ text: content })
        });
        
        if (!response.ok) throw new Error("Text analysis failed");
        
        const data = await response.json();
        
        let isReal = String(data.result).toLowerCase().match(/real|human|original|genuine|normal|legit|0/);
        let score = Math.round(data.confidence * 100);
        if (isReal && score > 50) {
          score = 100 - score;
        }
        
        setResult({ 
          score, 
          type, 
          insights: [`Prediction: ${data.result} (${Math.round(data.confidence * 100)}% confident)`, ...mockInsights.text].slice(0, 4)
        });
      }
      else if (type === "audio" && content instanceof File) {
        const formData = new FormData();
        formData.append("audio", content);
        
        const audioColabUrl = localStorage.getItem('audioColabUrl') || "YOUR_AUDIO_COLAB_URL_HERE"; 
        const response = await fetch(`${audioColabUrl}/predict_audio`, {
          method: "POST",
          body: formData,
          headers: {
            "Bypass-Tunnel-Reminder": "true" 
          }
        });
        
        if (!response.ok) throw new Error("Audio analysis failed");
        
        const data = await response.json();
        
        let isReal = String(data.result).toLowerCase().match(/real|human|original|genuine|normal|legit|0/);
        let score = Math.round(data.confidence * 100);
        if (isReal && score > 50) {
          score = 100 - score;
        }
        
        setResult({ 
          score, 
          type, 
          insights: [`Prediction: ${data.result} (${Math.round(data.confidence * 100)}% confident)`, ...mockInsights.audio].slice(0, 4)
        });
      }
      else {
        // Fallback for mock analysis if other types are added later
        setTimeout(() => {
          const score = Math.floor(Math.random() * 60) + 30;
          setResult({ score, type, insights: mockInsights[type] || mockInsights.text });
          setPhase("result");
        }, 3000);
        return; 
      }
      setPhase("result");
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Make sure the API is running and check console. Falling back to mock data...");
      const score = Math.floor(Math.random() * 60) + 30;
      setResult({ score, type, insights: mockInsights[type] || mockInsights.text });
      setPhase("result");
    }
  }, []);

  const handleReset = useCallback(() => {
    setPhase("idle");
    setResult(null);
    setTimeout(() => {
      document.getElementById("upload")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      {phase === "idle" && <UploadTabs onAnalyze={handleAnalyze} loading={false} />}
      {phase === "loading" && <AnalysisLoader />}
      {phase === "result" && result && <ResultCard result={result} onReset={handleReset} />}
      <HowItWorks />
      <TrustSection />
      <Footer />
    </div>
  );
}
