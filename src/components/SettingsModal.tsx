import React from 'react';
import { motion } from 'framer-motion';
import { X, User, Bell, Shield, Globe, Palette, Lock } from 'lucide-react';
import { User as UserType } from '../types/auth';
import PasswordUpdateForm from './PasswordUpdateForm';

interface SettingsModalProps {
  user: UserType | null;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ user, onClose }) => {
  const [activeSection, setActiveSection] = React.useState<string>('account');

  const settingsSections = [
    {
      id: 'account',
      title: 'Account',
      icon: User,
      items: ['Profile Settings', 'Account Preferences']
    },
    {
      id: 'password',
      title: 'Password',
      icon: Lock,
      items: ['Change Password']
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: Bell,
      items: ['Push Notifications', 'Email Alerts', 'SMS Notifications']
    },
    {
      id: 'privacy',
      title: 'Privacy',
      icon: Shield,
      items: ['Data Privacy', 'Location Access', 'Camera Permissions']
    },
    {
      id: 'language',
      title: 'Language',
      icon: Globe,
      items: ['English', 'हिंदी', 'ಕನ್ನಡ', 'मराठी']
    },
    {
      id: 'appearance',
      title: 'Appearance',
      icon: Palette,
      items: ['Light Mode', 'Dark Mode', 'Auto Theme']
    }
  ];

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'password':
        return <PasswordUpdateForm />;
      case 'account':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <input
                type="text"
                value={user?.role === 'admin' ? 'Administrator' : 'User'}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Member Since</label>
              <input
                type="text"
                value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : ''}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
              />
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-2">
            {settingsSections.find(s => s.id === activeSection)?.items.map((item, itemIndex) => (
              <div key={itemIndex} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <span className="text-gray-700" style={{ fontFamily: 'Inter' }}>
                  {item}
                </span>
                <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                  Configure
                </button>
              </div>
            ))}
          </div>
        );
    }
  };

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
        className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
      >
        <div className="flex h-full">
          {/* Sidebar */}
          <div className="w-1/3 bg-gray-50 border-r border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
                Settings
              </h2>
            </div>
            <nav className="p-2">
              {settingsSections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center px-3 py-2 rounded-lg mb-1 transition-colors text-left ${
                      activeSection === section.id
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    <span className="text-sm font-medium" style={{ fontFamily: 'Inter' }}>
                      {section.title}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>
                {settingsSections.find(s => s.id === activeSection)?.title}
              </h3>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-6 overflow-y-auto">
              {renderSectionContent()}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsModal;