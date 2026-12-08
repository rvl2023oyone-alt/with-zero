import React from 'react';
import { ArrowRight } from 'lucide-react';

interface MidBannerProps {
  onOpenExploreModal: () => void;
}

export const MidBanner: React.FC<MidBannerProps> = ({ onOpenExploreModal }) => {
  return (
    <section className="relative h-[380px] md:h-[420px] flex items-center justify-center bg-[#000000] overflow-hidden">
      {/* Background Texture with Zoom Effect */}
      <div
        className="absolute inset-0 opacity-40 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBXx6svu0BRxSq9-5m2R3ZGFJZUoetIpBPakpLiUPdWD3X4ZCtUwwHetxDzlKzzZLBSyIwu3FV5tVXQVwHyorrxQECR4AkoyTkjzPitNNvBvmknxzluMppVxjytg_LcUp1xT3OyfoCzwTDRCgx12Gxo_R7x7Xg-Qo4rKPA3I0-kuRmzgLUzyNngY42i5J_nrgc023xX7phEoluov9ecPjAvYmiLB6-TBatPuMEePosfAGLeyyi0BeU2Ae5Bste5y3scZyxgFaGiWwl8')`
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="font-manrope text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-6">
          Streamline Business with our<br />Flexible options
        </h2>
        <button
          onClick={onOpenExploreModal}
          className="bg-white text-[#000000] px-8 md:px-10 py-3.5 rounded-full font-bold text-sm hover:scale-105 transition-all shadow-xl hover:shadow-white/10 active:scale-95 cursor-pointer inline-flex items-center gap-2"
        >
          <span>Get Started Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
