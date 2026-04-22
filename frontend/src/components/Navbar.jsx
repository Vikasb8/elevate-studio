import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Portfolio', href: '/#portfolio' },
  { name: 'Contact', href: '/contact', isRoute: true },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Update hash when coming from another page
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  const isDark = theme === 'dark';

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-[1000px] rounded-2xl transition-all duration-300 ${
          scrolled
            ? isDark
              ? 'bg-[#0B0F1A]/70 backdrop-blur-xl border border-white/10 shadow-lg'
              : 'bg-white/80 backdrop-blur-xl border border-black/10 shadow-lg'
            : isDark
              ? 'bg-[#0B0F1A]/40 backdrop-blur-md border border-white/5'
              : 'bg-white/50 backdrop-blur-md border border-black/5'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 ml-1">
            <span className="gradient-text text-xl font-bold tracking-tight pb-1 pt-1 pl-1">
              Elevate
            </span>
            <span className={`text-xl font-bold pb-1 pt-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Studio
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-[14px] font-medium transition-colors duration-200 ${
                    location.pathname === link.href ? 'text-blue-500' : (isDark ? 'text-white/70 hover:text-white' : 'text-gray-600 hover:text-gray-900')
                  }`}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-[14px] font-medium transition-colors duration-200 ${
                    isDark ? 'text-white/70 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                </a>
              )
            ))}
          </nav>

          {/* Right side: theme toggle + mobile menu */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-yellow-400'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile hamburger */}
            <button
              className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center ${
                isDark ? 'bg-white/10 text-white' : 'bg-gray-200 text-gray-700'
              }`}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-[60]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className={`fixed top-0 right-0 bottom-0 w-[280px] z-[70] flex flex-col ${
                isDark ? 'bg-gray-950 border-l border-white/10' : 'bg-white border-l border-gray-200'
              }`}
            >
              <div className={`flex items-center justify-between p-6 border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                <span className="gradient-text font-bold text-lg">Menu</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
                </button>
              </div>
              <nav className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-lg font-medium py-2 transition-colors ${
                      isDark ? 'text-white/80 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
