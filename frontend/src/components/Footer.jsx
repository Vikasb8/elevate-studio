import { useTheme } from '../context/ThemeContext';
import { Globe, Mail, MessageCircle, Code2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const socials = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: MessageCircle, href: '#', label: 'Discord' },
  { icon: Mail, href: 'mailto:hello@elevatestudio.com', label: 'Email' },
  { icon: Code2, href: '#', label: 'GitHub' },
  { icon: ExternalLink, href: '#', label: 'Behance' },
];

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <footer className={`pt-20 pb-10 border-t ${isDark ? 'border-white/5 bg-[#0B0F1A]' : 'border-black/5 bg-[#F8FAFC]'}`}>
      <div className="container-main">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="gradient-text text-xl font-bold block mb-4">Elevate Studio</Link>
            <p className={`text-sm leading-relaxed max-w-[280px] mb-8 ${isDark ? 'text-white/60' : 'text-gray-500'}`}>
              Premium creative services for modern brands and forward-thinking businesses.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    title={s.label}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isDark
                        ? 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                        : 'bg-black/5 text-gray-600 hover:bg-black/10 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Services
            </h4>
            <div className="space-y-4 flex flex-col">
              {['Web Development', 'Graphic Design', 'UI/UX Design', 'Branding', 'Strategy'].map((s) => (
                <a
                  key={s}
                  href="/#services"
                  className={`text-base transition-colors duration-200 w-fit ${isDark ? 'text-white/60 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Company
            </h4>
            <div className="space-y-4 flex flex-col">
              {['About', 'Portfolio'].map((s) => (
                <a
                  key={s}
                  href={`/#${s.toLowerCase()}`}
                  className={`text-base transition-colors duration-200 w-fit ${isDark ? 'text-white/60 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  {s}
                </a>
              ))}
              <Link to="/contact" className={`text-base transition-colors duration-200 w-fit ${isDark ? 'text-white/60 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}>
                Contact
              </Link>
            </div>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Get in Touch
            </h4>
            <div className="space-y-4 flex flex-col">
              <a
                href="mailto:hello@elevatestudio.com"
                className={`text-base transition-colors duration-200 w-fit ${isDark ? 'text-white/60 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
              >
                hello@elevatestudio.com
              </a>
              <span className={`block text-base leading-relaxed ${isDark ? 'text-white/60' : 'text-gray-500'}`}>
                Remote-first agency<br />Available worldwide
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`flex flex-col md:flex-row justify-between items-center pt-8 border-t gap-4 ${isDark ? 'border-white/5' : 'border-black/5'}`}>
          <span className={`text-sm ${isDark ? 'text-white/40' : 'text-gray-500'}`}>
            © {new Date().getFullYear()} Elevate Studio. All rights reserved.
          </span>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map((s) => (
              <a
                key={s}
                href="#"
                className={`text-sm transition-colors duration-200 ${isDark ? 'text-white/40 hover:text-white/80' : 'text-gray-500 hover:text-gray-800'}`}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
