import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowDown, HiSparkles } from 'react-icons/hi2';
import AnimatedBackground from '../../components/animations/AnimatedBackground';


export default function Hero() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPrograms = () => {
    const programsSection = document.getElementById("programs");
    programsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-theme-primary transition-colors duration-300">
      <AnimatedBackground />

      <div className="relative container mx-auto px-6 pt-32 md:pt-40 pb-24 flex items-center justify-center min-h-screen">
        <div className="max-w-5xl mx-auto text-center z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-6 py-3 mb-8 rounded-full bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/20"
          >
            <HiSparkles className="text-primary-yellow w-5 h-5" />
            <span className="text-primary-yellow font-medium">
              Kerala's Complete Future Transformation System
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-theme-primary mb-6 leading-tight"
          >
            Building Kerala's Most
            <br />
            <span className="gradient-text">Future-Ready Generation</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-theme-secondary mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            We transform confused students into <span className="text-primary-yellow font-bold">career-ready professionals</span> with <span className="text-primary-yellow font-bold">clarity, skills, and confidence</span>
          </motion.p>

          {/* Two Core Programs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto"
          >
            <div className="p-6 rounded-2xl bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 hover:border-primary-yellow transition-all duration-300 group">
              <h3 className="text-xl font-bold text-theme-primary mb-2 group-hover:text-primary-yellow transition-colors">
                Path-Finding Program
              </h3>
              <p className="text-theme-secondary">
                Find the right course, degree, or career with absolute clarity.
                No more confusion. No more regrets.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 hover:border-primary-yellow transition-all duration-300 group">
              <h3 className="text-xl font-bold text-theme-primary mb-2 group-hover:text-primary-yellow transition-colors">
                Transformational Molding Program
              </h3>
              <p className="text-theme-secondary">
                Complete life transformation. Build skills, discipline, mindset, and future-readiness.
              </p>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <button className="px-8 py-4 bg-primary-yellow text-black font-semibold rounded-full hover:bg-primary-gold transform hover:scale-105 transition-all duration-300 shadow-lg shadow-primary-yellow/50">
              Start Your Journey Today
            </button>
            <button className="px-8 py-4 bg-theme-secondary backdrop-blur-sm text-theme-primary font-semibold rounded-full hover:bg-theme-secondary/80 border border-theme-secondary transform hover:scale-105 transition-all duration-300">
              Book a Free Discovery Call
            </button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="cursor-pointer"
            onClick={scrollToPrograms}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-flex flex-col items-center gap-2 text-theme-tertiary hover:text-primary-yellow transition-colors"
            >
              <span className="text-sm">Explore Our Programs</span>
              <HiArrowDown className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-theme-primary to-transparent" />
    </section>
  );
}
