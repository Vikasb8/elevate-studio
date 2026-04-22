import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Luxury Brand Campaign',
    category: 'Branding',
    image: '/portfolio/1.png',
  },
  {
    title: 'Tech Startup Identity',
    category: 'Branding',
    image: '/portfolio/2.png',
  },
  {
    title: 'E-commerce Platform',
    category: 'Web Development',
    image: '/portfolio/3.png',
  },
  {
    title: 'Social Media Campaign',
    category: 'Graphic Design',
    image: '/portfolio/4.png',
  },
  {
    title: 'Product Launch Video',
    category: 'Video Editing',
    image: '/portfolio/5.png',
  },
  {
    title: 'Brand Refresh',
    category: 'Branding',
    image: '/portfolio/6.png',
  },
];

const Portfolio = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="portfolio" className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
      <div className="container-main relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="section-label mb-4">Our Portfolio</p>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Recent Work
          </h2>
          <p className={`text-base max-w-[480px] mx-auto leading-relaxed ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
            Real projects. Real results. See the work that drives growth for our clients.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-gray-100">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div>
                <span className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                  {p.category}
                </span>
                <h3 className={`text-xl font-bold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {p.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
