import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Users, Settings, Bell, Search, Check, X, Edit3, Save, Ambulance as Cancel, Sprout, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, pendingUsers, approveUser, denyUser, notifications } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [editingFarm, setEditingFarm] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<any>({});

  // Mock farm data for admin editing
  const [farmData, setFarmData] = useState([
    {
      id: 1,
      name: 'Wheat Field A',
      crop: 'Wheat',
      symbol: '🌾',
      area: '45.2',
      humidity: '68',
      temperature: '24',
      nitrogen: '42',
      soilMoisture: '65',
      windSpeed: '12',
      ph: '6.8',
      userId: 'user-1',
      userEmail: 'farmer1@example.com'
    },
    {
      id: 2,
      name: 'Maize Farm B',
      crop: 'Maize',
      symbol: '🌽',
      area: '32.8',
      humidity: '72',
      temperature: '26',
      nitrogen: '38',
      soilMoisture: '58',
      windSpeed: '8',
      ph: '6.5',
      userId: 'user-2',
      userEmail: 'farmer2@example.com'
    },
    {
      id: 3,
      name: 'Rice Paddy C',
      crop: 'Rice',
      symbol: '🌱',
      area: '28.5',
      humidity: '85',
      temperature: '22',
      nitrogen: '45',
      soilMoisture: '78',
      windSpeed: '6',
      ph: '7.2',
      userId: 'user-3',
      userEmail: 'farmer3@example.com'
    }
  ]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEditFarm = (farmId: number) => {
    const farm = farmData.find(f => f.id === farmId);
    if (farm) {
      setEditingFarm(farmId);
      setEditValues({
        humidity: farm.humidity,
        temperature: farm.temperature,
        nitrogen: farm.nitrogen,
        soilMoisture: farm.soilMoisture,
        windSpeed: farm.windSpeed,
        ph: farm.ph
      });
    }
  };

  const handleSaveEdit = (farmId: number) => {
    setFarmData(prev => 
      prev.map(farm => 
        farm.id === farmId 
          ? { ...farm, ...editValues }
          : farm
      )
    );
    setEditingFarm(null);
    setEditValues({});
  };

  const handleCancelEdit = () => {
    setEditingFarm(null);
    setEditValues({});
  };

  const filteredFarms = farmData.filter(farm =>
    farm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farm.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farm.userEmail.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <h1 className="ml-3 text-xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
                AgroVision Admin
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
              >
                User View
              </button>

              <div className="relative">
                <Bell className="w-6 h-6 text-gray-400" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </div>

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>
                Admin Panel
              </h2>

              {/* Pending Users */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  Pending Approvals ({pendingUsers.length})
                </h3>
                
                {pendingUsers.length === 0 ? (
                  <p className="text-sm text-gray-500">No pending requests</p>
                ) : (
                  <div className="space-y-2">
                    {pendingUsers.map((pendingUser) => (
                      <div key={pendingUser.id} className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-sm font-medium text-gray-900 mb-1">
                          {pendingUser.email}
                        </div>
                        <div className="text-xs text-gray-500 mb-2">
                          {new Date(pendingUser.createdAt).toLocaleDateString()}
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => approveUser(pendingUser.id)}
                            className="flex-1 bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700 flex items-center justify-center"
                          >
                            <Check className="w-3 h-3 mr-1" />
                            Approve
                          </button>
                          <button
                            onClick={() => denyUser(pendingUser.id)}
                            className="flex-1 bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700 flex items-center justify-center"
                          >
                            <X className="w-3 h-3 mr-1" />
                            Deny
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Stats */}
              <div className="space-y-3">
                <div className="bg-emerald-50 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-emerald-600">{farmData.length}</div>
                  <div className="text-sm text-gray-600">Total Farms</div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{new Set(farmData.map(f => f.userId)).size}</div>
                  <div className="text-sm text-gray-600">Active Users</div>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{pendingUsers.length}</div>
                  <div className="text-sm text-gray-600">Pending Requests</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Poppins' }}>
                Farm Management
              </h2>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search farms, crops, or users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  style={{ fontFamily: 'Inter' }}
                />
              </div>
            </div>

            {/* Farm Cards */}
            <div className="space-y-4">
              {filteredFarms.map((farm) => (
                <motion.div
                  key={farm.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{farm.symbol}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>
                          {farm.name}
                        </h3>
                        <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter' }}>
                          Owner: {farm.userEmail} • {farm.area} acres
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      {editingFarm === farm.id ? (
                        <>
                          <button
                            onClick={() => handleSaveEdit(farm.id)}
                            className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                          >
                            <Save className="w-4 h-4" />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                          >
                            <Cancel className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleEditFarm(farm.id)}
                          className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sensor Data */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {[
                      { key: 'humidity', label: 'Humidity', unit: '%', color: 'blue' },
                      { key: 'temperature', label: 'Temperature', unit: '°C', color: 'orange' },
                      { key: 'nitrogen', label: 'Nitrogen', unit: 'ppm', color: 'green' },
                      { key: 'soilMoisture', label: 'Soil Moisture', unit: '%', color: 'emerald' },
                      { key: 'windSpeed', label: 'Wind Speed', unit: 'km/h', color: 'cyan' },
                      { key: 'ph', label: 'pH Level', unit: '', color: 'purple' }
                    ].map((sensor) => (
                      <div key={sensor.key} className="text-center">
                        <div className="text-sm text-gray-500 mb-1">{sensor.label}</div>
                        {editingFarm === farm.id ? (
                          <input
                            type="number"
                            step="0.1"
                            value={editValues[sensor.key] || ''}
                            onChange={(e) => setEditValues(prev => ({
                              ...prev,
                              [sensor.key]: e.target.value
                            }))}
                            className="w-full text-center font-semibold border border-gray-300 rounded px-2 py-1 text-sm"
                          />
                        ) : (
                          <div className={`font-semibold text-${sensor.color}-600`}>
                            {farm[sensor.key as keyof typeof farm]}{sensor.unit}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredFarms.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg" style={{ fontFamily: 'Inter' }}>
                  No farms found matching your search.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;