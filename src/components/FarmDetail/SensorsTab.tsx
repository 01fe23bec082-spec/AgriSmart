import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Droplets, TestTube, Sprout, Wind, Beaker } from 'lucide-react';

const SensorsTab: React.FC = () => {
  const sensors = [
    {
      id: 1,
      name: 'Temperature',
      value: '24°C',
      icon: Thermometer,
      color: 'bg-orange-100 text-orange-600',
      status: 'normal'
    },
    {
      id: 2,
      name: 'Humidity',
      value: '68%',
      icon: Droplets,
      color: 'bg-blue-100 text-blue-600',
      status: 'normal'
    },
    {
      id: 3,
      name: 'Nitrogen',
      value: '42 ppm',
      icon: TestTube,
      color: 'bg-green-100 text-green-600',
      status: 'low'
    },
    {
      id: 4,
      name: 'Soil Moisture',
      value: '45%',
      icon: Sprout,
      color: 'bg-emerald-100 text-emerald-600',
      status: 'normal'
    },
    {
      id: 5,
      name: 'Wind Speed',
      value: '12 km/h',
      icon: Wind,
      color: 'bg-cyan-100 text-cyan-600',
      status: 'normal'
    },
    {
      id: 6,
      name: 'pH Level',
      value: '6.8',
      icon: Beaker,
      color: 'bg-purple-100 text-purple-600',
      status: 'normal'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'text-green-600 bg-green-100';
      case 'low':
        return 'text-yellow-600 bg-yellow-100';
      case 'high':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'Poppins' }}>
        Sensor Readings
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sensors.map((sensor, index) => {
          const Icon = sensor.icon;
          return (
            <motion.div
              key={sensor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${sensor.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(sensor.status)}`}>
                  {sensor.status}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
                {sensor.name}
              </h3>

              <div className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Inter' }}>
                {sensor.value}
              </div>

              {/* Progress bar for visual representation */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.random() * 100}%` }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                  className={`h-2 rounded-full ${sensor.color.replace('100', '500').replace('text-', 'bg-')}`}
                />
              </div>

              <p className="text-sm text-gray-500 mt-2" style={{ fontFamily: 'Raleway' }}>
                Last updated: 2 min ago
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SensorsTab;