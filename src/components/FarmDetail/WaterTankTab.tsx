import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, TrendingUp, TrendingDown, Calendar } from 'lucide-react';

const WaterTankTab: React.FC = () => {
  const [waterLevel] = useState(65); // 65% full

  const irrigationHistory = [
    { date: '2025-01-15', amount: 150, duration: '2h 30m' },
    { date: '2025-01-13', amount: 120, duration: '2h 00m' },
    { date: '2025-01-11', amount: 180, duration: '3h 15m' },
    { date: '2025-01-09', amount: 90, duration: '1h 45m' },
    { date: '2025-01-07', amount: 200, duration: '3h 30m' }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'Poppins' }}>
        Water Management
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Water Tank */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              Main Water Tank
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Inter' }}>
              Current Level: {waterLevel}%
            </p>
          </div>

          {/* 3D Tank */}
          <div className="relative mx-auto w-48 h-64 mb-6">
            {/* Tank Container */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-300 to-gray-400 rounded-lg shadow-inner">
              {/* Water */}
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${waterLevel}%` }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-600 to-blue-400 rounded-b-lg overflow-hidden"
                style={{ 
                  background: `linear-gradient(to top, 
                    rgba(37, 99, 235, 0.9) 0%, 
                    rgba(59, 130, 246, 0.8) 50%, 
                    rgba(96, 165, 250, 0.7) 100%)`
                }}
              >
                {/* Ripple Effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-4 bg-blue-300 rounded-full opacity-50"
                />
                <motion.div
                  animate={{
                    scale: [1.1, 1, 1.1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5
                  }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-6 bg-blue-200 rounded-full opacity-30"
                />
              </motion.div>
            </div>

            {/* Tank Level Indicator */}
            <div className="absolute right-4 top-0 bottom-0 w-8 bg-white rounded-r-lg shadow-inner">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${waterLevel}%` }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-br-lg"
              />
              <div className="absolute inset-0 flex flex-col justify-between py-2 text-xs text-gray-600">
                <span>100%</span>
                <span>50%</span>
                <span>0%</span>
              </div>
            </div>
          </div>

          {/* Tank Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{waterLevel}%</div>
              <div className="text-sm text-gray-600">Current</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">5,200L</div>
              <div className="text-sm text-gray-600">Capacity</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">3,380L</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
          </div>
        </div>

        {/* Irrigation History */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins' }}>
              Irrigation History
            </h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            {irrigationHistory.map((entry, index) => (
              <motion.div
                key={entry.date}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900" style={{ fontFamily: 'Inter' }}>
                      {entry.amount}L
                    </div>
                    <div className="text-sm text-gray-600" style={{ fontFamily: 'Inter' }}>
                      {new Date(entry.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-medium text-gray-900" style={{ fontFamily: 'Inter' }}>
                    {entry.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    {entry.amount > 150 ? (
                      <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
                    )}
                    {entry.amount > 150 ? 'High' : 'Normal'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="w-full mt-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium">
            Start Irrigation
          </button>
        </div>
      </div>
    </div>
  );
};

export default WaterTankTab;