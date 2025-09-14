import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const WelcomePage: React.FC = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const namasteTexts = [
    'Namaste', // English
    'नमस्ते', // Hindi
    'ನಮಸ್ತೆ', // Kannada
    'नमस्कार', // Marathi
    'નમસ્તે' // Gujarati
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < namasteTexts.length - 1) {
          return prev + 1;
        } else {
          setTimeout(() => navigate('/login'), 1000);
          return prev;
        }
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [navigate, namasteTexts.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-100 to-teal-50 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-emerald-300 rounded-full animate-bounce"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-teal-300 rounded-full animate-ping"></div>
      </div>
      
      <div className="text-center z-10">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 1.2 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="text-6xl md:text-8xl font-bold text-emerald-700 mb-8"
          style={{ fontFamily: 'Poppins' }}
        >
          {namasteTexts[currentIndex]}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"
        />
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="flex space-x-2">
          {namasteTexts.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                index <= currentIndex ? 'bg-emerald-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default WelcomePage;