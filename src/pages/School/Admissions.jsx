import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiPhone, HiEnvelope, HiCalendarDays, HiCheckCircle, HiClock, HiUsers, HiAcademicCap, HiStar, HiArrowRight, HiChatBubbleLeftRight } from 'react-icons/hi2';

function AdmissionStep({ step, index }) {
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
      className="flex items-start gap-6 p-6 bg-theme-secondary backdrop-blur-md border border-primary-yellow/20 rounded-2xl hover:border-primary-yellow/40 transition-all duration-300"
    >
      <div className="flex-shrink-0 w-12 h-12 bg-primary-yellow/20 rounded-full flex items-center justify-center text-primary-yellow font-bold text-lg">
        {step.number}
      </div>
      <div>
        <h4 className="text-xl font-semibold text-theme-primary mb-2">{step.title}</h4>
        <p className="text-theme-secondary leading-relaxed">{step.description}</p>
        <div className="flex items-center gap-2 mt-3 text-primary-yellow text-sm font-medium">
          <HiClock className="w-4 h-4" />
          {step.duration}
        </div>
      </div>
    </motion.div>
  );
}

function ContactMethod({ method, index }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-theme-secondary backdrop-blur-md border border-primary-yellow/20 rounded-2xl p-8 text-center group hover:border-primary-yellow/40 transition-all duration-300 hover:transform hover:scale-105"
    >
      <div className="w-16 h-16 bg-primary-yellow/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform text-primary-yellow">
        <method.icon className="w-8 h-8 text-theme-primary" />
      </div>
      <h3 className="text-xl font-bold text-theme-primary mb-3">{method.title}</h3>
      <p className="text-theme-secondary mb-6">{method.description}</p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full py-3 px-6 bg-primary-yellow text-dark-900 font-bold rounded-xl hover:bg-primary-yellow/90 transition-colors"
      >
        {method.action}
      </motion.button>
    </motion.div>
  );
}

export default function Admissions() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const admissionSteps = [
    {
      number: 1,
      title: 'Free Career Consultation',
      description: 'Book a free 30-minute career consultation call to discuss your goals, interests, and find the right program fit for you.',
      duration: '30 minutes'
    },
    {
      number: 2,
      title: 'Strength & Interest Assessment',
      description: 'Complete our comprehensive assessment to identify your natural strengths, interests, and career potential.',
      duration: '45 minutes'
    },
    {
      number: 3,
      title: 'Program Selection',
      description: 'Based on your assessment results and career goals, choose the skill track that aligns with your future vision.',
      duration: '15 minutes'
    },
    {
      number: 4,
      title: 'Start Your Transformation',
      description: 'Complete enrollment, join our WhatsApp community, get your welcome kit, and begin Phase 1 with your mentor.',
      duration: 'Day 1'
    }
  ];

  const contactMethods = [
    {
      icon: HiPhone,
      title: 'Call Now',
      description: 'Speak directly with our admission counselors. Get instant answers to your questions.',
      action: 'Call +91 XXXX-XXX-XXX'
    },
    {
      icon: HiChatBubbleLeftRight,
      title: 'WhatsApp Chat',
      description: 'Quick and convenient. Chat with us anytime and get immediate responses.',
      action: 'Chat on WhatsApp'
    },
    {
      icon: HiCalendarDays,
      title: 'Book Free Call',
      description: 'Schedule a detailed career consultation at your convenient time.',
      action: 'Schedule Call'
    },
    {
      icon: HiEnvelope,
      title: 'Email Us',
      description: 'Send us your queries and get detailed responses within 24 hours.',
      action: 'Send Email'
    }
  ];

  const programHighlights = [
    { icon: HiUsers, text: 'Limited seats - Only 25 students per batch' },
    { icon: HiAcademicCap, text: 'Personal mentorship included' },
    { icon: HiStar, text: 'Industry-expert instructors' },
    { icon: HiCheckCircle, text: 'Certificate of completion' },
    { icon: HiArrowRight, text: 'Job placement support' },
    { icon: HiClock, text: 'Lifetime access to course materials' }
  ];

  return (
    <section id="admissions" className="py-20 bg-theme-primary transition-colors duration-300">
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
            <span className="text-primary-yellow font-medium">Admissions Open</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-theme-primary mb-6 font-display">
            Ready to Transform
            <span className="block gradient-text">Your Future?</span>
          </h2>
          
          <p className="text-xl text-theme-secondary max-w-3xl mx-auto leading-relaxed mb-8">
            Limited seats available. Personal mentorship. Hybrid learning model.
            <span className="text-primary-yellow font-semibold"> Don't let confusion hold you back any longer.</span>
          </p>

          {/* Urgency Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-yellow/10 border border-primary-yellow/30 rounded-full text-primary-yellow font-semibold"
          >
            <HiClock className="text-primary-yellow" />
            Only 15 seats remaining for December batch!
          </motion.div>
        </motion.div>

        {/* Admission Process */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
              Simple Admission Process
            </h3>
            <p className="text-theme-secondary text-lg max-w-3xl mx-auto">
              From confusion to clarity in just 4 easy steps. We make it simple for you to start your transformation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {admissionSteps.map((step, index) => (
              <AdmissionStep key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-theme-secondary backdrop-blur-md border border-primary-yellow/20 rounded-3xl p-12"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-theme-primary mb-6">
            Your Future Starts Today
          </h3>
          <p className="text-theme-secondary text-lg mb-8 max-w-2xl mx-auto">
            Every day you wait is a day closer to being stuck in the same cycle. 
            Take action now and transform your life.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,255,0,0.6)' }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-gradient-yellow text-dark-900 font-bold text-lg rounded-full hover:shadow-2xl transition-all"
            >
              Book Your Free Call Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 border-2 border-primary-yellow text-primary-yellow font-bold text-lg rounded-full hover:bg-primary-yellow/10 transition-all"
            >
              WhatsApp Us
            </motion.button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-theme-secondary">
            <div className="flex items-center gap-2">
              <HiCheckCircle className="text-primary-yellow" />
              <span>No Hidden Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <HiCheckCircle className="text-primary-yellow" />
              <span>100% Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <HiCheckCircle className="text-primary-yellow" />
              <span>7-Day Money Back Guarantee</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
