import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import heroGraphic from '../assets/images/regenerated_image_1784702500668.png';

interface HeroProps {
  onOpenExploreModal: () => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenExploreModal, onOpenEstimator }) => {
  const commitments = [
    '24-48 HR FAST TURNAROUND',
    '100% CUSTOM DESIGN',
    '1-ON-1 FOUNDER COLLABORATION',
    'ZERO HIDDEN FEES',
    'CONVERSION-FOCUSED BRANDING'
  ];

  return (
    <section className="hero-pattern relative overflow-hidden pt-6 sm:pt-12 pb-10 sm:pb-16 border-b border-[#e2e2e2]">
      <div className="max-w-[1280px] mx-auto px-4 text-center">
        {/* Hero Top Graphic & Extracted Headline Text (Free Unboxed Graphic) */}
        <div className="mb-4 sm:mb-8 flex flex-col items-center justify-center gap-4">
          <img
            className="mx-auto max-w-[260px] sm:max-w-md md:max-w-2xl max-h-[180px] sm:max-h-[360px] w-auto object-contain bg-transparent border-0 shadow-none drop-shadow-none"
            alt="Build your startup with With Zero"
            src={heroGraphic}
            onError={(e) => {
              (e.currentTarget as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        {/* Hero Display Headings */}
        <div className="max-w-4xl mx-auto mb-6 sm:mb-8">
          <p className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-[#0058be] mb-2 sm:mb-3 flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#0058be] animate-ping inline-block"></span>
            From Zero to Iconic
          </p>
          <h1 className="font-manrope text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#000000] leading-snug sm:leading-tight mb-3 sm:mb-4 [text-wrap:balance]">
            Build Your Next Brand Identity and Grow Your Channel WITH ZERO
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-[#4c4546] max-w-3xl mx-auto font-normal leading-relaxed [text-wrap:balance]">
            Transforming ideas into pitch-ready decks and unforgettable brands through strategic design, graphic design, websites, and high-conversion presentation frameworks.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-8 sm:mb-10" id="explore">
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
            className="animate-shimmer text-white px-5 sm:px-8 md:px-10 py-2.5 sm:py-3.5 md:py-4 rounded-full font-bold text-xs sm:text-sm hover:scale-105 hover:shadow-xl hover:shadow-black/25 transition-all active:scale-95 cursor-pointer flex items-center gap-2"
          >
            <span>Let's Explore Our Designs</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Social Proof Audience Avatars */}
        <div className="flex flex-col items-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          <div className="flex -space-x-3 items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white overflow-hidden bg-[#e2e2e2] shadow-sm hover:z-10 hover:scale-110 transition-transform">
              <img
                className="w-full h-full object-cover"
                alt="Client headshot 1"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw9I9OKncn2OIdCjq3kTKpNwdeQ8RYQEp8EfOOVzMVOy54nfD5OLQKEBJvFOGpU2ZcAgdDhBmheFT2XFse6Y1ahIqwRm6mOQrVbfpbqgELK0eNqSQZN9f78DVfaqUTLZBjKX6XL6tcdlMk84imIVAkeVhDPIDaRztBeFEATGXvTySTx0egUfyxT8wW6qB4hw8pLJfl5ClcyQAAgX_hJ6ODPfeI06QGWF4l-kV3BK8HF02elvD7v3xlmWzXyl6YQtdp-yzMQbp3hFFj"
              />
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white overflow-hidden bg-[#e2e2e2] shadow-sm hover:z-10 hover:scale-110 transition-transform">
              <img
                className="w-full h-full object-cover"
                alt="Client headshot 2"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhQjeYNNPKEAuF9wh63C7MUtsHg0qX76Fc7v-fQOC0lN9qWUi381gOhrSIjZs_dshQff6ckQmBK7mJV8-T7V2PQgAG0MVjvNIl0AAGOLHzXa5Jjm3vPWrha1RIieuBlFwM3KTTVu8r9QP9Q79b_pO96-qQ2FI0s6x-mF7trTyytCRkK_LQSVILJHVxolz0v0eA9nQOkdGEg5j5Jgc1pssUgFg4A90wvkmGwuXyfL6RKcvqguWlgG6jwuV4tZK50OONLDeMjMFdFMis"
              />
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white overflow-hidden bg-[#e2e2e2] shadow-sm hover:z-10 hover:scale-110 transition-transform">
              <img
                className="w-full h-full object-cover"
                alt="Client headshot 3"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl5pMInPih_fwl9Rw3jhkX6J-4VcWKI4NcyPUe2P1-jopZCcIvOQM5VxCSrJ1pM9q7EE8njYCKfLr_965A7hOPmWYNMvtt5vm2koNJTs9WUnBULvYe5D7hR0DZ93srCA92v1RpbIgrAJBri6tfBfv1-F-o1V9TwwMxNiFlXtKhMpqMzZxtY8AjOHk8cN-6NdpG-7FIeqGgaqQ6WKwKYBH7W2u5rtdQWkiavbwMPhrFS7TxHBYQ48H4KfOik5SdnU66zZFCSomnLN9_"
              />
            </div>
          </div>
          <p className="text-[11px] sm:text-xs md:text-sm text-[#4c4546]">
            Trusted by <span className="text-[#000000] font-bold">100+</span> Audiences & Creators
          </p>
        </div>

        {/* Continuous Infinite Scrolling Text Ticker Marquee */}
        <div className="pt-4 sm:pt-6 border-t border-[#e2e2e2]">
          <div className="w-full overflow-hidden whitespace-nowrap bg-[#1b1b1b] text-white py-2.5 sm:py-4 rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg border border-[#333333]">
            <div className="animate-marquee flex items-center">
              <div className="flex items-center shrink-0 pr-4 sm:pr-8">
                {commitments.map((item, idx) => (
                  <span key={idx} className="text-[10px] sm:text-sm md:text-base font-bold sm:font-black uppercase tracking-normal sm:tracking-wider px-3 sm:px-6 flex items-center gap-3 sm:gap-6">
                    <span>{item}</span>
                    <span className="text-[#0058be] font-bold">•</span>
                  </span>
                ))}
              </div>
              <div className="flex items-center shrink-0 pr-4 sm:pr-8" aria-hidden="true">
                {commitments.map((item, idx) => (
                  <span key={`dup-${idx}`} className="text-[10px] sm:text-sm md:text-base font-bold sm:font-black uppercase tracking-normal sm:tracking-wider px-3 sm:px-6 flex items-center gap-3 sm:gap-6">
                    <span>{item}</span>
                    <span className="text-[#0058be] font-bold">•</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
