import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiLightningBolt, HiSparkles, HiStar, HiTrendingUp } from 'react-icons/hi';
import { FiZap, FiTarget, FiCheckCircle, FiFeather } from 'react-icons/fi';
import { useRef } from 'react';

const clients = [
  { 
    name: 'Lykin', 
    industry: 'Technology',
    logo: 'L',
    director: 'Favas',
    location: 'Dubai',
    description: 'Digital transformation leader',
    gradient: 'from-primary-yellow/80 to-primary-yellow/40'
  },
  { 
    name: 'Eduwice', 
    industry: 'Education',
    logo: 'E',
    director: 'Hidayath',
    location: 'Kerala',
    description: 'Innovative learning solutions',
    gradient: 'from-primary-yellow/70 to-primary-yellow/30'
  },
  { 
    name: 'Nibrook', 
    industry: 'Finance',
    logo: 'N',
    director: 'Hidayath',
    location: 'Kerala',
    description: 'Next-gen financial services',
    gradient: 'from-primary-yellow/90 to-primary-yellow/50'
  },
  { 
    name: 'Bizowice', 
    industry: 'Business Solutions',
    logo: 'B',
    director: 'Ajsal',
    location: 'Kerala',
    description: 'Smart business automation',
    gradient: 'from-primary-yellow/85 to-primary-yellow/45'
  }
];

const values = [
  {
    title: 'Innovation First',
    description: 'We push boundaries and embrace cutting-edge technologies to deliver exceptional results.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop',
    Icon: FiZap,
    color: 'from-primary-yellow to-primary-yellow'
  },
  {
    title: 'Client-Centric',
    description: 'Your success is our mission. We work closely with you to understand and exceed your goals.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop',
    Icon: FiTarget,
    color: 'from-primary-yellow to-primary-yellow'
  },
  {
    title: 'Quality Driven',
    description: 'Excellence is not an option, it\'s our standard. Every project gets our full dedication.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop',
    Icon: FiCheckCircle,
    color: 'from-primary-yellow to-primary-yellow'
  },
  {
    title: 'Creative Excellence',
    description: 'We blend creativity with strategy to create memorable experiences that resonate.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop',
    Icon: FiFeather,
    color: 'from-primary-yellow to-primary-yellow'
  }
];

function ClientShowcase({ clients, inView }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ 
    target: containerRef, 
    offset: ['start end', 'end start'] 
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const floatingY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <motion.div
      ref={containerRef}
      className="relative py-20 mb-32 overflow-hidden"
      style={{ y: backgroundY }}
    >
      {/* Section Header */}
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-4xl md:text-5xl font-display font-bold mb-4">
          <span className="text-accent-white">Trusted by </span>
          <span className="gradient-text">Industry Leaders</span>
        </h3>
        <p className="text-lg text-accent-gray max-w-2xl mx-auto">
          We've partnered with innovative companies to create exceptional digital experiences
        </p>
      </motion.div>

      {/* Floating Background Elements */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: floatingY }}
      >
        <div className="absolute top-20 left-1/4 w-32 h-32 bg-primary-yellow/5 rounded-full blur-2xl" />
        <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-primary-yellow/3 rounded-full blur-3xl" />
      </motion.div>

      {/* Client Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
        {clients.map((client, index) => (
          <ClientCard key={client.name} client={client} index={index} inView={inView} />
        ))}
      </div>

      {/* Bottom Decorative Line */}
      <motion.div
        className="mt-16 h-px bg-gradient-to-r from-transparent via-primary-yellow/30 to-transparent"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.8 }}
      />
    </motion.div>
  );
}

