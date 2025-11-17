import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi2';
import { useInView } from '../../hooks/useInView';
import { transformationOutcomes } from '../../data/rarevocPrograms';

export default function Impact() {
  const { ref, inView: isInView } = useInView({ threshold: 0.1 });

  const studentSuccess = [
    {
      name: 'Rahul M.',
      before: 'Confused +2 student with no direction',
      after: 'Clear path to AI engineering, enrolled in top college with scholarship',
      transformation: 'Found his calling in AI and secured funding'
    },
    {
      name: 'Sneha K.',
      before: 'Degree student regretting her course choice',
      after: 'Developed parallel skills in digital marketing, now earning while studying',
      transformation: 'Built confidence and income streams'
    },
    {
      name: 'Arjun P.',
      before: 'Unemployed graduate with no practical skills',
      after: 'Transformed mindset, learned full-stack development, landed job in 3 months',
      transformation: 'Career-ready and financially independent'
    }
  ];

  const keralaTransformation = [
    'Students making data-driven career decisions instead of blind choices',
    'Youth building AI and future-ready skills while in college',
    'Families saving lakhs by choosing the right path the first time',
    'Graduates entering workforce with real skills and confidence',
    'Young professionals creating multiple income streams',
    'Kerala youth competing globally, not just locally'
  ];

  return (
    <section id="impact" className="py-20 bg-theme-primary relative overflow-hidden transition-colors duration-300">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,0,0.2)_0%,transparent_70%)]"></div>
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
            Our <span className="gradient-text">Impact</span> on Kerala Youth
          </h2>
          <p className="text-xl text-theme-tertiary max-w-3xl mx-auto">
            Real transformations. Real results. Real futures built.
          </p>
        </motion.div>

        {/* Transformation Outcomes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-theme-primary text-center mb-10">
            What Our Students <span className="text-primary-yellow">Become</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {transformationOutcomes.map((outcome, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                className="bg-theme-secondary backdrop-blur-sm border border-primary-yellow/20 rounded-xl p-4 flex items-center gap-3 hover:border-primary-yellow/50 transition-all duration-300"
              >
                <HiCheckCircle className="text-primary-yellow w-6 h-6 flex-shrink-0" />
                <span className="text-theme-secondary font-medium">{outcome}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Kerala-Wide Impact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-theme-primary text-center mb-6">
              Transforming <span className="text-primary-yellow">Kerala's Future</span>
            </h3>
            <p className="text-theme-secondary text-center mb-8">
              Beyond individual success, we're creating a movement across Kerala
            </p>
            <div className="space-y-4">
              {keralaTransformation.map((impact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="flex items-start gap-3 bg-theme-secondary backdrop-blur-sm border border-primary-yellow/20 rounded-lg p-4"
                >
                  <HiCheckCircle className="text-primary-yellow w-6 h-6 flex-shrink-0 mt-0.5" />
                  <p className="text-theme-secondary font-medium">{impact}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-theme-primary mb-4">
              Your Success Story Starts Here
            </h3>
            <p className="text-theme-secondary mb-6">
              Join hundreds of Kerala youth who transformed confusion into clarity, fear into confidence.
            </p>
            <button className="px-8 py-4 bg-primary-yellow text-black font-semibold rounded-full hover:bg-primary-yellow/90 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-primary-yellow/50">
              Start Your Transformation Today
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
