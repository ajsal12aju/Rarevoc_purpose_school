import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi2';
import { useInView } from '../../hooks/useInView';
import { keralaCrisis, missionStatement, whyRarevocWorks } from '../../data/rarevocPrograms';

export default function About() {
  const { ref, inView: isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="about" className="py-20 bg-theme-primary relative overflow-hidden transition-colors duration-300">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(128,128,128,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(128,128,128,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-theme-primary mb-4">
            Why <span className="gradient-text">Rarevoc</span> Exists
          </h2>
          <p className="text-xl text-theme-secondary max-w-3xl mx-auto">
            Solving Kerala's most urgent youth crisis with complete transformation
          </p>
        </motion.div>

        {/* The Kerala Crisis - Compact & Impactful */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="max-w-6xl mx-auto">
            {/* Compact Header */}
            <div className="text-center mb-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-1.5 mb-3">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-400 font-bold text-xs uppercase tracking-wider">Crisis</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-theme-primary mb-2">
                  {keralaCrisis.title}
                </h3>
                <p className="text-base text-theme-secondary max-w-2xl mx-auto">
                  {keralaCrisis.subtitle}
                </p>
              </motion.div>
            </div>

            {/* Compact Problems Grid - 2 Columns */}
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {keralaCrisis.problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.08 }}
                  className="group relative bg-gradient-to-br from-theme-secondary to-transparent border border-red-500/20 hover:border-primary-yellow/50 rounded-xl p-5 pt-7 transition-all duration-300"
                >
                  {/* Stat Badge - Top Right */}
                  <div className="absolute -top-3 -right-3 bg-theme-primary border-2 border-primary-yellow rounded-lg px-3 py-1.5 shadow-lg shadow-primary-yellow/20 z-10">
                    <span className="text-primary-yellow font-black text-sm whitespace-nowrap">
                      {problem.stat}
                    </span>
                  </div>

                  {/* Number Indicator */}
                  <div className="absolute top-5 left-5 w-7 h-7 rounded-full bg-red-500/20 flex items-center justify-center">
                    <span className="text-red-500 font-black text-xs">{index + 1}</span>
                  </div>

                  {/* Content */}
                  <div className="pl-10 pr-2">
                    <h4 className="text-theme-primary font-bold text-base mb-2 leading-tight">
                      {problem.issue}
                    </h4>
                    <p className="text-theme-secondary text-xs leading-relaxed">
                      {problem.impact}
                    </p>
                  </div>

                  {/* Danger Indicator */}
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-500/50 via-primary-yellow/30 to-transparent"></div>
                </motion.div>
              ))}
            </div>

            {/* Compact Solution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-gradient-to-r from-primary-yellow/15 via-primary-yellow/10 to-primary-yellow/5 border border-primary-yellow/40 rounded-xl p-6 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,0,0.1)_0%,transparent_70%)]"></div>
              <div className="relative">
                <div className="inline-block text-xs text-primary-yellow/70 uppercase tracking-wider mb-2 font-bold">
                  ✦ The Solution
                </div>
                <p className="text-lg md:text-xl font-black text-theme-primary leading-tight">
                  {keralaCrisis.solution}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Our Mission & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="bg-theme-secondary backdrop-blur-sm border border-theme-primary rounded-2xl p-8 transition-colors duration-300">
              <h3 className="text-2xl font-bold text-primary-yellow mb-4">Our Mission</h3>
              <p className="text-theme-secondary leading-relaxed">
                {missionStatement.mission}
              </p>
            </div>
            
            <div className="bg-theme-secondary backdrop-blur-sm border border-theme-primary rounded-2xl p-8 transition-colors duration-300">
              <h3 className="text-2xl font-bold text-primary-yellow mb-4">Our Vision</h3>
              <p className="text-theme-secondary leading-relaxed">
                {missionStatement.vision}
              </p>
            </div>
            
            <div className="bg-theme-secondary backdrop-blur-sm border border-theme-primary rounded-2xl p-8 transition-colors duration-300">
              <h3 className="text-2xl font-bold text-primary-yellow mb-4">Our Promise</h3>
              <p className="text-theme-secondary leading-relaxed">
                {missionStatement.promise}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Why Rarevoc Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold text-theme-primary text-center mb-10">
              Why <span className="gradient-text">Rarevoc</span> Works
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {whyRarevocWorks.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="bg-theme-secondary backdrop-blur-sm border border-theme-secondary rounded-xl p-6 hover:border-primary-yellow/50 transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary-yellow/20 rounded-full flex items-center justify-center">
                      <HiCheckCircle className="text-primary-yellow w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-theme-primary font-bold mb-2">
                        {item.principle}
                      </h4>
                      <p className="text-theme-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
