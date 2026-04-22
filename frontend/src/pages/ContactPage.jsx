import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Loader2, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const ContactPage = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project_type: '',
    budget: '',
    timeline: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('http://127.0.0.1:8000/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        // Handle validation errors from Django (usually an object with field arrays)
        const firstErrorKey = Object.keys(data)[0];
        const errorText = Array.isArray(data[firstErrorKey]) 
          ? data[firstErrorKey][0] 
          : data.message || 'An error occurred';
        throw new Error(errorText);
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <main className="relative z-10 w-full flex flex-col items-center justify-center min-h-screen px-4 py-32 overflow-x-hidden">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[640px]"
      >
        <Link to="/" className={`inline-flex items-center gap-2 mb-8 text-sm font-medium transition-colors ${isDark ? 'text-white/50 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}>
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-10 rounded-2xl text-center border ${isDark ? 'bg-[#0B0F1A]/80 border-white/10' : 'bg-white border-gray-200'}`}
          >
            <div className="w-16 h-16 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Request Received
            </h2>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
              Thank you for reaching out, {formData.name}. Our team has received your project details and will be in touch within 24 hours.
            </p>
            <Link to="/" className="btn-primary">
              Return Home
            </Link>
          </motion.div>
        ) : (
          <div className={`p-8 sm:p-10 rounded-2xl border glass ${isDark ? 'border-white/5' : 'border-black/5'}`}>
            <div className="mb-10 text-center">
              <h1 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Tell Us About Your <span className="gradient-text">Project</span>
              </h1>
              <p className={`text-base max-w-[480px] mx-auto ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
                Fill out the form below and our team will get back to you within 24 hours.
              </p>
            </div>

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-3 text-red-500">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{errorMsg}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>Full Name *</label>
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" className="input-field" placeholder="John Doe" />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>Email Address *</label>
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" className="input-field" placeholder="john@company.com" />
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>Phone Number</label>
                <input name="phone" value={formData.phone} onChange={handleChange} type="tel" className="input-field" placeholder="+1 (555) 000-0000" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>Project Type *</label>
                  <select required name="project_type" value={formData.project_type} onChange={handleChange} className={`input-field appearance-none ${isDark && !formData.project_type ? 'text-white/30' : ''}`}>
                    <option value="" disabled>Select a service</option>
                    <option value="Web Development" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>Web Development</option>
                    <option value="Branding" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>Branding</option>
                    <option value="Video Editing" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>Video Editing</option>
                    <option value="UI/UX Design" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>UI/UX Design</option>
                    <option value="Other" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>Other</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>Budget Range</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} className={`input-field appearance-none ${isDark && !formData.budget ? 'text-white/30' : ''}`}>
                    <option value="" disabled>Select budget</option>
                    <option value="Under $5k" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>Under $5k</option>
                    <option value="$5k - $10k" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>$5k - $10k</option>
                    <option value="$10k - $25k" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>$10k - $25k</option>
                    <option value="$25k+" className={isDark ? "bg-[#0B0F1A] text-white" : ""}>$25k+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-white/80' : 'text-gray-700'}`}>Project Details *</label>
                <textarea 
                  required 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  rows={4} 
                  className="input-field resize-none" 
                  placeholder="Tell us about your goals, timeline, and any other relevant details..." 
                />
              </div>

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="btn-primary w-full mt-4"
              >
                {status === 'loading' ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                ) : (
                  'Send Request'
                )}
              </button>
            </form>
          </div>
        )}
      </motion.div>
    </main>
  );
};

export default ContactPage;
