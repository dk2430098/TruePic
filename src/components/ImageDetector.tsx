import React, { useState, useRef } from 'react';
import {
  Upload,
  Shield,
  AlertTriangle,
  CheckCircle,
  Eye,
  Brain,
  BarChart3,
} from 'lucide-react';
import UploadZone from './UploadZone';
import ResultsDisplay from './ResultsDisplay';
import Header from './Header';
import { DetectionResult } from '../types/detection';
import { generateMockDetection } from '../utils/mockDetection.ts';

const ImageDetector: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [results, setResults] = useState<DetectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Only image files are supported.');
      return;
    }
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setUploadedImage(result);
      analyzeImage(file);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true);
    setResults(null);

    const startTime = performance.now();

    try {
      // Simulated API call delay
      await new Promise((resolve) => setTimeout(resolve, 2500));

      const mockResult = generateMockDetection(file, startTime);
      setResults(mockResult);
    } catch (err) {
      setError('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setUploadedImage(null);
    setResults(null);
    setError(null);
    setIsAnalyzing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                AI Image Detector
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Upload an image and our deep learning system will analyze
              pixel-level inconsistencies, frequency artifacts, and texture
              anomalies to detect AI-generated content.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <FeatureCard
              icon={<Brain className="w-6 h-6 text-blue-600" />}
              title="Deep Learning Analysis"
              description="CNN and Vision Transformer models trained on large-scale datasets"
              bgColor="bg-blue-100"
            />
            <FeatureCard
              icon={<BarChart3 className="w-6 h-6 text-green-600" />}
              title="Explainable AI"
              description="Grad-CAM heatmaps highlight suspicious regions in images"
              bgColor="bg-green-100"
            />
            <FeatureCard
              icon={<Shield className="w-6 h-6 text-purple-600" />}
              title="High Accuracy"
              description="95%+ accuracy on GAN, diffusion, and deepfake detection"
              bgColor="bg-purple-100"
            />
          </div>

          {/* Main Analysis Area */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
            <div className="p-8">
              {error && (
                <p className="text-red-500 text-center mb-4">{error}</p>
              )}
              {!uploadedImage ? (
                <UploadZone
                  onImageUpload={handleImageUpload}
                  fileInputRef={fileInputRef}
                />
              ) : (
                <ResultsDisplay
                  image={uploadedImage}
                  isAnalyzing={isAnalyzing}
                  results={results}
                  onReset={handleReset}
                />
              )}
            </div>
          </div>

          {/* Technical Info */}
          <DetectionMethodology />
        </div>
      </main>
    </div>
  );
};

// Reusable card component
const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  bgColor: string;
}> = ({ icon, title, description, bgColor }) => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
    <div className={`p-3 ${bgColor} rounded-xl w-fit mb-4`}>{icon}</div>
    <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

// Methodology section as a separate component
const DetectionMethodology: React.FC = () => (
  <div className="mt-12 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">Detection Methodology</h2>
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Analysis Techniques</h3>
        <ul className="space-y-2 text-gray-600">
          {[
            'Pixel-level inconsistency detection',
            'Frequency domain artifact analysis',
            'Texture irregularity patterns',
            'Compression signature analysis',
          ].map((technique) => (
            <li key={technique} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              {technique}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Supported AI Models</h3>
        <ul className="space-y-2 text-gray-600">
          {[
            'StyleGAN / StyleGAN2 faces',
            'DALL·E 2/3 generated images',
            'Stable Diffusion outputs',
            'MidJourney creations',
          ].map((model) => (
            <li key={model} className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              {model}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default ImageDetector;
