import React from 'react';

interface ConfidenceIndicatorProps {
  confidence: number;
  isAIGenerated: boolean;
}

const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({ 
  confidence, 
  isAIGenerated 
}) => {
  const percentage = Math.round(confidence * 100);
  const circumference = 2 * Math.PI * 45;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (confidence * circumference);

  const getColorClass = () => {
    if (confidence >= 0.8) return isAIGenerated ? 'text-red-600' : 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getStrokeColor = () => {
    if (confidence >= 0.8) return isAIGenerated ? '#dc2626' : '#16a34a';
    if (confidence >= 0.6) return '#d97706';
    return '#6b7280';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 mb-4">
        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={getStrokeColor()}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-xl font-bold ${getColorClass()}`}>
            {percentage}%
          </span>
        </div>
      </div>
      
      <div className="text-center">
        <div className={`text-lg font-semibold ${getColorClass()}`}>
          Confidence Score
        </div>
        <div className="text-sm text-gray-500 mt-1">
          {confidence >= 0.8 && 'High confidence'}
          {confidence >= 0.6 && confidence < 0.8 && 'Medium confidence'}
          {confidence < 0.6 && 'Low confidence'}
        </div>
      </div>
    </div>
  );
};

export default ConfidenceIndicator;