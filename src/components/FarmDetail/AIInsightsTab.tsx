import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Camera, Brain, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { usePermissions } from '../../hooks/usePermissions';
import PermissionModal from '../PermissionModal';

const AIInsightsTab: React.FC = () => {
  const { 
    permissions, 
    showPermissionModal, 
    permissionType, 
    requestCameraPermission, 
    requestStoragePermission, 
    closePermissionModal 
  } = usePermissions();

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [stressAnalysis, setStressAnalysis] = useState<'analyzing' | 'healthy' | 'stressed' | null>(null);
  const [yieldPrediction, setYieldPrediction] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Request storage permission before processing
      const hasStoragePermission = await requestStoragePermission();
      if (!hasStoragePermission) {
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        analyzeImage();
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    setIsProcessing(true);
    setStressAnalysis('analyzing');
    setYieldPrediction(null);

    // Simulate AI analysis
    setTimeout(() => {
      const isHealthy = Math.random() > 0.3;
      setStressAnalysis(isHealthy ? 'healthy' : 'stressed');
      setYieldPrediction(Math.floor(Math.random() * 40) + 60); // 60-100%
      setIsProcessing(false);
    }, 3000);
  };

  const handleCameraCapture = async () => {
    const hasCameraPermission = await requestCameraPermission();
    if (!hasCameraPermission) {
      return;
    }

    // Simulate camera capture
    // In a real app, you would open the camera interface here
    alert('Camera feature would open here. For demo, please use file upload.');
  };

  const getStressColor = () => {
    switch (stressAnalysis) {
      case 'healthy':
        return 'text-green-600 bg-green-100 shadow-green-500/50';
      case 'stressed':
        return 'text-red-600 bg-red-100 shadow-red-500/50';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStressIcon = () => {
    switch (stressAnalysis) {
      case 'healthy':
        return <CheckCircle className="w-6 h-6" />;
      case 'stressed':
        return <AlertCircle className="w-6 h-6" />;
      default:
        return <Brain className="w-6 h-6" />;
    }
  };

  return (
    <div>
      <PermissionModal 
        isOpen={showPermissionModal}
        type={permissionType}
        onClose={closePermissionModal}
      />

      <h2 className="text-3xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'Poppins' }}>
        AI Plant Analysis
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Upload */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>
                Upload Plant Image
              </h3>

              {!uploadedImage ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 hover:border-emerald-500 transition-colors">
                  <div className="flex flex-col items-center">
                    <Upload className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-4" style={{ fontFamily: 'Inter' }}>
                      Drop your plant image here or click to browse
                    </p>
                    <div className="flex space-x-3">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 cursor-pointer transition-colors flex items-center"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                      </label>
                      <button
                        onClick={handleCameraCapture}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Camera
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <img
                    src={uploadedImage}
                    alt="Uploaded plant"
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                  <button
                    onClick={() => {
                      setUploadedImage(null);
                      setStressAnalysis(null);
                      setYieldPrediction(null);
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* AI Analysis Results */}
        <div className="space-y-6">
          {/* Stress Detection */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Poppins' }}>
              Plant Stress Analysis
            </h3>

            {stressAnalysis ? (
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ 
                    scale: 1,
                    boxShadow: stressAnalysis === 'healthy' ? '0 0 30px rgba(34, 197, 94, 0.3)' : 
                               stressAnalysis === 'stressed' ? '0 0 30px rgba(239, 68, 68, 0.3)' : 'none'
                  }}
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${getStressColor()}`}
                >
                  {getStressIcon()}
                </motion.div>

                <div className="text-2xl font-bold mb-2" style={{ fontFamily: 'Poppins' }}>
                  {stressAnalysis === 'analyzing' ? 'Analyzing...' :
                   stressAnalysis === 'healthy' ? 'Plant is Healthy' : 'Plant is Stressed'}
                </div>

                {stressAnalysis !== 'analyzing' && (
                  <p className="text-gray-600" style={{ fontFamily: 'Inter' }}>
                    {stressAnalysis === 'healthy' 
                      ? 'Your plant shows excellent health indicators with proper nutrition and hydration.'
                      : 'Detected signs of stress. Consider checking water levels, nutrients, or pest control.'
                    }
                  </p>
                )}

                {isProcessing && (
                  <div className="mt-4">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-400 py-8">
                <Brain className="w-12 h-12 mx-auto mb-4" />
                <p style={{ fontFamily: 'Inter' }}>Upload an image to analyze plant stress</p>
              </div>
            )}
          </motion.div>

          {/* Yield Prediction */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Poppins' }}>
              Yield Prediction
            </h3>

            {yieldPrediction ? (
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-gray-300"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <motion.path
                      className="text-emerald-600"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      initial={{ strokeDasharray: '0 100' }}
                      animate={{ strokeDasharray: `${yieldPrediction} 100` }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-600">{yieldPrediction}%</div>
                      <div className="text-xs text-gray-500">Expected</div>
                    </div>
                  </div>
                </div>

                <div className="text-lg font-semibold text-gray-900 mb-2">
                  Predicted Yield: {yieldPrediction}%
                </div>
                <p className="text-gray-600 text-sm" style={{ fontFamily: 'Inter' }}>
                  Based on current plant health and growth patterns
                </p>

                {/* Yield breakdown */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-emerald-600">
                      {Math.floor(yieldPrediction * 2.5)} kg
                    </div>
                    <div className="text-sm text-gray-600">Estimated Output</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-blue-600">12 days</div>
                    <div className="text-sm text-gray-600">To Harvest</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-8">
                <TrendingUp className="w-12 h-12 mx-auto mb-4" />
                <p style={{ fontFamily: 'Inter' }}>Upload an image to predict yield</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsTab;