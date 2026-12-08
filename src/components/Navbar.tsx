import React, { useState } from 'react';
import { Menu, X, ArrowRight, Sparkles, Plus, FolderPlus } from 'lucide-react';

interface NavbarProps {
  onOpenExploreModal: () => void;
  onOpenEstimator: () => void;
  onOpenUploadModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenExploreModal, onOpenEstimator, onOpenUploadModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-[#f9f9f9]/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#cfc4c5]/30">
      <div className="flex justify-between items-center w-full px-3 sm:px-4 md:px-10 py-2.5 sm:py-4 max-w-[1280px] mx-auto">
        {/* Left Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            className="text-sm font-medium text-[#4c4546] hover:text-[#000000] transition-all duration-200"
            href="#portfolio"
          >
            Portfolio
          </a>
          <a
            className="text-sm font-medium text-[#4c4546] hover:text-[#000000] transition-all duration-200"
            href="#customized"
          >
            Design Services
          </a>
          <button
            onClick={onOpenEstimator}
            className="text-sm font-semibold text-[#0058be] hover:opacity-80 transition-all flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Pricing
          </button>
        </div>

        {/* Logo */}
        <a className="flex-shrink-0 transition-transform duration-300 hover:scale-105 flex items-center" href="#">
          <span className="font-manrope font-black text-base sm:text-xl md:text-2xl tracking-tighter text-[#1b1b1b] uppercase">
            WITH <span className="text-[#0058be]">ZERO</span>
          </span>
        </a>

        {/* Right Links & CTA */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
          <div className="hidden md:flex items-center gap-8">
            <a
              className="text-sm font-medium text-[#4c4546] hover:text-[#000000] transition-all duration-200"
              href="#about"
            >
              About Us
            </a>
            <a
              className="text-sm font-medium text-[#4c4546] hover:text-[#000000] transition-all duration-200"
              href="#contact-us"
            >
              Contact Us
            </a>
          </div>

          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('portfolio');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              } else if (onOpenExploreModal) {
                onOpenExploreModal();
              }
            }}
            className="animate-shimmer text-white px-3 sm:px-5 md:px-6 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-xs md:text-sm font-bold hover:scale-105 hover:shadow-lg hover:shadow-black/20 transition-all duration-300 active:scale-95 cursor-pointer flex items-center gap-1.5"
          >
            <span className="hidden sm:inline">Let's Explore Our Designs</span>
            <span className="sm:hidden">Explore Designs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1b1b1b] rounded-lg hover:bg-[#eeeeee] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f9f9f9] border-b border-[#cfc4c5]/40 px-6 py-6 flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200">
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#1b1b1b] py-2 border-b border-[#e2e2e2]"
            href="#portfolio"
          >
            Portfolio
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#1b1b1b] py-2 border-b border-[#e2e2e2]"
            href="#customized"
          >
            Design Services
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEstimator();
            }}
            className="text-base font-semibold text-[#0058be] py-2 border-b border-[#e2e2e2] text-left flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> Transparent Pricing
          </button>
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#1b1b1b] py-2 border-b border-[#e2e2e2]"
            href="#about"
          >
            About Us
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-semibold text-[#1b1b1b] py-2 border-b border-[#e2e2e2]"
            href="#contact-us"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};
