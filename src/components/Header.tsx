import React from 'react';
import { Shield, Github as GitHub, ExternalLink } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">AI Detector Pro</h1>
              <p className="text-sm text-gray-600">Real vs Generated Image Analysis</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors duration-200">
              <GitHub className="w-4 h-4" />
              <span className="text-sm font-medium">Source Code</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors duration-200">
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm font-medium">API Docs</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;