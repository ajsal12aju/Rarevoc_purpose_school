import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiStar, HiUserGroup, HiArrowTrendingUp, HiAcademicCap } from 'react-icons/hi2';

const successStories = [
  {
    name: 'Amal Krishna',
    age: 22,
    location: 'Kochi, Kerala',
    previousStatus: 'Confused after B.Com graduation',
    program: 'Digital Marketing Mastery',
    outcome: 'Now earning ₹45,000/month as freelance marketer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    quote: 'I was completely lost after my degree. Rarevoc gave me clarity and real skills that employers actually want.'
  },
  {
    name: 'Priya Nair',
    age: 20,
    location: 'Thrissur, Kerala',
    previousStatus: 'Dropped out of engineering',
    program: 'UI/UX Design Essentials',
    outcome: 'Joined a startup as UI Designer - ₹35,000/month',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b577?w=150&h=150&fit=crop&crop=face',
    quote: 'Engineering was not for me. This program helped me discover my passion for design and land my dream job.'
  },
  {
    name: 'Arjun Menon',
    age: 24,
    location: 'Calicut, Kerala',
    previousStatus: 'Stuck in ₹12,000 sales job',
    program: 'Development + AI Skills',
    outcome: 'Software Developer at ₹60,000/month',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    quote: 'From a dead-end sales job to coding with AI. Rarevoc literally changed my life trajectory.'
  }
];

function SuccessCard({ story, index }) {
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
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-yellow to-yellow-600 flex items-center justify-center text-white font-bold text-xl">
          {story.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-xl font-bold text-accent-white">{story.name}</h3>
          <p className="text-primary-yellow font-medium">{story.age} years • {story.location}</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
          <p className="text-red-300 font-medium">Before:</p>
          <p className="text-accent-white">{story.previousStatus}</p>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
          <p className="text-blue-300 font-medium">Program:</p>
          <p className="text-accent-white">{story.program}</p>
        </div>

        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
          <p className="text-green-300 font-medium">After:</p>
          <p className="text-accent-white">{story.outcome}</p>
        </div>
      </div>

      <blockquote className="italic text-accent-gray border-l-4 border-primary-yellow/50 pl-4">
        "{story.quote}"
      </blockquote>
    </motion.div>
  );
}

export default function SuccessStories() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="success-stories" className="py-20 bg-dark-900">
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
            <span className="text-primary-yellow font-medium">Success Stories</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent-white mb-6 font-display">
            Real Students,
            <span className="block gradient-text">Real Transformations</span>
          </h2>
          
          <p className="text-xl text-accent-gray max-w-3xl mx-auto leading-relaxed">
            These Kerala youth went from confusion to confidence, from low-paying jobs to high-income careers.
            <span className="text-primary-yellow font-semibold"> Your story could be next.</span>
          </p>
        </motion.div>

        {/* Success Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {successStories.map((story, index) => (
            <SuccessCard key={index} story={story} index={index} />
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-primary-yellow/10 via-primary-yellow/5 to-primary-yellow/10 border border-primary-yellow/20 rounded-3xl p-8"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-accent-white mb-8 text-center">
            Success by the Numbers
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">95%</div>
              <div className="text-accent-gray">Job Placement Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">3x</div>
              <div className="text-accent-gray">Average Salary Increase</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">₹45K</div>
              <div className="text-accent-gray">Average Starting Salary</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">200+</div>
              <div className="text-accent-gray">Success Stories</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
