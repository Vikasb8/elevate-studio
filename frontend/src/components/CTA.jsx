import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="contact" className="w-full mt-10 md:mt-16 py-32 md:py-48 flex justify-center items-center">
      <div className="w-full max-w-[800px] mx-auto px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="w-full flex flex-col items-center text-center"
        >
          <p className="section-label mb-6 mx-auto text-center">Start Building</p>

          <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-[1.15] text-center w-full ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Let's Build Something <br className="hidden sm:block" />
            <span className="gradient-text mx-auto">That Stands Out</span>
          </h2>

          <p className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
            Ready to transform your brand? We partner with ambitious companies to create digital experiences that convert visitors into customers.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link to="/contact" className="btn-primary">
              Start a Project <ArrowRight className="w-5 h-5 ml-1" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              <Phone className="w-5 h-5 mr-1" /> Schedule a Call
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
