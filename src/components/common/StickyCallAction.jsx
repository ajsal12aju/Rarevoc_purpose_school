import { motion } from 'framer-motion';
import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function StickyCallAction() {
  const phoneNumber = '9645588095';
  
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-4">
      {/* WhatsApp Button */}
      <motion.a
        href={`https://wa.me/91${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-2xl hover:shadow-green-500/25 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <FaWhatsapp className="text-white text-2xl" />
        
        {/* Tooltip */}
        <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-dark-900/95 backdrop-blur-sm text-accent-white px-4 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap border border-primary-yellow/20 shadow-xl">
          Chat on WhatsApp
          <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-dark-900 border-r border-b border-primary-yellow/20 rotate-45"></div>
        </div>
      </motion.a>

      {/* Call Button */}
      <motion.a
        href={`tel:+91${phoneNumber}`}
        className="group relative flex items-center justify-center w-16 h-16 bg-primary-yellow hover:bg-primary-yellow/90 rounded-full shadow-2xl hover:shadow-primary-yellow/25 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <FiPhone className="text-dark-900 text-2xl" />
        
        {/* Tooltip */}
        <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-dark-900/95 backdrop-blur-sm text-accent-white px-4 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap border border-primary-yellow/20 shadow-xl">
          Call {phoneNumber}
          <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-dark-900 border-r border-b border-primary-yellow/20 rotate-45"></div>
        </div>
      </motion.a>

      {/* Pulse Animation for Call Button */}
      <motion.div
        className="absolute bottom-4 right-0 w-16 h-16 bg-primary-yellow/20 rounded-full pointer-events-none"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.4, 0, 0.4]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}