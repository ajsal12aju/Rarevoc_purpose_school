import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiBolt, HiSparkles, HiStar, HiArrowTrendingUp, HiAcademicCap, HiUsers, HiLightBulb, HiCheckCircle, HiGlobeAlt } from 'react-icons/hi2';
import { FiZap, FiTarget, FiCheckCircle, FiFeather, FiHeart, FiBookOpen, FiTrendingUp, FiMapPin } from 'react-icons/fi';
import { useRef } from 'react';

const visionMission = [
  {
    title: 'Our Vision',
    content: 'To create a generation of future-ready, confident, skilled, and purposeful youth who can build independent careers and meaningful lives.',
    icon: HiGlobeAlt,
    gradient: 'from-blue-500 to-purple-600'
  },
  {
    title: 'Our Mission', 
    content: 'To empower every Kerala youth with clarity, discipline, mindset, AI readiness, and high-income skills — creating unemployable-proof individuals.',
    icon: HiAcademicCap,
    gradient: 'from-green-500 to-blue-600'
  }
];

const coreValues = [
  {
    title: 'Clarity Over Confusion',
    description: 'We believe every youth deserves clear direction, not endless options that lead to paralysis.',
    icon: FiTarget,
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Future-Ready Skills',
    description: 'We teach skills that matter in 2025 and beyond, not outdated methods from the past.',
    icon: FiZap,
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Personal Growth',
    description: 'Beyond skills, we build character, confidence, and the mindset needed for success.',
    icon: FiHeart,
    gradient: 'from-red-500 to-orange-500'
  },
  {
    title: 'Real-World Learning',
    description: 'Every lesson connects to real projects, real clients, and real earning opportunities.',
    icon: FiBookOpen,
    gradient: 'from-green-500 to-teal-500'
  }
];

const problemPoints = [
  {
    problem: 'No clarity about careers',
    solution: 'Comprehensive career mapping & strength assessment',
    icon: FiTarget
  },
  {
    problem: 'No exposure to future opportunities',
    solution: 'Industry insights & future job awareness sessions',
    icon: FiTrendingUp
  },
  {
    problem: 'No understanding of high-income skills',
    solution: 'Hands-on training in 6 different skill tracks',
    icon: HiBolt
  },
  {
    problem: 'No personal mentorship',
    solution: '1:1 mentorship with industry professionals',
    icon: HiUsers
  },
  {
    problem: 'No practical mindset',
    solution: 'Real-world projects and confidence building',
    icon: HiLightBulb
  },
  {
    problem: 'Wrong course decisions → regret → restart',
    solution: 'Scientific approach to program selection',
    icon: HiCheckCircle
  }
];

const stats = [
  { number: '1000+', label: 'Kerala Youth Guided', color: 'text-blue-400' },
  { number: '6', label: 'Skill Tracks Available', color: 'text-green-400' },
  { number: '95%', label: 'Student Satisfaction', color: 'text-yellow-400' },
  { number: '200+', label: 'Success Stories', color: 'text-purple-400' }
];

function StatCard({ stat, index }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="text-center p-6 bg-dark-800/30 backdrop-blur-md border border-primary-yellow/20 rounded-2xl"
    >
      <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
        {stat.number}
      </div>
      <div className="text-accent-gray font-medium">{stat.label}</div>
    </motion.div>
  );
}

function ValueCard({ value, index }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-dark-800/50 backdrop-blur-md border border-primary-yellow/20 rounded-3xl p-8 group hover:border-primary-yellow/40 transition-all duration-500"
    >
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
        <value.icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-2xl font-bold text-accent-white mb-4 group-hover:text-primary-yellow transition-colors">
        {value.title}
      </h3>
      <p className="text-accent-gray leading-relaxed">{value.description}</p>
    </motion.div>
  );
}

function ProblemSolutionCard({ item, index }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-dark-800/30 backdrop-blur-md border border-primary-yellow/20 rounded-2xl p-6 hover:border-primary-yellow/40 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
          <item.icon className="w-6 h-6 text-red-400" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-red-300 mb-2">❌ {item.problem}</h4>
          <h4 className="text-lg font-semibold text-green-300 mb-2">✅ Our Solution:</h4>
          <p className="text-accent-gray">{item.solution}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" className="py-20 bg-dark-900" ref={containerRef}>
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
            <HiStar className="text-primary-yellow" />
            <span className="text-primary-yellow font-medium">About Rarevoc</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent-white mb-6 font-display">
            Built to Solve the
            <span className="block gradient-text">Real Problem</span>
          </h2>
          
          <p className="text-xl text-accent-gray max-w-4xl mx-auto leading-relaxed">
            <span className="text-red-400 font-semibold">Kerala youth are not weak. The system failed them.</span> We're here to fix that with 
            <span className="text-primary-yellow font-semibold"> clarity, AI-ready skills, and real mentorship</span> that actually works.
          </p>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {visionMission.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-dark-800/50 backdrop-blur-md border border-primary-yellow/20 rounded-3xl p-8 group hover:border-primary-yellow/40 transition-all duration-500"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-accent-white mb-4 group-hover:text-primary-yellow transition-colors">
                {item.title}
              </h3>
              <p className="text-accent-gray leading-relaxed text-lg">{item.content}</p>
            </motion.div>
          ))}
        </div>

        {/* The Real Problem Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-accent-white mb-4">
            The Real Problem: <span className="text-red-400">Why Kerala Youth Are Struggling</span>
          </h3>
          <p className="text-accent-gray text-lg max-w-3xl mx-auto mb-2">
            Youth are confused not because they are weak, but because they lack:
          </p>
          <p className="text-primary-yellow font-semibold text-lg">
            ❌ "Learn this course → Get a job" is a lie.
          </p>
        </motion.div>

        {/* Problem-Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {problemPoints.map((item, index) => (
            <ProblemSolutionCard key={index} item={item} index={index} />
          ))}
        </div>

        {/* Breaking The Cycle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mb-16 bg-gradient-to-r from-red-500/10 via-red-500/5 to-red-500/10 border border-red-500/20 rounded-3xl p-8"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-accent-white mb-6">
            Most Kerala Youth Follow This Pattern:
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-lg font-semibold mb-6">
            <span className="text-accent-white">Study</span>
            <span className="text-red-400">→</span>
            <span className="text-accent-white">Confusion</span>
            <span className="text-red-400">→</span>
            <span className="text-accent-white">Random course</span>
            <span className="text-red-400">→</span>
            <span className="text-accent-white">Low salary</span>
            <span className="text-red-400">→</span>
            <span className="text-accent-white">Stress</span>
            <span className="text-red-400">→</span>
            <span className="text-accent-white">Restart</span>
          </div>
          <p className="text-primary-yellow text-2xl font-bold">
            🔥 We break this cycle permanently.
          </p>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-accent-white mb-4">
            Our Core Values
          </h3>
          <p className="text-accent-gray text-lg max-w-3xl mx-auto">
            The principles that guide every program, every lesson, and every interaction at Rarevoc.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {coreValues.map((value, index) => (
            <ValueCard key={index} value={value} index={index} />
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-accent-white mb-12">
            Our Impact in Numbers
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-dark-800/50 backdrop-blur-md border border-primary-yellow/20 rounded-3xl p-12"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-accent-white mb-6">
            Ready to Break the Cycle?
          </h3>
          <p className="text-accent-gray text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of Kerala youth who chose clarity over confusion, 
            skills over certificates, and purpose over pressure.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,255,0,0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-gradient-yellow text-dark-900 font-bold text-lg rounded-full hover:shadow-2xl transition-all"
          >
            Start Your Transformation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}