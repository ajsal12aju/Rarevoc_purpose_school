import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { HiArrowDown, HiSparkles, HiAcademicCap, HiLightBulb } from 'react-icons/hi2';
import AnimatedBackground from '../../components/animations/AnimatedBackground';

const dynamicPhrases = [
  "Future Leaders",
  "Confident Youth", 
  "Skilled Professionals",
  "Independent Earners",
  "Purpose-Driven Humans"
];

function DynamicRotatingPhrase() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % dynamicPhrases.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[100px] md:h-[120px] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ y: 50, opacity: 0, rotateX: 90 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: -50, opacity: 0, rotateX: -90 }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
          }}
          className="block text-center gradient-text font-black"
        >
          {dynamicPhrases[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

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

      gsap.from('.floating-elements', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 1,
        stagger: 0.3,
        ease: 'power3.out'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToPrograms = () => {
    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
  };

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

      {/* Floating Education Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="floating-elements absolute top-20 left-10 text-primary-yellow/20"
          animate={{ y: [-20, 20, -20], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiAcademicCap size={60} />
        </motion.div>
        <motion.div 
          className="floating-elements absolute bottom-32 right-16 text-primary-yellow/30"
          animate={{ y: [20, -20, 20], rotate: [0, -15, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiLightBulb size={40} />
        </motion.div>
        <motion.div 
          className="floating-elements absolute top-1/2 left-16 text-primary-yellow/20"
          animate={{ x: [-10, 10, -10], y: [-10, 10, -10] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <HiSparkles size={45} />
        </motion.div>
      </div>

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
          <HiAcademicCap className="text-primary-yellow text-xl" />
          <span className="text-accent-white font-medium">Purpose School for Kerala Youth</span>
        </motion.div>

        {/* Main Heading with Dynamic Rotating Phrase */}
        <h1 className="hero-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black mb-6 leading-tight">
          <span className="block text-accent-white">Transforming Kerala Youth Into</span>
          <DynamicRotatingPhrase />
        </h1>

        {/* Subheading */}
        <p className="hero-text text-lg sm:text-xl md:text-2xl text-accent-gray max-w-4xl mx-auto mb-12 leading-relaxed">
          Confused youth + outdated training = wasted potential. We solve this with 
          <span className="text-primary-yellow font-semibold"> AI-ready skills, personal mentorship, and real-world learning</span> that creates 
          <span className="text-primary-yellow font-semibold"> confident, skilled, and independent earners.</span>
        </p>

        {/* Problem Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="hero-text bg-dark-800/30 backdrop-blur-md border border-red-500/30 rounded-2xl p-6 mb-12 max-w-2xl mx-auto"
        >
          <p className="text-red-300 font-medium mb-2">The Hard Truth:</p>
          <p className="text-accent-white text-lg">
            Kerala youth follow this cycle: <span className="text-red-400">Study → Confusion → Random course → Low salary → Stress → Restart</span>
          </p>
          <p className="text-primary-yellow font-semibold mt-2">We break this permanently.</p>
        </motion.div>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,255,0,0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToPrograms}
            className="px-8 py-4 bg-gradient-yellow text-dark-900 font-bold text-lg rounded-full shadow-lg hover:shadow-2xl transition-all glow-effect group"
          >
            <span className="flex items-center gap-2">
              Explore Programs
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
            Free Career Call
          </motion.button>
        </div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto"
        >
          {[
            { number: '6+', label: 'Skill Tracks' },
            { number: '16', label: 'Week Programs' }, 
            { number: '1:1', label: 'Mentorship' },
            { number: '100%', label: 'Future Ready' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-yellow mb-1">
                {stat.number}
              </div>
              <div className="text-accent-gray font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-accent-gray cursor-pointer"
            onClick={scrollToPrograms}
          >
            <span className="text-sm font-medium">Discover Programs</span>
            <HiArrowDown className="text-xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
