import React from 'react';
import { Brain, Search, Zap, CheckCircle } from 'lucide-react';

const AnalysisProgress: React.FC = () => {
  const [currentStep, setCurrentStep] = React.useState(0);

  const steps = [
    { icon: Search, label: 'Preprocessing Image', description: 'Resizing, normalizing, and preparing image data' },
    { icon: Brain, label: 'CNN Analysis', description: 'Deep learning model extracting visual features' },
    { icon: Zap, label: 'Frequency Analysis', description: 'Analyzing compression and frequency artifacts' },
    { icon: CheckCircle, label: 'Final Classification', description: 'Combining all signals for final prediction' }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center py-12">
      <div className="max-w-2xl mx-auto">
        {/* Main Progress Indicator */}
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <div className="relative">
                <div className="w-12 h-12 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
                <Brain className="w-6 h-6 text-blue-600 absolute inset-0 m-auto" />
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Analyzing Image...
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Advanced AI models are examining your image for authenticity
        </p>

        {/* Progress Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            
            return (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-500 ${
                  isActive 
                    ? 'bg-blue-50 border-2 border-blue-200 scale-105' 
                    : isCompleted
                    ? 'bg-green-50 border-2 border-green-200'
                    : 'bg-gray-50 border-2 border-transparent'
                }`}
              >
                <div className={`p-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-100 animate-pulse'
                    : isCompleted
                    ? 'bg-green-100'
                    : 'bg-gray-100'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    isActive
                      ? 'text-blue-600'
                      : isCompleted
                      ? 'text-green-600'
                      : 'text-gray-500'
                  }`} />
                </div>
                <div className="text-left flex-1">
                  <h3 className={`font-semibold ${
                    isActive
                      ? 'text-blue-800'
                      : isCompleted
                      ? 'text-green-800'
                      : 'text-gray-600'
                  }`}>
                    {step.label}
                  </h3>
                  <p className={`text-sm ${
                    isActive
                      ? 'text-blue-600'
                      : isCompleted
                      ? 'text-green-600'
                      : 'text-gray-500'
                  }`}>
                    {step.description}
                  </p>
                </div>
                {isCompleted && (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
              </div>
            );
          })}
        </div>

        {/* Technical Info */}
        <div className="mt-12 bg-gray-50 rounded-xl p-6">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">224x224</div>
              <div className="text-sm text-gray-600">Input Resolution</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">50M+</div>
              <div className="text-sm text-gray-600">Model Parameters</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">95%</div>
              <div className="text-sm text-gray-600">Average Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisProgress;