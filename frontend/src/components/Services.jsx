import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Monitor, PenTool, Layout, Box, Smartphone, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Web Development',
    desc: 'High-performance, responsive websites built for conversion, speed, and growth.',
  },
  {
    icon: PenTool,
    title: 'Graphic Design',
    desc: 'Custom visual assets and digital designs that captivate and clearly communicate.',
  },
  {
    icon: Layout,
    title: 'UI/UX Design',
    desc: 'User-centered interfaces that delight users and boost engagement and retention.',
  },
  {
    icon: Box,
    title: 'Branding',
    desc: 'Complete brand identity development from strategy and positioning to guidelines.',
  },
  {
    icon: Smartphone,
    title: 'Social Media',
    desc: 'Engaging content strategies that grow audience reach and drive measurable results.',
  },
  {
    icon: Lightbulb,
    title: 'Strategy',
    desc: 'Data-driven marketing and digital roadmaps tailored to your business goals.',
  },
];

const Services = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="services" className="relative py-32 sm:py-40 md:py-48">
      <div className="container-main relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center"
        >
          <p className="section-label mb-4">What We Do</p>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Expertise that drives <span className="gradient-text">results</span>
          </h2>
        </motion.div>

        {/* Grid (No cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative"
              >
                <div className="flex gap-5">
                  <div className={`mt-1 shrink-0 transition-colors duration-300 ${isDark ? 'text-blue-500 group-hover:text-purple-400' : 'text-blue-600 group-hover:text-purple-500'}`}>
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className={`text-xl font-semibold mb-3 transition-colors duration-300 ${isDark ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'}`}>
                      {s.title}
                    </h3>
                    <p className={`text-base leading-relaxed ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
