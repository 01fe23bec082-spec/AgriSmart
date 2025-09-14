import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const GraphsTab: React.FC = () => {
  const humidityData = [
    { time: '00:00', humidity: 65 },
    { time: '04:00', humidity: 72 },
    { time: '08:00', humidity: 68 },
    { time: '12:00', humidity: 58 },
    { time: '16:00', humidity: 62 },
    { time: '20:00', humidity: 70 },
  ];

  const irrigationData = [
    { day: 'Mon', amount: 120 },
    { day: 'Tue', amount: 150 },
    { day: 'Wed', amount: 90 },
    { day: 'Thu', amount: 180 },
    { day: 'Fri', amount: 110 },
    { day: 'Sat', amount: 200 },
    { day: 'Sun', amount: 160 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-gray-900 font-semibold">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}{entry.name === 'humidity' ? '%' : 'L'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'Poppins' }}>
        Analytics & Trends
      </h2>

      <div className="space-y-8">
        {/* Humidity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              Humidity Levels (24h)
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Inter' }}>
              Real-time humidity monitoring throughout the day
            </p>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={humidityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#666"
                  style={{ fontFamily: 'Inter', fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#666"
                  style={{ fontFamily: 'Inter', fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="humidity" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#3B82F6', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Irrigation Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
              Weekly Irrigation Usage
            </h3>
            <p className="text-gray-600" style={{ fontFamily: 'Inter' }}>
              Water consumption patterns over the past week
            </p>
          </div>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={irrigationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="day" 
                  stroke="#666"
                  style={{ fontFamily: 'Inter', fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#666"
                  style={{ fontFamily: 'Inter', fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="amount" 
                  fill="#10B981"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">68%</div>
            <div className="text-gray-600" style={{ fontFamily: 'Inter' }}>Avg Humidity</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">1,010L</div>
            <div className="text-gray-600" style={{ fontFamily: 'Inter' }}>Total Usage</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">24°C</div>
            <div className="text-gray-600" style={{ fontFamily: 'Inter' }}>Avg Temp</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">7</div>
            <div className="text-gray-600" style={{ fontFamily: 'Inter' }}>Active Days</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GraphsTab;