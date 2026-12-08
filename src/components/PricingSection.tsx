import React, { useState } from 'react';
import { Plus, Minus, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface PricingSectionProps {
  onOpenCustomQuote: (summaryText?: string) => void;
}

interface ServiceItem {
  service: string;
  price: string;
}

interface SubCategory {
  title: string;
  items: ServiceItem[];
  deliverables?: string[];
}

interface Category {
  id: string;
  number: string;
  title: string;
  subcategories: SubCategory[];
  platforms?: string[];
  isMeetingOnly?: boolean;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenCustomQuote }) => {
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  const categories: Category[] = [
    {
      id: 'cat-1',
      number: '1',
      title: 'Logo Design & Brand Identity',
      subcategories: [
        {
          title: 'Logo Design',
          items: [
            { service: 'Basic Logo Design', price: '$49' },
            { service: 'Professional Logo Design', price: '$99' },
            { service: 'Premium Logo Design', price: '$199' },
            { service: 'Luxury Brand Identity', price: '$499' }
          ]
        },
        {
          title: 'Brand Identity',
          items: [
            { service: 'Brand Strategy', price: '$149' },
            { service: 'Brand Style Guide', price: '$149' },
            { service: 'Color Palette & Typography', price: '$79' },
            { service: 'Business Card Design', price: '$29' },
            { service: 'Letterhead Design', price: '$29' },
            { service: 'Email Signature', price: '$19' },
            { service: 'Stationery Package', price: '$99' },
            { service: 'Complete Brand Identity Package', price: 'From $699' }
          ],
          deliverables: [
            'Brand Strategy', 'Color Palette', 'Typography System', 'Brand Guidelines',
            'Icon System', 'Business Card Design', 'Letterhead Design', 'Envelope Design',
            'Email Signature', 'Brand Presentation', 'Brand Assets Package', 'Stationery Design', 'Brand Mockups'
          ]
        }
      ]
    },
    {
      id: 'cat-2',
      number: '2',
      title: 'Graphic Design',
      subcategories: [
        {
          title: 'Marketing Materials',
          items: [
            { service: 'Flyer Design', price: '$39' },
            { service: 'Poster Design', price: '$49' },
            { service: 'Brochure (Bi-fold)', price: '$79' },
            { service: 'Brochure (Tri-fold)', price: '$99' },
            { service: 'Catalog Design', price: '$129' },
            { service: 'Company Profile', price: '$199' },
            { service: 'Presentation Design', price: '$149' }
          ]
        },
        {
          title: 'Digital Design',
          items: [
            { service: 'Social Media Post', price: '$15' },
            { service: 'Social Media Carousel', price: '$39' },
            { service: 'Banner Design', price: '$39' },
            { service: 'Web Banner', price: '$29' },
            { service: 'Google Display Ads Set', price: '$69' },
            { service: 'Email Newsletter Design', price: '$59' }
          ]
        },
        {
          title: 'Print & Corporate Design',
          items: [
            { service: 'Packaging Design', price: '$149' },
            { service: 'Label Design', price: '$79' },
            { service: 'Sticker Design', price: '$29' },
            { service: 'Menu Design', price: '$69' },
            { service: 'Book Cover', price: '$99' },
            { service: 'Magazine Layout', price: '$119' },
            { service: 'Invoice & Proposal Templates', price: '$49' },
            { service: 'Event Invitation & Roll-up Banner', price: '$59' }
          ]
        }
      ]
    },
    {
      id: 'cat-3',
      number: '3',
      title: 'Brand Consistency',
      subcategories: [
        {
          title: 'Brand Management',
          items: [
            { service: 'Complete Brand Audit', price: '$199' },
            { service: 'Competitor Analysis', price: '$99' },
            { service: 'Brand Guidelines Update', price: '$149' },
            { service: 'Brand Asset Organization', price: '$99' },
            { service: 'Design System', price: '$299' },
            { service: 'Marketing Templates Library', price: '$149' }
          ]
        },
        {
          title: 'Consultation',
          items: [
            { service: 'Brand Strategy Session', price: '$79' },
            { service: 'Rebranding Consultation', price: '$149' },
            { service: 'Creative Consulting', price: '$59/hour' }
          ]
        }
      ]
    },
    {
      id: 'cat-4',
      number: '4',
      title: 'Social Media Handling',
      subcategories: [
        {
          title: 'Monthly Packages',
          items: [
            { service: 'Starter (8 Posts)', price: '$199/month' },
            { service: 'Growth (12 Posts)', price: '$349/month' },
            { service: 'Business (20 Posts)', price: '$599/month' },
            { service: 'Premium (30+ Posts)', price: '$999/month' }
          ]
        },
        {
          title: 'Add-ons & Management',
          items: [
            { service: 'Content Calendar & Planning', price: '$49' },
            { service: 'Caption Writing', price: '$39' },
            { service: 'Hashtag Research & Strategy', price: '$29' },
            { service: 'Story Design', price: '$10/story' },
            { service: 'Community Management', price: '$199/month' },
            { service: 'Monthly Analytics Report', price: '$79' },
            { service: 'Social Media Strategy', price: '$149' }
          ]
        }
      ],
      platforms: ['Instagram', 'Facebook', 'LinkedIn', 'X (Twitter)', 'TikTok', 'Pinterest']
    },
    {
      id: 'cat-5',
      number: '5',
      title: 'AI Design & Generative Media',
      isMeetingOnly: true,
      subcategories: [
        {
          title: 'AI Concept & Art Generation',
          items: [
            { service: 'AI Conceptual Visuals & Key Art', price: 'Custom / In Meeting' },
            { service: 'Photorealistic 3D AI Render', price: 'Custom / In Meeting' },
            { service: 'Futuristic UI Prototype & Concept', price: 'Custom / In Meeting' },
            { service: 'Generative Marketing Campaign Art', price: 'Custom / In Meeting' }
          ]
        },
        {
          title: 'Custom Prompting & AI Post-Processing',
          items: [
            { service: 'Custom Prompt Engineering Pack', price: 'Custom / In Meeting' },
            { service: 'AI Brand Style Guide & Model Guidance', price: 'Custom / In Meeting' },
            { service: 'AI Artwork Upscaling & Touch-up', price: 'Custom / In Meeting' }
          ],
          deliverables: [
            'Ultra High-Res 4K AI Renders', 'Custom Prompt Formulas', 'Photorealistic Textures',
            'Generative Product Concepts', 'Futuristic Brand Key Visuals', 'Post-Processed PSD/PNG Assets'
          ]
        }
      ]
    }
  ];

  const toggleCategory = (id: string) => {
    setOpenCategoryId(openCategoryId === id ? null : id);
  };

  return (
    <section id="pricing" className="py-24 bg-white text-[#1b1b1b] border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="bg-gray-100 text-gray-800 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-3 border border-gray-200">
            PRICING
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-black tracking-tight font-manrope">
            Transparent Pricing for Every Stage of Your Brand
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
            Quality design is an investment, not an expense. Whether you're launching a startup, refreshing your identity, or scaling your business, choose the service you need or request a custom quote for larger projects.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {categories.map((category) => {
            const isOpen = openCategoryId === category.id;

            return (
              <div
                key={category.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:border-gray-300 transition-all duration-200"
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-4 sm:px-6 py-5 sm:py-6 md:px-8 text-left flex justify-between items-center gap-3 sm:gap-4 hover:bg-gray-50/80 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 sm:gap-4">
                    <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-400 font-manrope">
                      0{category.number}.
                    </span>
                    <h3 className="text-base sm:text-xl md:text-2xl font-bold text-black tracking-tight font-manrope">
                      {category.title}
                    </h3>
                  </div>

                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gray-200 flex items-center justify-center shrink-0 text-black hover:bg-black hover:text-white transition-all">
                    {isOpen ? <Minus className="w-4 h-4 sm:w-5 sm:h-5" /> : <Plus className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </div>
                </button>

                {/* Accordion Body */}
                {isOpen && (
                  <div className="px-4 sm:px-6 pb-6 sm:pb-8 pt-2 md:px-8 border-t border-gray-100 animate-in fade-in duration-300">
                    <div className="space-y-8">
                      {category.isMeetingOnly && (
                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-xl p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-3">
                          <div>
                            <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
                              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                              <span>Pricing Selected in Discovery Meeting</span>
                            </div>
                            <p className="text-xs md:text-sm text-amber-800/90 mt-1 leading-relaxed">
                              Because AI-powered design scope varies based on prompt engineering, model customization, and generation scale, final pricing is tailored during a 1-on-1 meeting.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const contactEl = document.getElementById('contact-us');
                              if (contactEl) {
                                contactEl.scrollIntoView({ behavior: 'smooth' });
                              } else {
                                onOpenCustomQuote('AI Design Project Scope & Meeting');
                              }
                            }}
                            className="shrink-0 bg-black hover:bg-gray-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                          >
                            <span>Schedule Meeting</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {category.subcategories.map((sub, idx) => (
                        <div key={idx} className="space-y-4">
                          <h4 className="text-base font-bold text-black tracking-wide border-b border-gray-100 pb-2">
                            {sub.title}
                          </h4>

                          {/* Table / List */}
                          <div className="bg-gray-50/70 rounded-xl p-4 md:p-6 border border-gray-100 divide-y divide-gray-200/80">
                            {sub.items.map((item, itemIdx) => (
                              <div
                                key={itemIdx}
                                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm md:text-base"
                              >
                                <span className="font-medium text-gray-800">{item.service}</span>
                                <span className="font-bold text-black shrink-0">{item.price}</span>
                              </div>
                            ))}
                          </div>

                          {/* Deliverables tags if available */}
                          {sub.deliverables && (
                            <div className="pt-2">
                              <span className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                                Included Deliverables & Assets:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {sub.deliverables.map((deliv, dIdx) => (
                                  <span
                                    key={dIdx}
                                    className="bg-white border border-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full font-medium"
                                  >
                                    {deliv}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Supported Platforms (for Social Media category) */}
                      {category.platforms && (
                        <div className="pt-2 border-t border-gray-100">
                          <span className="block text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">
                            Supported Social Platforms:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {category.platforms.map((platform, pIdx) => (
                              <span
                                key={pIdx}
                                className="bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
                              >
                                {platform}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-16 bg-gray-50 border border-gray-200 rounded-2xl p-8 md:p-10 text-center relative overflow-hidden shadow-sm">
          <div className="max-w-xl mx-auto space-y-4">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest inline-block">
              Need a custom solution?
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-black font-manrope tracking-tight">
              Need Something Unique?
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Every business is different. If your project doesn't fit these packages, we'd love to discuss your goals and prepare a personalized quote.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  const contactEl = document.getElementById('contact-us');
                  if (contactEl) {
                    contactEl.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    onOpenCustomQuote('Requesting Custom Quote for Tailored Branding Scope');
                  }
                }}
                className="bg-black hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-xl text-sm transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Request a Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
