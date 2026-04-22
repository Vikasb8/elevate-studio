import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Slight overlay for text readability over particles */}
      <div className={`absolute inset-0 z-[1] pointer-events-none ${
        isDark
          ? 'bg-gradient-to-b from-[#0B0F1A]/40 via-transparent to-[#0B0F1A]/60'
          : 'bg-gradient-to-b from-[#F8FAFC]/30 via-transparent to-[#F8FAFC]/50'
      }`} />

      {/* Content */}
      <div className="relative z-10 text-center px-5 sm:px-8 w-full max-w-[900px] mx-auto flex flex-col items-center justify-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-label mb-8 text-center mx-auto"
        >
          Design • Develop • Deliver
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`text-[34px] sm:text-[44px] md:text-[56px] lg:text-[64px] xl:text-[72px] font-extrabold leading-[1.08] tracking-[-0.03em] text-center w-full mx-auto ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          We Build High‑Converting <br className="hidden md:block" />
          <span className="gradient-text">Digital Experiences</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`mt-6 md:mt-8 text-[15px] sm:text-[16px] md:text-[18px] max-w-[560px] mx-auto leading-[1.8] text-center w-full ${
            isDark ? 'text-white/55' : 'text-gray-500'
          }`}
        >
          We craft premium digital products and brand identities that help ambitious companies stand out and scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center text-center mt-10 md:mt-12 w-full mx-auto"
        >
          <Link to="/contact" className="btn-primary">
            Start a Project
          </Link>
          <a href="#portfolio" className="btn-secondary">
            View Our Work
          </a>
        </motion.div>

        {/* Trust badge */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className={`mt-12 text-[12px] tracking-wide text-center mx-auto ${isDark ? 'text-white/30' : 'text-gray-400'}`}
        >
          Trusted by 30+ brands worldwide
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
