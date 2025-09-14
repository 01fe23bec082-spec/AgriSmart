import { useState, useCallback } from 'react';

interface PermissionState {
  camera: 'granted' | 'denied' | 'prompt' | 'unknown';
  storage: 'granted' | 'denied' | 'prompt' | 'unknown';
}

export const usePermissions = () => {
  const [permissions, setPermissions] = useState<PermissionState>({
    camera: 'unknown',
    storage: 'unknown'
  });

  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [permissionType, setPermissionType] = useState<'camera' | 'storage' | null>(null);

  const requestCameraPermission = useCallback(async (): Promise<boolean> => {
    try {
      // Check if we already have permission
      if (navigator.permissions) {
        const permission = await navigator.permissions.query({ name: 'camera' as PermissionName });
        if (permission.state === 'granted') {
          setPermissions(prev => ({ ...prev, camera: 'granted' }));
          return true;
        }
      }

      // Show permission modal first
      setPermissionType('camera');
      setShowPermissionModal(true);

      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      
      // Stop the stream immediately as we just needed permission
      stream.getTracks().forEach(track => track.stop());
      
      setPermissions(prev => ({ ...prev, camera: 'granted' }));
      setShowPermissionModal(false);
      return true;
    } catch (error) {
      console.error('Camera permission denied:', error);
      setPermissions(prev => ({ ...prev, camera: 'denied' }));
      setShowPermissionModal(false);
      return false;
    }
  }, []);

  const requestStoragePermission = useCallback(async (): Promise<boolean> => {
    try {
      // For storage, we'll use the File System Access API if available
      if ('showOpenFilePicker' in window) {
        setPermissionType('storage');
        setShowPermissionModal(true);
        
        // This will trigger the permission request
        await (window as any).showOpenFilePicker({
          types: [{
            description: 'Images',
            accept: { 'image/*': ['.png', '.jpg', '.jpeg'] }
          }]
        });
        
        setPermissions(prev => ({ ...prev, storage: 'granted' }));
        setShowPermissionModal(false);
        return true;
      } else {
        // Fallback for browsers without File System Access API
        setPermissions(prev => ({ ...prev, storage: 'granted' }));
        return true;
      }
    } catch (error) {
      console.error('Storage permission denied:', error);
      setPermissions(prev => ({ ...prev, storage: 'denied' }));
      setShowPermissionModal(false);
      return false;
    }
  }, []);

  const closePermissionModal = useCallback(() => {
    setShowPermissionModal(false);
    setPermissionType(null);
  }, []);

  return {
    permissions,
    showPermissionModal,
    permissionType,
    requestCameraPermission,
    requestStoragePermission,
    closePermissionModal
  };
};