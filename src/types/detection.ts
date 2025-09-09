export interface DetectionResult {
  classification: 'Real' | 'AI-Generated';  
  confidence: number;                       
  analysisTime: number;                     
  suspiciousRegions: number;                
  suspiciousRegionCoordinates?: BoundingBox[]; 
  technicalDetails: TechnicalDetails;       
  explainability?: ExplainabilityDetails;  
  modelMetadata: ModelMetadata;            
}

// Region bounding box (for suspicious areas)
export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number; 
}

// Forensic indicators (normalized 0–1 or percentage scale)
export interface TechnicalDetails {
  pixelInconsistencies: number;  
  frequencyArtifacts: number;    
  textureAnomalies: number;      
  compressionPattern: number;    
  colorDistribution?: number;    
  metadataAnomalies?: number;    
}

// Explainability signals
export interface ExplainabilityDetails {
  gradCamHeatmapUrl?: string;  
  saliencyMapUrl?: string;     
  attentionWeights?: number[]; 
}

// Metadata about the model & system that made the prediction
export interface ModelMetadata {
  modelName: string;        // e.g., "ResNet50-Custom", "ViT-B-16"
  modelVersion: string;     // e.g., "v1.2.0"
  trainingDataset: string;  // e.g., "FFHQ + StyleGAN2"
  inferenceDevice: 'CPU' | 'GPU' | 'TPU';
  framework: 'TensorFlow' | 'PyTorch';
  timestamp: string;        // ISO string of analysis time
}