function ClientCard({ client, index, inView }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({ 
    target: cardRef, 
    offset: ['start end', 'end start'] 
  });
  
  const cardY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateY: -15 }}
      animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.2,
        type: 'spring',
        stiffness: 100
      }}
      whileHover={{ 
        y: -10, 
        scale: 1.05,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="group perspective-1000"
      style={{ y: cardY }}
    >
      <div className="relative bg-dark-800/60 backdrop-blur-lg border border-primary-yellow/20 rounded-3xl p-8 h-64 overflow-hidden group-hover:border-primary-yellow/40 transition-all duration-500">
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${client.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,0,0.3),transparent_70%)] group-hover:animate-pulse" />
        </div>

        {/* Logo */}
        <motion.div
          className="relative z-10 w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-yellow/90 to-primary-yellow/70 flex items-center justify-center text-dark-900 font-black text-3xl shadow-2xl"
          style={{ rotate: logoRotate }}
          whileHover={{ scale: 1.1 }}
        >
          {client.logo}
        </motion.div>

        {/* Content */}
        <div className="relative z-10 text-center">
          <h4 className="text-2xl font-bold text-accent-white mb-2 group-hover:text-primary-yellow transition-colors">
            {client.name}
          </h4>
          <p className="text-sm text-primary-yellow/80 font-semibold mb-2">
            {client.industry}
          </p>
          <p className="text-xs text-accent-gray/80 mb-2">
            Director: {client.director}
          </p>
          <p className="text-xs text-accent-gray/60 mb-3">
            📍 {client.location}
          </p>
          <p className="text-accent-gray text-sm leading-relaxed">
            {client.description}
          </p>
        </div>

        {/* Hover Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full"
          transition={{ duration: 0.8 }}
        />

        {/* Corner Accent */}
        <div className="absolute top-4 right-4 w-2 h-2 bg-primary-yellow rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </motion.div>
  );
}

function ValueCard({ value, index, inView }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.5 + index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="relative h-72 md:h-80 rounded-2xl overflow-hidden border border-primary-yellow/20 bg-dark-800/50 group"
    >
      {/* Background Image with parallax */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY, backgroundImage: `url(${value.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent" />
  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-primary-yellow/20 to-primary-yellow/20" />

      {/* Icon */}
      <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${value.color} text-white shadow-lg`}> 
        <value.Icon className="text-2xl" />
      </div>

      {/* Content */}
      <div className="absolute bottom-4 left-4 right-4">
        <h4 className="text-2xl font-bold text-accent-white mb-2 group-hover:text-primary-yellow transition-colors">{value.title}</h4>
        <p className="text-accent-gray leading-relaxed">{value.description}</p>
      </div>

      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full"
        transition={{ duration: 1 }}
      />
    </motion.div>
  );
}

export default function About() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="about" className="relative py-32 bg-dark-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary-yellow/5 rounded-full blur-3xl animate-float"></div>
  <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-yellow/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-block px-6 py-2 bg-primary-yellow/10 border border-primary-yellow/30 rounded-full text-primary-yellow font-semibold mb-6"
          >
            About Rarevoc
          </motion.span>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-black mb-6">
            <span className="text-accent-white">Crafting Digital </span>
            <span className="gradient-text">Experiences</span>
          </h2>
          
          <p className="text-xl text-accent-gray max-w-4xl mx-auto leading-relaxed">
            We are a team of passionate creators, strategists, and innovators dedicated to 
            transforming businesses through the power of design and technology. With over 15 years 
            of experience, we've helped hundreds of brands achieve remarkable growth.
          </p>
        </motion.div>

        {/* Client Showcase */}
        <ClientShowcase clients={clients} inView={inView} />

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
            <span className="text-accent-white">Our </span>
            <span className="gradient-text">Values</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <ValueCard key={index} value={value} index={index} inView={inView} />
            ))}
          </div>
        </motion.div>

        {/* Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-br from-dark-800 to-dark-700 border border-primary-yellow/30 rounded-3xl p-12"
        >
          <h3 className="text-3xl md:text-4xl font-display font-bold text-accent-white mb-4">
            Join Our Creative Journey
          </h3>
          <p className="text-lg text-accent-gray mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for innovation and excellence.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-yellow text-dark-900 font-bold text-lg rounded-full glow-effect"
          >
            View Careers
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
