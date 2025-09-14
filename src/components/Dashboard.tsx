import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, Bell, Settings, Sprout, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import FarmCard from './FarmCard';
import NotificationDropdown from './NotificationDropdown';
import SettingsModal from './SettingsModal';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, notifications } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const farmData = [
    {
      id: 1,
      name: 'Wheat Field A',
      crop: 'Wheat',
      symbol: '🌾',
      area: '45.2',
      humidity: '68%',
      temperature: '24°C',
      nitrogen: '42 ppm',
      soilMoisture: '65%',
      windSpeed: '12 km/h',
      ph: '6.8',
      image: 'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg'
    },
    {
      id: 2,
      name: 'Maize Farm B',
      crop: 'Maize',
      symbol: '🌽',
      area: '32.8',
      humidity: '72%',
      temperature: '26°C',
      nitrogen: '38 ppm',
      soilMoisture: '58%',
      windSpeed: '8 km/h',
      ph: '6.5',
      image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg'
    },
    {
      id: 3,
      name: 'Rice Paddy C',
      crop: 'Rice',
      symbol: '🌱',
      area: '28.5',
      humidity: '85%',
      temperature: '22°C',
      nitrogen: '45 ppm',
      soilMoisture: '78%',
      windSpeed: '6 km/h',
      ph: '7.2',
      image: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg'
    },
    {
      id: 4,
      name: 'Cotton Field D',
      crop: 'Cotton',
      symbol: '🌿',
      area: '38.7',
      humidity: '65%',
      temperature: '28°C',
      nitrogen: '35 ppm',
      soilMoisture: '52%',
      windSpeed: '15 km/h',
      ph: '6.3',
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg'
    },
    {
      id: 5,
      name: 'Soybean Farm E',
      crop: 'Soybean',
      symbol: '🫘',
      area: '42.1',
      humidity: '70%',
      temperature: '25°C',
      nitrogen: '48 ppm',
      soilMoisture: '62%',
      windSpeed: '10 km/h',
      ph: '6.9',
      image: 'https://images.pexels.com/photos/1402774/pexels-photo-1402774.jpeg'
    },
    {
      id: 6,
      name: 'Tomato Greenhouse F',
      crop: 'Tomato',
      symbol: '🍅',
      area: '15.3',
      humidity: '78%',
      temperature: '27°C',
      nitrogen: '52 ppm',
      soilMoisture: '72%',
      windSpeed: '5 km/h',
      ph: '6.6',
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg'
    }
  ];

  const filteredFarms = farmData.filter(farm =>
    farm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farm.crop.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      setIsListening(true);
      recognition.start();

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      alert('Speech recognition not supported in this browser');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <h1 className="ml-3 text-xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
                AgroVision
              </h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search farms, crops..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  style={{ fontFamily: 'Inter' }}
                />
                <button
                  onClick={startVoiceRecognition}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-colors ${
                    isListening ? 'bg-red-500 text-white' : 'text-gray-400 hover:text-emerald-600'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              {user?.role === 'admin' && (
                <button
                  onClick={() => navigate('/admin')}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                >
                  Admin Panel
                </button>
              )}

              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 text-gray-400 hover:text-emerald-600 relative"
                >
                  <Bell className="w-6 h-6" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </button>
                {showNotifications && (
                  <NotificationDropdown 
                    notifications={notifications}
                    onClose={() => setShowNotifications(false)} 
                  />
                )}
              </div>

              <button
                onClick={() => setShowSettings(true)}
                className="p-2 text-gray-400 hover:text-emerald-600"
              >
                <Settings className="w-6 h-6" />
              </button>

              <div className="flex items-center space-x-2">
                <div className="text-sm text-gray-600" style={{ fontFamily: 'Inter' }}>
                  {user?.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-600"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
            Farm Overview
          </h2>
          <p className="text-gray-600" style={{ fontFamily: 'Inter' }}>
            Monitor your farms in real-time
          </p>
        </div>

        {/* Farm Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFarms.map((farm) => (
            <FarmCard
              key={farm.id}
              farm={farm}
              onClick={() => navigate(`/farm/${farm.id}`)}
            />
          ))}
        </div>

        {filteredFarms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg" style={{ fontFamily: 'Inter' }}>
              No farms found matching your search.
            </p>
          </div>
        )}
      </main>

      {/* Modals */}
      {showSettings && (
        <SettingsModal 
          onClose={() => setShowSettings(false)} 
          user={user}
        />
      )}
    </div>
  );
};

export default Dashboard;