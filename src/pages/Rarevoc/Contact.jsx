import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedin, FaTwitter, FaInstagram, FaFacebook } from 'react-icons/fa';

export default function Contact() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="contact" className="relative py-32 bg-dark-800 overflow-hidden">
      {/* Background Pattern */}
  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-display font-black mb-6">
            <span className="text-accent-white">Let's </span>
            <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-xl text-accent-gray max-w-2xl mx-auto">
            Ready to bring your vision to life? Get in touch with us today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="bg-dark-900/50 backdrop-blur-lg border border-primary-yellow/20 rounded-3xl p-8"
          >
            <form className="space-y-6">
              <div>
                <label className="block text-accent-white font-semibold mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-dark-700 border border-primary-yellow/30 rounded-lg text-accent-white focus:border-primary-yellow outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-accent-white font-semibold mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-dark-700 border border-primary-yellow/30 rounded-lg text-accent-white focus:border-primary-yellow outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-accent-white font-semibold mb-2">Message</label>
                <textarea
                  rows="5"
                  className="w-full px-4 py-3 bg-dark-700 border border-primary-yellow/30 rounded-lg text-accent-white focus:border-primary-yellow outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full px-8 py-4 bg-gradient-yellow text-dark-900 font-bold rounded-full glow-effect hover:shadow-xl transition-all"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            {[
              { icon: HiMail, title: 'Email', info: 'hello@rarevoc.com', link: 'mailto:hello@rarevoc.com' },
              { icon: HiPhone, title: 'Phone', info: '+91 9645588095', link: 'tel:+919645588095' },
              { icon: HiLocationMarker, title: 'Location', info: 'Calicut, Kerala', link: '#' }
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, x: 10 }}
                className="flex items-center gap-4 bg-dark-900/50 backdrop-blur-lg border border-primary-yellow/20 rounded-2xl p-6 hover:border-primary-yellow/50 transition-all group"
              >
                <div className="p-4 bg-gradient-yellow rounded-xl group-hover:scale-110 transition-transform">
                  <item.icon className="text-2xl text-dark-900" />
                </div>
                <div>
                  <div className="text-accent-gray text-sm font-semibold">{item.title}</div>
                  <div className="text-accent-white text-lg font-bold">{item.info}</div>
                </div>
              </motion.a>
            ))}

            {/* Social Media */}
            <div className="pt-8">
              <h3 className="text-accent-white font-bold text-xl mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {[
                  { icon: FaLinkedin, link: '#' },
                  { icon: FaTwitter, link: '#' },
                  { icon: FaInstagram, link: '#' },
                  { icon: FaFacebook, link: '#' }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 bg-dark-900 border border-primary-yellow/30 rounded-xl hover:bg-gradient-yellow hover:border-primary-yellow transition-all group"
                  >
                    <social.icon className="text-2xl text-primary-yellow group-hover:text-dark-900" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
