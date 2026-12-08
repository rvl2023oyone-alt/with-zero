import React, { useState } from 'react';
import { Mail, Check, Copy, ArrowUpRight, Instagram, Linkedin, Send } from 'lucide-react';

interface FooterProps {
  onOpenExploreModal: () => void;
  onOpenEstimator: () => void;
  onOpenPrivacyPolicy?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenExploreModal, onOpenEstimator, onOpenPrivacyPolicy }) => {
  const [copied, setCopied] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const email = 'withzeroa@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#1b1b1b] text-white pt-20 pb-10 relative overflow-hidden" id="contact">
      {/* Background Watermark */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-[0.03] select-none pointer-events-none w-full text-center">
        <span className="font-black font-manrope text-[12vw] tracking-tighter leading-none text-white whitespace-nowrap">
          WITH ZERO
        </span>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 relative z-10">
        {/* Top Contact CTA Box */}
        <div className="bg-[#262626] border border-white/10 p-8 sm:p-12 rounded-3xl mb-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 shadow-2xl">
          <div>
            <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-widest block mb-2">
              Ready to build something great?
            </span>
            <h3 className="font-manrope text-2xl sm:text-4xl font-bold text-white">
              Let's craft your next digital product.
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Have a custom design request or need brand identity services? Reach out directly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={handleCopy}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3.5 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#3B82F6]" />
              <span>{email}</span>
              {copied ? (
                <Check className="w-4 h-4 text-green-400 ml-1" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-gray-400 ml-1" />
              )}
            </button>

            <button
              onClick={onOpenExploreModal}
              className="bg-[#0058be] hover:bg-[#3B82F6] text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-5">
            <img
              alt="With Zero Logo"
              className="h-10 w-auto mb-6 brightness-200"
              src="https://lh3.googleusercontent.com/aida/AP1WRLut3LoEHHxI32ZWiWyee_gJZxl4AM4eDDWL6-egsFbFO0VrB7O1SvP_DdN3ttNQqYcN-S-GXgB0gYDeIL-NiThq6vg2JeUJghi9VwmsfGBwOv9SYF8yvvMa9celZJQyag9yViLqZu9-rCwjJJNcpSEnqhU5djXbWvCy8l1VFmpGwf65HjlqFuxb3cah2KkJO8U71XZTgTVZOnw9gtctYGbwSO6TC5dwIGaJrXjxvVApWEbAYR0dwlEYe44"
            />
            <p className="text-gray-400 text-sm max-w-md leading-relaxed mb-6">
              With Zero is a creative design agency helping businesses build memorable brands through strategic design, branding, and digital experiences. From zero to iconic.
            </p>
            <div className="flex gap-3 items-center">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/oyonecom/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#E1306C] transition-all cursor-pointer"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/masrappears"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#1877F2] transition-all cursor-pointer"
                aria-label="Facebook"
                title="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/8801933860050?text=Hi%20With%20Zero%20Team!%20%F0%9F%90%8B%20I'm%20interested%20in%20starting%20a%20project%20with%20you."
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#25D366] transition-all cursor-pointer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c-.001 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <a href="#customized" className="hover:text-white transition-colors">
                  Design Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Portfolio & Work
                </a>
              </li>
              <li>
                <button onClick={onOpenEstimator} className="hover:text-[#3B82F6] transition-colors cursor-pointer text-left">
                  Project Estimator
                </button>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup (4 cols) */}
          <div className="md:col-span-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Stay Updated
            </h4>
            <p className="text-gray-400 text-xs mb-4">
              Get notified when we drop new design concepts, brand assets, and creative agency updates.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email..."
                  className="bg-white/5 border border-white/15 px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#3B82F6] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#0058be] hover:bg-[#3B82F6] text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-green-400 font-medium flex items-center gap-1 animate-in fade-in">
                  <Check className="w-3.5 h-3.5" /> Subscribed successfully!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} With Zero. All rights reserved.</p>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
