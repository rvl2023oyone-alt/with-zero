import React from 'react';
import { Instagram, ExternalLink, CheckCircle2, Sparkles, Users, Video } from 'lucide-react';
import oyoneAvatar from '../assets/images/regenerated_image_1785508516750.png';

export const SocialPresence: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#f9f9f9] border-b border-[#e2e2e2]">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="bg-[#f3f4f6] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#4c4546] border border-[#cfc4c5]/40 inline-block mb-3">
            SOCIAL PRESENCE
          </span>
          <h2 className="font-manrope text-3xl md:text-5xl font-semibold text-[#000000]">
            Connect With Us On Instagram
          </h2>
          <p className="text-sm md:text-base text-[#7e7576] mt-2 max-w-2xl mx-auto">
            Get daily UI/UX inspiration, behind-the-scenes design breakdowns, and tech insights.
          </p>
        </div>

        {/* Single Instagram Profile Showcase Card */}
        <div className="max-w-xl mx-auto">
          <a
            href="https://www.instagram.com/oyonecom/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block bg-white rounded-3xl p-5 sm:p-8 md:p-10 border border-[#e5e5e5] shadow-lg hover:shadow-2xl hover:border-[#dc2743]/30 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden cursor-pointer"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]" />

            {/* Background Decorative Ambient Shimmer */}
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-gradient-to-br from-[#f09433]/10 via-[#dc2743]/10 to-[#bc1888]/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Profile Avatar with Instagram Gradient Ring */}
              <div className="relative mb-5">
                <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] shadow-md group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full rounded-full bg-black p-0.5 overflow-hidden">
                    <img
                      src={oyoneAvatar}
                      alt="oyonecom Instagram Profile Avatar"
                      className="w-full h-full object-cover rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                {/* Floating Instagram Badge */}
                <div className="absolute -bottom-1 -right-1 bg-gradient-to-tr from-[#f09433] to-[#bc1888] text-white p-2 rounded-full shadow-lg border-2 border-white">
                  <Instagram className="w-4 h-4" />
                </div>
              </div>

              {/* Handle & Verified Badge */}
              <div className="flex items-center gap-1.5 mb-1.5">
                <h3 className="font-manrope text-2xl font-bold text-[#1b1b1b] tracking-tight">
                  @oyonecom
                </h3>
                <CheckCircle2 className="w-5 h-5 text-[#0095f6] fill-[#0095f6] text-white" />
              </div>

              {/* Tagline & Description */}
              <p className="text-sm font-semibold text-[#1b1b1b] mb-1.5">
                Design Studio & Startups
              </p>
              <p className="text-xs md:text-sm text-[#666666] max-w-md leading-relaxed mb-6">
                Follow on Instagram for Daily UI/UX & Design Insights, viral tech breakdowns, and exclusive project sneak peeks.
              </p>

              {/* Quick Highlights Row */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-4 w-full py-3 px-2 sm:px-4 bg-[#f8f9fa] rounded-2xl border border-[#ebebeb] mb-6 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-xs font-semibold text-[#7e7576]">
                    <Video className="w-3.5 h-3.5 text-[#dc2743]" />
                    <span>Views</span>
                  </div>
                  <span className="font-bold text-sm text-[#1b1b1b] mt-0.5 block">147K+</span>
                </div>
                <div className="border-x border-[#e5e5e5]">
                  <div className="flex items-center justify-center gap-1 text-xs font-semibold text-[#7e7576]">
                    <Users className="w-3.5 h-3.5 text-[#cc2366]" />
                    <span>Community</span>
                  </div>
                  <span className="font-bold text-sm text-[#1b1b1b] mt-0.5 block">Active</span>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-xs font-semibold text-[#7e7576]">
                    <Sparkles className="w-3.5 h-3.5 text-[#f09433]" />
                    <span>Insights</span>
                  </div>
                  <span className="font-bold text-sm text-[#1b1b1b] mt-0.5 block">Daily</span>
                </div>
              </div>

              {/* Action Button CTA */}
              <div className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white font-bold text-sm shadow-md group-hover:shadow-xl transition-all flex items-center justify-center gap-2.5">
                <Instagram className="w-4 h-4" />
                <span>Visit Instagram Profile</span>
                <ExternalLink className="w-4 h-4 ml-0.5" />
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

