import { motion } from 'framer-motion';
import { HiPhone, HiEnvelope, HiMapPin, HiChatBubbleLeftRight } from 'react-icons/hi2';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useInView } from '../../hooks/useInView';
import { contactInfo } from '../../data/rarevocPrograms';

export default function Contact() {
  const { ref, inView: isInView } = useInView({ threshold: 0.1 });

  const contactMethods = [
    {
      icon: HiPhone,
      title: 'Call Us',
      value: contactInfo.phone,
      link: `tel:${contactInfo.phone}`
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      value: contactInfo.phone,
      link: `https://wa.me/${contactInfo.phone.replace(/[^0-9]/g, '')}`
    },
    {
      icon: HiEnvelope,
      title: 'Email Us',
      value: contactInfo.email,
      link: `mailto:${contactInfo.email}`
    },
    {
      icon: HiMapPin,
      title: 'Visit Us',
      value: contactInfo.location,
      link: '#'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-theme-primary relative overflow-hidden transition-colors duration-300">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,0,0.2)_0%,transparent_70%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-6xl mx-auto">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={index}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : undefined}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="bg-theme-secondary backdrop-blur-sm border border-primary-yellow/20 rounded-2xl p-6 hover:border-primary-yellow/50 transition-all duration-300 text-center group cursor-pointer"
              >
                <div className="inline-flex w-16 h-16 bg-primary-yellow/20 rounded-full items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-primary-yellow" />
                </div>
                <h3 className="text-theme-primary font-bold mb-2">{method.title}</h3>
                <p className="text-theme-tertiary text-sm break-words">{method.value}</p>
              </motion.a>
            );
          })}
        </div>

      

        {/* Social Media */}
        {/* Instagram & Don't Wait Cards - Equal Size Row */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Instagram Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-2xl p-8 text-center h-full flex flex-col justify-between">
              <div>
                <FaInstagram className="w-12 h-12 text-primary-yellow mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-theme-primary mb-4">
                  Follow Us on Instagram
                </h3>
                <p className="text-theme-secondary mb-6">
                  Stay updated with daily tips, success stories, and transformation insights
                </p>
              </div>
              <a
                href={`https://instagram.com/${contactInfo.socialMedia.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-yellow text-black font-semibold rounded-full hover:bg-primary-yellow/90 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-primary-yellow/50"
              >
                <FaInstagram className="w-6 h-6" />
                {contactInfo.socialMedia.instagram}
              </a>
            </div>
          </motion.div>

          {/* Don't Wait Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="bg-primary-yellow/10 backdrop-blur-sm border border-primary-yellow/30 rounded-2xl p-8 text-center h-full flex flex-col justify-between">
              <div>
                <HiChatBubbleLeftRight className="w-12 h-12 text-primary-yellow mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-theme-primary mb-4">
                  Don't Wait. Your Future Starts Now.
                </h3>
                <p className="text-theme-secondary mb-6">
                  Every day you delay is a day lost. Book your free discovery call and get crystal-clear direction.
                </p>
              </div>
              <button className="px-8 py-4 bg-primary-yellow text-black font-semibold rounded-full hover:bg-primary-yellow/90 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-primary-yellow/50">
                Book Free Discovery Call Now
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
