import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import { FAQ_DATA } from '../data';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQ_DATA.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-20 bg-[#f3f3f3] border-b border-[#e2e2e2]" id="faq">
      <div className="max-w-[880px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="bg-[#f3f4f6] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#4c4546] border border-[#cfc4c5]/40 inline-block mb-3">
            FAQ
          </span>
          <h2 className="font-manrope text-3xl md:text-5xl font-semibold text-[#000000]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#4c4546] mt-2">
            Everything you need to know about our visual design services, creative process, and branding packages.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-md mx-auto">
          <Search className="w-4 h-4 text-[#7e7576] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. pricing, revisions, timeline)..."
            className="w-full bg-white border border-[#cfc4c5] pl-11 pr-4 py-3 rounded-full text-sm focus:outline-none focus:border-[#000000] focus:ring-1 focus:ring-black transition-all"
          />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#f9f9f9] border border-[#cfc4c5] rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full p-5 text-left font-bold text-base md:text-lg text-[#1b1b1b] flex justify-between items-center gap-4 hover:bg-[#eeeeee] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#0058be] flex-shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7e7576] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#000000]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pt-1 text-sm md:text-base text-[#4c4546] leading-relaxed border-t border-[#e2e2e2]/60 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-8 text-sm text-[#7e7576]">
              No questions found matching "{searchQuery}". Reach out via withzeroa@gmail.com!
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
