import React from 'react';
import { ArrowUpRight, Zap, Code2, Check, ShieldCheck, Clock, Sparkles } from 'lucide-react';

interface FlexibleOptionsProps {
  onSelectOption?: (option: 'custom' | 'prebuilt') => void;
}

export const FlexibleOptions: React.FC<FlexibleOptionsProps> = ({ onSelectOption }) => {
  const featureList = [
    {
      title: "AI Design & Generative Media",
      desc: "Cutting-edge AI visual concepts, photorealistic 3D renders, generative marketing artwork, custom prompt engineering, and futuristic UI prototypes.",
      icon: "✨",
      highlight: "AI Powered"
    },
    {
      title: "Logo Design & Brand Identity",
      desc: "Custom logos, complete brand style guides, color palettes, typography systems, and professional stationery packages.",
      icon: "🎨"
    },
    {
      title: "Graphic Design",
      desc: "Marketing flyers, brochures, digital banners, social media posts, catalogs, packaging, and corporate print materials.",
      icon: "📐"
    },
    {
      title: "Brand Consistency",
      desc: "Brand audits, competitor analysis, design systems, marketing template libraries, and strategic brand consulting.",
      icon: "🛡️"
    },
    {
      title: "Social Media Handling",
      desc: "Monthly post creation, content calendars, hashtag research, story designs, analytics, and active community management.",
      icon: "📱"
    }
  ];

  return (
    <section className="bg-[#f3f3f3] py-20 border-b border-[#e2e2e2]" id="customized">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Header Tag & Heading */}
        <div className="text-center mb-12">
          <span className="bg-[#f3f4f6] px-4 py-1.5 rounded-full text-xs uppercase font-semibold tracking-widest text-[#4c4546] border border-[#cfc4c5]/40 inline-block mb-3">
            OUR FEATURES & SERVICES
          </span>
          <h2 className="font-manrope text-3xl md:text-5xl font-semibold text-[#000000] leading-tight">
            Streamline Your Business with<br />With Zero Features
          </h2>
          <p className="mt-3 text-sm text-[#4c4546] max-w-xl mx-auto">
            Everything you need to transform your brand from zero to iconic.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {featureList.map((feature, idx) => (
            <div
              key={idx}
              className={`bg-white p-6 rounded-2xl border transition-all flex flex-col justify-between group relative overflow-hidden ${
                feature.highlight
                  ? 'border-[#000000] shadow-md hover:shadow-xl'
                  : 'border-[#cfc4c5] shadow-sm hover:shadow-md hover:border-black'
              }`}
            >
              {feature.highlight && (
                <div className="absolute top-3 right-3 bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                  <span>{feature.highlight}</span>
                </div>
              )}
              <div>
                <div className="text-3xl mb-3 transform group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="font-manrope font-bold text-lg text-black mb-2">{feature.title}</h3>
                <p className="text-xs text-[#4c4546] leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
