import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-dark-900 border-t border-primary-yellow/20 py-12">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-display font-bold gradient-text mb-4">RAREVOC</h3>
            <p className="text-accent-gray mb-6 max-w-md">
              A creative digital agency dedicated to transforming brands through innovative design, 
              development, and marketing strategies.
            </p>
            <div className="space-y-2 text-sm">
              <p className="text-accent-white font-semibold">Contact</p>
              <p className="text-accent-gray">Kozhikode, Kerala, India</p>
              <a href="mailto:hello@rarevoc.com" className="text-primary-yellow hover:underline">hello@rarevoc.com</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-accent-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'Portfolio', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-accent-gray hover:text-primary-yellow transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-accent-white font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              {['Branding', 'Design', 'Development', 'Marketing', 'AI Solutions'].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-accent-gray hover:text-primary-yellow transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-yellow/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-accent-gray text-sm flex items-center gap-2">
            © {currentYear} Rarevoc. Made with <FaHeart className="text-primary-yellow" /> in Kozhikode, Kerala
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-accent-gray hover:text-primary-yellow transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-accent-gray hover:text-primary-yellow transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-yellow to-transparent"></div>
    </footer>
  );
}
