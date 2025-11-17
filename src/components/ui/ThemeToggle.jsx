import { motion } from 'framer-motion';
import { HiSun, HiMoon } from 'react-icons/hi2';
import { useTheme } from '../../contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-14 h-7 rounded-full p-1 transition-colors duration-300 ${
        isDark ? 'bg-primary-yellow/20 border border-primary-yellow/40' : 'bg-gray-300 border border-gray-400'
      }`}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      {/* Sliding Circle */}
      <motion.div
        className={`absolute top-1 w-5 h-5 rounded-full shadow-lg flex items-center justify-center ${
          isDark ? 'bg-primary-yellow' : 'bg-white'
        }`}
        animate={{
          x: isDark ? 2 : 30
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30
        }}
      >
        {isDark ? (
          <HiMoon className="w-3 h-3 text-black" />
        ) : (
          <HiSun className="w-3 h-3 text-yellow-600" />
        )}
      </motion.div>

      {/* Icons on track */}
      <div className="absolute inset-0 flex items-center justify-between px-2.5 pointer-events-none">
        <HiMoon className={`w-3 h-3 transition-opacity duration-300 ${isDark ? 'opacity-0' : 'opacity-40 text-gray-600'}`} />
        <HiSun className={`w-3 h-3 transition-opacity duration-300 ${isDark ? 'opacity-40 text-primary-yellow' : 'opacity-0'}`} />
      </div>
    </motion.button>
  );
}
