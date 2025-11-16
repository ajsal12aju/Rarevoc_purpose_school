import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiArrowRight, HiClock, HiUsers, HiAcademicCap, HiCodeBracket, HiArrowTrendingUp, HiVideoCamera, HiPaintBrush, HiMegaphone, HiLightBulb } from 'react-icons/hi2';
import { schoolPrograms } from '../../data/schoolData';

const iconMap = {
  compass: HiLightBulb,
  megaphone: HiMegaphone,
  code: HiCodeBracket,
  video: HiVideoCamera,
  palette: HiPaintBrush,
  trendingUp: HiArrowTrendingUp,
};

function ProgramCard({ program, index }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const IconComponent = iconMap[program.icon] || HiAcademicCap;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-dark-800/50 backdrop-blur-md border border-primary-yellow/20 rounded-3xl p-8 hover:border-primary-yellow/40 transition-all duration-500 group hover:transform hover:scale-105"
    >
      {/* Program Header */}
      <div className="flex items-start justify-between mb-6">
        <div className={`p-4 rounded-2xl bg-gradient-to-br ${program.gradient} shadow-lg`}>
          <IconComponent className="w-8 h-8 text-white" />
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-yellow/10 text-primary-yellow rounded-full text-sm font-medium">
            <HiClock className="w-4 h-4" />
            {program.duration}
          </span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-2xl font-bold text-accent-white mb-2 group-hover:text-primary-yellow transition-colors">
          {program.title}
        </h3>
        <p className="text-primary-yellow font-semibold mb-2">{program.subtitle}</p>
        <p className="text-accent-gray leading-relaxed">{program.tagline}</p>
      </div>

      {/* Program Phases */}
      <div className="space-y-4 mb-8">
        {program.phases.map((phase, phaseIndex) => (
          <div key={phaseIndex} className="border-l-2 border-primary-yellow/30 pl-6">
            <h4 className="text-lg font-semibold text-accent-white mb-2">
              {phase.category}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {phase.items.slice(0, 3).map((item, itemIndex) => (
                <div key={itemIndex} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-yellow rounded-full flex-shrink-0"></div>
                  <span className="text-accent-gray text-sm">{item}</span>
                </div>
              ))}
              {phase.items.length > 3 && (
                <div className="text-primary-yellow text-sm font-medium mt-1">
                  +{phase.items.length - 3} more skills
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3 px-6 bg-primary-yellow/10 hover:bg-primary-yellow hover:text-dark-900 text-primary-yellow border border-primary-yellow rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 group"
      >
        Learn More
        <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </motion.div>
  );
}

function ProgramPhases() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const phases = [
    { phase: 1, title: 'Awareness & Clarity', duration: '2 weeks', description: 'Discover your strengths and career options' },
    { phase: 2, title: 'Mindset Molding', duration: '2 weeks', description: 'Build confidence and discipline' },
    { phase: 3, title: 'Future Foundations', duration: '3 weeks', description: 'Master AI tools and digital literacy' },
    { phase: 4, title: 'Skill Specialization', duration: '8-16 weeks', description: 'Choose your high-income skill track' },
    { phase: 5, title: 'Portfolio Building', duration: '4 weeks', description: 'Create projects and earning systems' },
    { phase: 6, title: 'Mentorship & Growth', duration: 'Ongoing', description: 'Continuous support and guidance' }
  ];

  return (
    <div className="mt-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h3 className="text-3xl md:text-4xl font-bold text-accent-white mb-4">
          The Rarevoc Transformation System™
        </h3>
        <p className="text-accent-gray text-lg max-w-3xl mx-auto">
          A systematic approach to transform confused youth into confident, skilled professionals
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {phases.map((phase, index) => (
          <motion.div
            key={phase.phase}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative bg-dark-800/30 backdrop-blur-md border border-primary-yellow/20 rounded-2xl p-6 group hover:border-primary-yellow/40 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-yellow to-yellow-600 rounded-full flex items-center justify-center text-dark-900 font-bold text-lg">
                {phase.phase}
              </div>
              <div>
                <h4 className="text-xl font-semibold text-accent-white">{phase.title}</h4>
                <p className="text-primary-yellow text-sm font-medium">{phase.duration}</p>
              </div>
            </div>
            <p className="text-accent-gray leading-relaxed">{phase.description}</p>
            
            {index < phases.length - 1 && (
              <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 text-primary-yellow/30">
                <HiArrowRight className="w-6 h-6" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Programs() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="programs" className="py-20 bg-dark-900">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-yellow/10 border border-primary-yellow/30 rounded-full mb-6"
          >
            <HiAcademicCap className="text-primary-yellow" />
            <span className="text-primary-yellow font-medium">Our Programs</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent-white mb-6 font-display">
            Choose Your
            <span className="block gradient-text">Future Skill Track</span>
          </h2>
          
          <p className="text-xl text-accent-gray max-w-3xl mx-auto leading-relaxed">
            Each program is designed to take you from confusion to confidence, 
            from skills to salary. <span className="text-primary-yellow font-semibold">Choose the track that excites you.</span>
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {schoolPrograms.map((program, index) => (
            <ProgramCard key={program.id} program={program} index={index} />
          ))}
        </div>

        {/* Program Phases Timeline */}
        <ProgramPhases />

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16 bg-gradient-to-r from-primary-yellow/10 via-primary-yellow/5 to-primary-yellow/10 border border-primary-yellow/20 rounded-3xl p-8"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-accent-white mb-4">
            Ready to Start Your Transformation?
          </h3>
          <p className="text-accent-gray mb-6 max-w-2xl mx-auto">
            Don't let confusion hold you back. Take the first step towards a confident, skilled, and financially independent future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,255,0,0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-yellow text-dark-900 font-bold rounded-full hover:shadow-2xl transition-all"
            >
              Book Free Consultation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-primary-yellow text-primary-yellow font-bold rounded-full hover:bg-primary-yellow/10 transition-all"
            >
              Download Brochure
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
