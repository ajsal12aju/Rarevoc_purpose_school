import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaRocket, FaGem } from 'react-icons/fa';
import { FiStar, FiTarget } from 'react-icons/fi';

export default function ServiceShowcase() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const showcaseItems = [
    {
      title: "500+",
      subtitle: "Projects Completed",
      Icon: FaRocket,
      color: "from-primary-yellow to-primary-yellow"
    },
    {
      title: "200+",
      subtitle: "Happy Clients",
      Icon: FiStar,
      color: "from-primary-yellow to-primary-yellow"
    },
    {
      title: "15+",
      subtitle: "Years Experience",
      Icon: FaGem,
      color: "from-primary-yellow to-primary-yellow"
    },
    {
      title: "98%",
      subtitle: "Success Rate",
      Icon: FiTarget,
      color: "from-primary-yellow to-primary-yellow"
    }
  ];

  return (
    <section className="relative py-20 bg-dark-900 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary-yellow/5 via-transparent to-primary-yellow/5"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {showcaseItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -90 }}
              animate={inView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{
                y: -20,
                rotateY: 10,
                scale: 1.05,
              }}
              className="relative group perspective-1000"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl`}></div>
              
              {/* Card */}
              <div className="relative bg-dark-800/80 backdrop-blur-lg border border-primary-yellow/20 rounded-3xl p-8 transform-3d group-hover:border-primary-yellow/60 transition-all duration-500">
                {/* Icon */}
                <motion.div
                  className="text-6xl mb-4 text-primary-yellow"
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                >
                  <item.Icon />
                </motion.div>

                {/* Title */}
                <div className={`text-5xl font-black mb-2 bg-gradient-to-br ${item.color} bg-clip-text text-transparent`}>
                  {item.title}
                </div>

                {/* Subtitle */}
                <div className="text-accent-gray font-medium">
                  {item.subtitle}
                </div>

                {/* Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                  style={{ width: '100%' }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
