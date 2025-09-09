import React from 'react';
import { Eye, Thermometer } from 'lucide-react';

interface GradCAMVisualizationProps {
  originalImage: string;
  suspiciousRegions: number;
}

const GradCAMVisualization: React.FC<GradCAMVisualizationProps> = ({
  originalImage,
  suspiciousRegions
}) => {
  // Generate mock heatmap overlay
  const generateHeatmapOverlay = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return '';
    
    // Create gradient overlay
    const gradient = ctx.createRadialGradient(150, 150, 0, 150, 150, 150);
    gradient.addColorStop(0, 'rgba(255, 0, 0, 0.7)');
    gradient.addColorStop(0.3, 'rgba(255, 100, 0, 0.5)');
    gradient.addColorStop(0.6, 'rgba(255, 255, 0, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 255, 0, 0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 300, 300);
    
    // Add some random hot spots
    for (let i = 0; i < suspiciousRegions; i++) {
      const x = Math.random() * 300;
      const y = Math.random() * 300;
      const hotGradient = ctx.createRadialGradient(x, y, 0, x, y, 30);
      hotGradient.addColorStop(0, 'rgba(255, 0, 0, 0.8)');
      hotGradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
      ctx.fillStyle = hotGradient;
      ctx.fillRect(0, 0, 300, 300);
    }
    
    return canvas.toDataURL();
  };

  const [heatmapOverlay] = React.useState(() => generateHeatmapOverlay());

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Eye className="w-5 h-5 text-purple-600" />
        Grad-CAM Visualization
      </h3>
      
      <p className="text-gray-600 mb-6">
        Heat map showing regions the AI model focused on when making its decision. 
        Red areas indicate higher attention and potential suspicious artifacts.
      </p>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Original Image */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-700">Original Image</h4>
          <div className="relative rounded-xl overflow-hidden">
            <img 
              src={originalImage}
              alt="Original"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
        
        {/* Heatmap Overlay */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-700">Attention Heatmap</h4>
          <div className="relative rounded-xl overflow-hidden">
            <img 
              src={originalImage}
              alt="Background"
              className="w-full h-64 object-cover"
            />
            <div 
              className="absolute inset-0 mix-blend-multiply opacity-70"
              style={{
                backgroundImage: `url(${heatmapOverlay})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-red-50 rounded-xl">
        <div className="flex items-center gap-2 mb-3">
          <Thermometer className="w-4 h-4 text-red-600" />
          <span className="font-semibold text-gray-800">Heat Map Legend</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 rounded"></div>
            <span className="text-gray-600">Low attention</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-gray-600">Medium attention</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span className="text-gray-600">High attention</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-blue-50 rounded-xl">
        <p className="text-sm text-blue-700">
          <strong>Interpretation:</strong> Areas with higher heat (red regions) indicate where the model 
          detected patterns typically associated with AI-generated content, such as unnatural textures, 
          inconsistent lighting, or frequency domain artifacts.
        </p>
      </div>
    </div>
  );
};

export default GradCAMVisualization;