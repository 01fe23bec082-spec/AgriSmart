import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Droplets, Thermometer } from 'lucide-react';

interface Farm {
  id: number;
  name: string;
  crop: string;
  symbol: string;
  area: string;
  humidity: string;
  temperature: string;
  image: string;
}

interface FarmCardProps {
  farm: Farm;
  onClick: () => void;
}

const FarmCard: React.FC<FarmCardProps> = ({ farm, onClick }) => {
  return (
    <motion.div
      whileHover={{ 
        y: -8, 
        rotateX: 5, 
        rotateY: 5,
        scale: 1.02 
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform-gpu"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={farm.image}
          alt={farm.crop}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
          <span className="text-2xl">{farm.symbol}</span>
        </div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'Poppins' }}>
            {farm.name}
          </h3>
          <p className="text-sm opacity-90" style={{ fontFamily: 'Inter' }}>
            {farm.crop}
          </p>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-sm text-gray-500 mb-1" style={{ fontFamily: 'Raleway' }}>
              Area
            </p>
            <p className="font-semibold text-gray-900" style={{ fontFamily: 'Inter' }}>
              {farm.area} acres
            </p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Droplets className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-sm text-gray-500 mb-1" style={{ fontFamily: 'Raleway' }}>
              Humidity
            </p>
            <p className="font-semibold text-gray-900" style={{ fontFamily: 'Inter' }}>
              {farm.humidity}
            </p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Thermometer className="w-5 h-5 text-orange-500" />
            </div>
            <p className="text-sm text-gray-500 mb-1" style={{ fontFamily: 'Raleway' }}>
              Temperature
            </p>
            <p className="font-semibold text-gray-900" style={{ fontFamily: 'Inter' }}>
              {farm.temperature}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FarmCard;