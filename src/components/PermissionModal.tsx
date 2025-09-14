import React from 'react';
import { motion } from 'framer-motion';
import { Camera, HardDrive, Shield, X } from 'lucide-react';

interface PermissionModalProps {
  isOpen: boolean;
  type: 'camera' | 'storage' | null;
  onClose: () => void;
}

const PermissionModal: React.FC<PermissionModalProps> = ({ isOpen, type, onClose }) => {
  if (!isOpen || !type) return null;

  const getPermissionInfo = () => {
    switch (type) {
      case 'camera':
        return {
          icon: Camera,
          title: 'Camera Access Required',
          description: 'AgroVision needs camera access to capture plant images for AI analysis. This helps us provide accurate stress detection and yield predictions for your crops.',
          benefits: [
            'Take photos of your plants for analysis',
            'Get AI-powered health assessments',
            'Receive yield predictions',
            'Monitor crop conditions remotely'
          ]
        };
      case 'storage':
        return {
          icon: HardDrive,
          title: 'Storage Access Required',
          description: 'AgroVision needs storage access to save and manage your plant images and analysis results for future reference.',
          benefits: [
            'Save plant analysis results',
            'Access historical data',
            'Export reports and images',
            'Sync data across devices'
          ]
        };
      default:
        return null;
    }
  };

  const permissionInfo = getPermissionInfo();
  if (!permissionInfo) return null;

  const Icon = permissionInfo.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-white rounded-xl shadow-2xl max-w-md w-full mx-4"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="p-3 bg-emerald-100 rounded-full mr-3">
                <Icon className="w-6 h-6 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
                {permissionInfo.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-6">
            <div className="flex items-start mb-4">
              <Shield className="w-5 h-5 text-emerald-600 mt-1 mr-3 flex-shrink-0" />
              <p className="text-gray-600" style={{ fontFamily: 'Inter' }}>
                {permissionInfo.description}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
                This will enable:
              </h3>
              {permissionInfo.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600" style={{ fontFamily: 'Inter' }}>
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-600 hover:text-gray-700 font-medium"
              style={{ fontFamily: 'Inter' }}
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition-colors"
              style={{ fontFamily: 'Inter' }}
            >
              Allow Access
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-4 text-center" style={{ fontFamily: 'Inter' }}>
            Your privacy is important to us. We only use permissions for the features you request.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default PermissionModal;