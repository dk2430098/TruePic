import React from "react";
import {
  AlertTriangle,
  CheckCircle,
  RotateCcw,
  Download,
  Share,
  Eye,
  Clock,
  MapPin,
} from "lucide-react";
import { DetectionResult } from "../types/detection";
import AnalysisProgress from "./AnalysisProgress";
import ConfidenceIndicator from "./ConfidenceIndicator";
import TechnicalDetails from "./TechnicalDetails";
import GradCAMVisualization from "./GradCAMVisualization";

interface ResultsDisplayProps {
  image: string;
  isAnalyzing: boolean;
  results: DetectionResult | null;
  onReset: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({
  image,
  isAnalyzing,
  results,
  onReset,
}) => {
  if (isAnalyzing) {
    return <AnalysisProgress />;
  }

  if (!results) {
    return null;
  }

  const isAIGenerated = results.classification === "AI-Generated";

  // ✅ Download JSON report
  const handleDownload = () => {
    const report = {
      classification: results.classification,
      confidence: `${(results.confidence * 100).toFixed(2)}%`,
      analysisTime: `${results.analysisTime.toFixed(1)}s`,
      suspiciousRegions: results.suspiciousRegions,
      technicalDetails: results.technicalDetails,
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `analysis-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // ✅ Share results
  const handleShare = async () => {
    const shareData = {
      title: "AI Image Detector Results",
      text: `Classification: ${results.classification}\nConfidence: ${(
        results.confidence * 100
      ).toFixed(2)}%`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Share canceled or failed", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(
          `${shareData.title}\n${shareData.text}\n${shareData.url}`
        );
        alert("Results copied to clipboard ✅");
      } catch {
        alert("Failed to copy results ❌");
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header with Reset Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Analysis Results</h2>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors duration-200"
        >
          <RotateCcw className="w-4 h-4" />
          Analyze New Image
        </button>
      </div>

      {/* Main Result Card */}
      <div className="bg-gradient-to-r from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-200">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Display */}
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src={image}
                alt="Analyzed image"
                className="w-full h-64 object-cover"
              />
              {results.suspiciousRegions > 0 && (
                <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-medium">
                  {results.suspiciousRegions} suspicious regions
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors duration-200"
              >
                <Download className="w-4 h-4" />
                Download Report
              </button>
              <button
                onClick={handleShare}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-xl transition-colors duration-200"
              >
                <Share className="w-4 h-4" />
                Share Results
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {/* Classification Result */}
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="flex justify-center mb-4">
                {isAIGenerated ? (
                  <div className="p-3 bg-red-100 rounded-full">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                  </div>
                ) : (
                  <div className="p-3 bg-green-100 rounded-full">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                )}
              </div>
              <h3
                className={`text-2xl font-bold mb-2 ${
                  isAIGenerated ? "text-red-600" : "text-green-600"
                }`}
              >
                {results.classification}
              </h3>
              <p className="text-gray-600 mb-4">
                {isAIGenerated
                  ? "This image shows signs of AI generation"
                  : "This image appears to be authentic"}
              </p>

              <ConfidenceIndicator
                confidence={results.confidence}
                isAIGenerated={isAIGenerated}
              />
            </div>

            {/* Analysis Metadata */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl text-center">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-lg font-bold text-gray-800">
                  {results.analysisTime.toFixed(1)}s
                </div>
                <div className="text-sm text-gray-600">Analysis Time</div>
              </div>
              <div className="bg-white p-4 rounded-xl text-center">
                <div className="flex items-center justify-center mb-2">
                  <MapPin className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-lg font-bold text-gray-800">
                  {results.suspiciousRegions}
                </div>
                <div className="text-sm text-gray-600">Suspicious Areas</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Details */}
      <TechnicalDetails details={results.technicalDetails} />

      {/* Grad-CAM Visualization */}
      {results.suspiciousRegions > 0 && (
        <GradCAMVisualization
          originalImage={image}
          suspiciousRegions={results.suspiciousRegions}
        />
      )}

      {/* Recommendations */}
      <div className="bg-blue-50 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5" />
          Recommendation
        </h3>
        <p className="text-blue-700">
          {isAIGenerated
            ? "This image shows strong indicators of AI generation. Exercise caution when using or sharing this content, especially in contexts requiring authentic media."
            : "This image appears authentic based on our analysis. However, AI detection is an evolving field - always verify important content through multiple sources."}
        </p>
      </div>
    </div>
  );
};

export default ResultsDisplay;
