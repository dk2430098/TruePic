import React from "react";
import { Upload, Image, FileImage, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface UploadZoneProps {
  onImageUpload: (file: File) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const UploadZone: React.FC<UploadZoneProps> = ({ onImageUpload, fileInputRef }) => {
  const [isDragOver, setIsDragOver] = React.useState(false);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const validateFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      return "Only image files are allowed.";
    }
    if (file.size > MAX_FILE_SIZE) {
      return "File size exceeds 10MB.";
    }
    return null;
  };

  const processFile = (file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setPreviewUrl(null);
      return;
    }

    setError(null);
    setPreviewUrl(URL.createObjectURL(file));
    setLoading(true);

    // Simulate async upload/analysis
    setTimeout(() => {
      onImageUpload(file);
      setLoading(false);
    }, 800);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find((file) => file.type.startsWith("image/"));
    if (imageFile) processFile(imageFile);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="text-center">
      <motion.div
        className={`relative border-2 border-dashed rounded-3xl p-12 transition-all duration-300 cursor-pointer
          ${isDragOver 
            ? "border-blue-500 bg-blue-50 scale-105 shadow-lg"
            : "border-gray-300 hover:border-blue-400 hover:bg-blue-50/50"
          }`}
        whileHover={{ scale: 1.02 }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragOver(false);
        }}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        aria-label="Upload image for AI detection"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="space-y-6">
          <div className="flex justify-center">
            <div
              className={`p-6 rounded-full transition-all duration-300 ${
                isDragOver ? "bg-blue-100 scale-110" : "bg-gray-100 hover:bg-blue-100"
              }`}
            >
              <Upload
                className={`w-12 h-12 transition-colors duration-300 ${
                  isDragOver ? "text-blue-600" : "text-gray-600"
                }`}
              />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Upload Image for Analysis</h3>
            <p className="text-gray-600 text-lg mb-6">Drop an image here or click to browse</p>

            <div className="flex justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <FileImage className="w-4 h-4" /> JPG, PNG
              </div>
              <div className="flex items-center gap-1">
                <Image className="w-4 h-4" /> Max 10MB
              </div>
            </div>
          </div>

          <button
            type="button"
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Choose Image
          </button>
        </div>
      </motion.div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            className="mt-4 flex items-center justify-center text-red-600 text-sm gap-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <AlertCircle className="w-4 h-4" />
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Preview */}
      <AnimatePresence>
        {previewUrl && !error && (
          <motion.div
            className="mt-6 flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="relative w-48 h-48 rounded-xl overflow-hidden shadow-md">
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                  <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                </div>
              )}
              <img src={previewUrl} alt="Uploaded preview" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-white/50 rounded-xl">
          <div className="text-2xl font-bold text-blue-600">95%+</div>
          <div className="text-sm text-gray-600">Accuracy</div>
        </div>
        <div className="text-center p-4 bg-white/50 rounded-xl">
          <div className="text-2xl font-bold text-green-600">&lt;2s</div>
          <div className="text-sm text-gray-600">Analysis Time</div>
        </div>
        <div className="text-center p-4 bg-white/50 rounded-xl">
          <div className="text-2xl font-bold text-purple-600">10M+</div>
          <div className="text-sm text-gray-600">Images Trained</div>
        </div>
        <div className="text-center p-4 bg-white/50 rounded-xl">
          <div className="text-2xl font-bold text-orange-600">24/7</div>
          <div className="text-sm text-gray-600">Available</div>
        </div>
      </div>
    </div>
  );
};

export default UploadZone;
