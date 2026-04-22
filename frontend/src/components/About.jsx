import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
];

const About = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="about" className="relative py-32 sm:py-40 md:py-48">
      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-6">Who We Are</p>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-8 leading-[1.15] ${isDark ? 'text-white' : 'text-gray-900'}`}>
              We are a team of <br className="hidden sm:block" />
              <span className="gradient-text">digital artisans</span>
            </h2>
            <p className={`text-base md:text-lg leading-relaxed ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
              Elevate Studio was founded on a simple principle: digital experiences should be both beautiful and effective. We combine strategic thinking with premium design to help ambitious brands stand out in an increasingly noisy digital landscape.
            </p>
            <p className={`text-base md:text-lg leading-relaxed mt-6 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
              From cutting-edge web platforms to compelling visual identities, our work is designed to engage, convert, and scale.
            </p>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className={`flex flex-col sm:flex-row lg:flex-col gap-10 lg:gap-14 ${isDark ? 'text-white' : 'text-gray-900'}`}
          >
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex-1 relative">
                {/* Visual divider line above stats (except first on desktop, except all on mobile if we do side-by-side but we stack them generally or flex-row) */}
                {(i > 0) && (
                  <div className={`hidden sm:block lg:hidden absolute top-1/2 -left-5 w-px h-12 -translate-y-1/2 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
                )}
                <div className={`hidden lg:block w-full h-px mb-8 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />

                <h3 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-2 gradient-text">
                  {stat.value}
                </h3>
                <p className={`text-sm md:text-base font-medium uppercase tracking-widest ${isDark ? 'text-white/40' : 'text-gray-500'}`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
