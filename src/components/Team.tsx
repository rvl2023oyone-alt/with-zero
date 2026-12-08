import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data';
import { TeamMember } from '../types';

interface TeamProps {
  onSelectMember?: (member: TeamMember) => void;
}

export const Team: React.FC<TeamProps> = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-[#eeeeee] border-b border-[#e2e2e2]">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="bg-[#f3f4f6] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#4c4546] border border-[#cfc4c5]/40 inline-block mb-3">
            OUR TEAM
          </span>
          <h2 className="font-manrope text-3xl md:text-5xl font-semibold text-[#000000]">
            Team Behind Wonders
          </h2>
          <p className="text-sm text-[#4c4546] max-w-xl mx-auto mt-2">
            The passionate engineers, designers, and operational strategists delivering world-class digital products.
          </p>
        </div>

        {/* Team Carousel */}
        <div className="relative group">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 pb-6 no-scrollbar snap-x snap-mandatory scroll-smooth items-stretch px-2"
          >
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="w-48 sm:w-56 flex-none snap-center bg-[#f9f9f9] p-3 rounded-2xl overflow-hidden border border-[#cfc4c5] flex flex-col justify-between shadow-sm hover:shadow-md hover:scale-[1.02] transition-all"
              >
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-[#e2e2e2] relative">
                  <img
                    alt={`Portrait of ${member.name}`}
                    className="w-full h-full object-cover"
                    src={member.image}
                  />
                </div>

                <div className="text-center pb-2 px-1">
                  <h3 className="font-bold text-sm text-[#1b1b1b] leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#7e7576] mt-0.5 font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => handleScroll('left')}
              className="w-10 h-10 rounded-full border border-[#7e7576] flex items-center justify-center hover:bg-[#000000] hover:text-white hover:border-[#000000] hover:scale-110 transition-all active:scale-90 cursor-pointer shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2 items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#000000] animate-pulse"></span>
              <span className="w-2 h-2 rounded-full bg-[#cfc4c5]"></span>
              <span className="w-2 h-2 rounded-full bg-[#cfc4c5]"></span>
            </div>

            <button
              onClick={() => handleScroll('right')}
              className="w-10 h-10 rounded-full border border-[#7e7576] flex items-center justify-center hover:bg-[#000000] hover:text-white hover:border-[#000000] hover:scale-110 transition-all active:scale-90 cursor-pointer shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

