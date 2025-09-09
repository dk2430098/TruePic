import { DetectionResult } from "../types/DetectionResult";

export function generateMockDetection(): DetectionResult {
  return {
    classification: Math.random() > 0.5 ? "Real" : "AI-Generated",
    confidence: parseFloat((Math.random() * 0.5 + 0.5).toFixed(2)), // 0.5–1.0
    analysisTime: Math.floor(Math.random() * 3000) + 500, // 500–3500 ms
    suspiciousRegions: Math.floor(Math.random() * 5), // 0–4
    technicalDetails: {
      pixelInconsistencies: Math.floor(Math.random() * 100),
      frequencyArtifacts: Math.floor(Math.random() * 100),
      textureAnomalies: Math.floor(Math.random() * 100),
      compressionPattern: Math.floor(Math.random() * 100),
    },
  };
}
