import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { HiArrowDown, HiSparkles } from 'react-icons/hi';
import AnimatedBackground from '../../components/animations/AnimatedBackground';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
      });

      gsap.from('.hero-cta', {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        ease: 'back.out(1.7)'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-radial from-dark-700 via-dark-900 to-dark-900"></div>
      
      {/* Animated Background Effects */}
      <AnimatedBackground />

      {/* Grid Pattern */}
  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,0,0.05)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

      {/* Content */}
      <div className="relative z-10 section-container text-center pt-32 pb-20">
        {/* Top Badge */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 0.8, 
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
          className="hero-text inline-flex items-center gap-2 px-6 py-3 bg-dark-800/50 backdrop-blur-md border border-primary-yellow/30 rounded-full mb-8"
        >
          <HiSparkles className="text-primary-yellow text-xl" />
          <span className="text-accent-white font-medium">Creative Digital Agency</span>
        </motion.div>

        {/* Main Heading with Dynamic Rotating Phrase */}
        <h1 className="hero-text text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black mb-6 leading-tight">
          <span className="block text-accent-white">We Create</span>
          <DynamicRotatingPhrase />
        </h1>

        {/* Subheading */}
        <p className="hero-text text-lg sm:text-xl md:text-2xl text-accent-gray max-w-3xl mx-auto mb-12 leading-relaxed">
          Transforming brands through cutting-edge design, development, and marketing strategies. 
          <span className="text-primary-yellow font-semibold"> Your vision. Our innovation.</span>
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,255,0,0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-yellow text-dark-900 font-bold text-lg rounded-full shadow-lg hover:shadow-2xl transition-all glow-effect group"
          >
            <span className="flex items-center gap-2">
              Explore Services
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-transparent border-2 border-primary-yellow text-primary-yellow font-bold text-lg rounded-full hover:bg-primary-yellow/10 transition-all"
          >
            View Portfolio
          </motion.button>
        </div>

        {/* Stats */}
        <div className="hero-text grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          {[
            { value: '500+', label: 'Projects Delivered' },
            { value: '200+', label: 'Happy Clients' },
            { value: '50+', label: 'Team Members' },
            { value: '15+', label: 'Years Experience' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm md:text-base text-accent-gray">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <HiArrowDown className="text-primary-yellow text-3xl" />
        </motion.div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent"></div>
    </section>
  );
}

// Dynamic phrase component: rotates through three related phrases with letter-by-letter animation

const phrases = [
  'Digital Magic',
  'Creative Strategy',
  'Brand Elevation'
];

function DynamicRotatingPhrase() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % phrases.length);
    }, 6000); // rotate every 6s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="block relative min-h-[1.2em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={phrases[index]}
          className="gradient-text text-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{ 
            display: 'inline-block',
            backfaceVisibility: 'hidden',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale'
          }}
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
