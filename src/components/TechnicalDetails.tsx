import React from 'react';
import { BarChart3, Zap, Layers, Camera } from 'lucide-react';
import { TechnicalDetails as TechnicalDetailsType } from '../types/detection';

interface TechnicalDetailsProps {
  details: TechnicalDetailsType;
}

const TechnicalDetails: React.FC<TechnicalDetailsProps> = ({ details }) => {
  const metrics = [
    {
      icon: Layers,
      label: 'Pixel Inconsistencies',
      value: details.pixelInconsistencies,
      color: 'blue',
      description: 'Anomalies in pixel-level patterns'
    },
    {
      icon: Zap,
      label: 'Frequency Artifacts',
      value: details.frequencyArtifacts,
      color: 'purple',
      description: 'FFT domain irregularities'
    },
    {
      icon: BarChart3,
      label: 'Texture Anomalies',
      value: details.textureAnomalies,
      color: 'green',
      description: 'Surface texture inconsistencies'
    },
    {
      icon: Camera,
      label: 'Compression Pattern',
      value: details.compressionPattern,
      color: 'orange',
      description: 'JPEG compression signatures'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', bar: 'bg-blue-500' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', bar: 'bg-purple-500' },
      green: { bg: 'bg-green-100', text: 'text-green-600', bar: 'bg-green-500' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', bar: 'bg-orange-500' }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-blue-600" />
        Technical Analysis Details
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const colors = getColorClasses(metric.color);
          const percentage = Math.round(metric.value);
          
          return (
            <div key={index} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 ${colors.bg} rounded-lg`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-gray-800">{metric.label}</h4>
                    <span className={`text-sm font-bold ${colors.text}`}>
                      {percentage}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{metric.description}</p>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 ${colors.bar} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-gray-50 rounded-xl">
        <p className="text-sm text-gray-600 leading-relaxed">
          <strong>Analysis Method:</strong> These metrics are derived from our ensemble of CNN and 
          Vision Transformer models, trained on millions of real and AI-generated images. Higher 
          values indicate stronger evidence of artificial generation.
        </p>
      </div>
    </div>
  );
};

export default TechnicalDetails;