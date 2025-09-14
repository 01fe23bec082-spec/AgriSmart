import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Thermometer, Droplets, Beaker, Sprout, Wind, TestTube } from 'lucide-react';
import SensorsTab from './FarmDetail/SensorsTab';
import WaterTankTab from './FarmDetail/WaterTankTab';
import GraphsTab from './FarmDetail/GraphsTab';
import AIInsightsTab from './FarmDetail/AIInsightsTab';

const FarmDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('sensors');

  const farmName = `Farm ${id}`;

  const tabs = [
    { id: 'sensors', label: 'Sensors', icon: Thermometer },
    { id: 'water', label: 'Water Tank', icon: Droplets },
    { id: 'graphs', label: 'Graphs', icon: Beaker },
    { id: 'ai', label: 'AI Insights', icon: Sprout }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'sensors':
        return <SensorsTab />;
      case 'water':
        return <WaterTankTab />;
      case 'graphs':
        return <GraphsTab />;
      case 'ai':
        return <AIInsightsTab />;
      default:
        return <SensorsTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-emerald-600 hover:text-emerald-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
            {farmName}
          </h1>
          <p className="text-gray-600 mt-1" style={{ fontFamily: 'Inter' }}>
            Detailed monitoring and control
          </p>
        </div>

        <nav className="p-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg mb-2 transition-colors ${
                  activeTab === tab.id
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium" style={{ fontFamily: 'Inter' }}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FarmDetail;