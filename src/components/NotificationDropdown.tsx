import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Info, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Notification } from '../types/auth';

interface NotificationDropdownProps {
  notifications: Notification[];
  onClose: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ notifications, onClose }) => {
  const { markNotificationRead, dismissNotification } = useAuth();

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return { icon: AlertTriangle, color: 'text-amber-500' };
      case 'info':
        return { icon: Info, color: 'text-blue-500' };
      case 'success':
        return { icon: CheckCircle, color: 'text-green-500' };
      case 'error':
        return { icon: AlertTriangle, color: 'text-red-500' };
      default:
        return { icon: Info, color: 'text-gray-500' };
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      markNotificationRead(notification.id);
    }
  };

  const handleDismiss = (e: React.MouseEvent, notificationId: string) => {
    e.stopPropagation();
    dismissNotification(notificationId);
  };

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
      >
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>
            Notifications
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto">
          {notifications.map((notification) => {
            const { icon: Icon, color } = getNotificationIcon(notification.type);
            return (
              <div 
                key={notification.id} 
                className={`p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 cursor-pointer relative ${
                  !notification.read ? 'bg-blue-50' : ''
                }`}
                onClick={() => handleNotificationClick(notification)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full bg-gray-100 ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>
                      {notification.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1" style={{ fontFamily: 'Inter' }}>
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400 mt-1" style={{ fontFamily: 'Inter' }}>
                      {notification.time}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDismiss(e, notification.id)}
                    className="text-gray-400 hover:text-gray-600 p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {!notification.read && (
                  <div className="absolute left-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
              </div>
            );
          })}
        </div>

        {notifications.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p style={{ fontFamily: 'Inter' }}>No notifications</p>
          </div>
        )}

        <div className="p-4 border-t border-gray-200">
          <button className="w-full text-center text-sm text-emerald-600 hover:text-emerald-700 font-medium">
            View All Notifications
          </button>
        </div>
      </motion.div>
    </>
  );
};

export default NotificationDropdown;