import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ServiceCard from './ServiceCard';
import { services } from '../../data/servicesData';

export default function Services() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="services" className="relative py-32 bg-dark-900 overflow-hidden">
      {/* Background Elements */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,0,0.05),transparent_50%)]"></div>
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,0,0.05),transparent_50%)]"></div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-6 py-2 bg-primary-yellow/10 border border-primary-yellow/30 rounded-full text-primary-yellow font-semibold mb-6"
          >
            What We Do
          </motion.span>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-black mb-6">
            <span className="text-accent-white">Our </span>
            <span className="gradient-text">Services</span>
          </h2>
          
          <p className="text-xl text-accent-gray max-w-3xl mx-auto">
            Comprehensive creative solutions designed to elevate your brand and drive exceptional results
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-32">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 text-center"
        >
          <div className="inline-block p-1 bg-gradient-yellow rounded-3xl">
            <div className="bg-dark-800 rounded-3xl px-12 py-16">
              <h3 className="text-3xl md:text-4xl font-display font-bold text-accent-white mb-6">
                Ready to Transform Your Brand?
              </h3>
              <p className="text-lg text-accent-gray mb-8 max-w-2xl mx-auto">
                Let's create something extraordinary together. Get in touch to discuss your project.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-yellow text-dark-900 font-bold text-lg rounded-full glow-effect hover:shadow-2xl transition-all"
              >
                Start Your Project
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
