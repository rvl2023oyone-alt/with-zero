import React, { useState } from 'react';
import { Calculator, Check, Sparkles, Clock, ShieldAlert, ArrowRight } from 'lucide-react';
import { EstimatorOptions } from '../types';

interface ProjectEstimatorProps {
  onOpenConsultationWithScope: (summaryText: string) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  onOpenConsultationWithScope
}) => {
  const [options, setOptions] = useState<EstimatorOptions>({
    projectType: 'prebuilt',
    pagesCount: 5,
    hasAuth: true,
    hasPayment: true,
    hasAdminPanel: true,
    hasAIIntegration: false,
    deliverySpeed: 'standard'
  });

  const calculateEstimate = () => {
    if (options.projectType === 'prebuilt') {
      return {
        priceINR: 50000,
        priceUSD: 600,
        days: options.deliverySpeed === 'express' ? 7 : 14
      };
    }

    let base = options.projectType === 'mobile' ? 75000 : 60000;
    base += options.pagesCount * 6000;
    if (options.hasAuth) base += 8000;
    if (options.hasPayment) base += 12000;
    if (options.hasAdminPanel) base += 18000;
    if (options.hasAIIntegration) base += 25000;

    if (options.deliverySpeed === 'express') base *= 1.25;

    const days = Math.max(7, Math.round(options.pagesCount * 1.5 + (options.hasAIIntegration ? 4 : 2)));

    return {
      priceINR: Math.round(base),
      priceUSD: Math.round(base / 83),
      days: options.deliverySpeed === 'express' ? Math.max(5, Math.round(days * 0.7)) : days
    };
  };

  const estimate = calculateEstimate();

  const handleInquiry = () => {
    const summary = `Project Type: ${options.projectType.toUpperCase()} | Pages: ${options.pagesCount} | Auth: ${options.hasAuth ? 'Yes' : 'No'} | Payment: ${options.hasPayment ? 'Yes' : 'No'} | Admin: ${options.hasAdminPanel ? 'Yes' : 'No'} | AI: ${options.hasAIIntegration ? 'Yes' : 'No'} | Speed: ${options.deliverySpeed.toUpperCase()} | Est. Price: ₹${estimate.priceINR.toLocaleString()} ($${estimate.priceUSD}) | Est. Delivery: ${estimate.days} Days`;
    onOpenConsultationWithScope(summary);
  };

  return (
    <section className="py-20 bg-[#f9f9f9] border-b border-[#e2e2e2]" id="estimator">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Section Tag & Heading */}
        <div className="text-center mb-12">
          <span className="bg-[#f3f4f6] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#4c4546] border border-[#cfc4c5]/40 inline-block mb-3">
            ESTIMATOR
          </span>
          <h2 className="font-manrope text-3xl md:text-5xl font-semibold text-[#000000]">
            Interactive Project Calculator
          </h2>
          <p className="text-sm text-[#4c4546] max-w-xl mx-auto mt-2">
            Configure your technical scope, feature modules, and timeline to calculate instant pricing.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-[#ffffff] border border-[#cfc4c5] rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Form Options (8 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#e2e2e2]">
            {/* Step 1: Project Type */}
            <div className="mb-8">
              <label className="block text-xs font-bold text-[#7e7576] uppercase tracking-wider mb-3">
                1. Select Design Package
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, projectType: 'prebuilt' })}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    options.projectType === 'prebuilt'
                      ? 'border-[#000000] bg-[#f3f3f3] shadow-md ring-1 ring-black'
                      : 'border-[#cfc4c5] bg-white hover:border-[#7e7576]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-[#000000]">Brand Identity</span>
                    <Sparkles className="w-4 h-4 text-[#0058be]" />
                  </div>
                  <p className="text-xs text-[#4c4546]">Flat ₹50,000 / $600 fixed package.</p>
                </button>

                <button
                  type="button"
                  onClick={() => setOptions({ ...options, projectType: 'custom' })}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    options.projectType === 'custom'
                      ? 'border-[#000000] bg-[#f3f3f3] shadow-md ring-1 ring-black'
                      : 'border-[#cfc4c5] bg-white hover:border-[#7e7576]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-[#000000]">Custom Design</span>
                    <Calculator className="w-4 h-4 text-[#0058be]" />
                  </div>
                  <p className="text-xs text-[#4c4546]">Tailored visual assets & branding.</p>
                </button>

                <button
                  type="button"
                  onClick={() => setOptions({ ...options, projectType: 'mobile' })}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    options.projectType === 'mobile'
                      ? 'border-[#000000] bg-[#f3f3f3] shadow-md ring-1 ring-black'
                      : 'border-[#cfc4c5] bg-white hover:border-[#7e7576]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-[#000000]">Social Media</span>
                    <Clock className="w-4 h-4 text-[#0058be]" />
                  </div>
                  <p className="text-xs text-[#4c4546]">Monthly posts, reels & design.</p>
                </button>
              </div>
            </div>

            {/* Step 2: Screen / Page Count Slider */}
            {options.projectType !== 'prebuilt' && (
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-[#7e7576] uppercase tracking-wider">
                    2. Estimated Screens / Views ({options.pagesCount} Screens)
                  </label>
                  <span className="text-xs font-bold text-[#0058be] bg-[#d8e2ff] px-2.5 py-0.5 rounded-full">
                    {options.pagesCount} Key Views
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  value={options.pagesCount}
                  onChange={(e) => setOptions({ ...options, pagesCount: parseInt(e.target.value) })}
                  className="w-full h-2 bg-[#e2e2e2] rounded-lg appearance-none cursor-pointer accent-black"
                />
              </div>
            )}

            {/* Step 3: Feature Modules */}
            <div className="mb-8">
              <label className="block text-xs font-bold text-[#7e7576] uppercase tracking-wider mb-3">
                3. Feature Modules & Integrations
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center gap-3 p-3 rounded-lg border border-[#cfc4c5] bg-white hover:bg-[#f9f9f9] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.hasAuth}
                    onChange={(e) => setOptions({ ...options, hasAuth: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black accent-black"
                  />
                  <span className="text-xs font-semibold text-[#1b1b1b]">User Auth & Security</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg border border-[#cfc4c5] bg-white hover:bg-[#f9f9f9] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.hasPayment}
                    onChange={(e) => setOptions({ ...options, hasPayment: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black accent-black"
                  />
                  <span className="text-xs font-semibold text-[#1b1b1b]">Stripe / Razorpay Gateways</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg border border-[#cfc4c5] bg-white hover:bg-[#f9f9f9] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.hasAdminPanel}
                    onChange={(e) => setOptions({ ...options, hasAdminPanel: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black accent-black"
                  />
                  <span className="text-xs font-semibold text-[#1b1b1b]">Admin Management Panel</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg border border-[#cfc4c5] bg-white hover:bg-[#f9f9f9] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.hasAIIntegration}
                    onChange={(e) => setOptions({ ...options, hasAIIntegration: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black accent-black"
                  />
                  <span className="text-xs font-semibold text-[#1b1b1b]">Gemini AI / LLM Integration</span>
                </label>
              </div>
            </div>

            {/* Step 4: Speed */}
            <div>
              <label className="block text-xs font-bold text-[#7e7576] uppercase tracking-wider mb-3">
                4. Delivery Velocity
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setOptions({ ...options, deliverySpeed: 'standard' })}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    options.deliverySpeed === 'standard'
                      ? 'border-[#000000] bg-[#f3f3f3] text-[#000000]'
                      : 'border-[#cfc4c5] bg-white text-[#7e7576]'
                  }`}
                >
                  Standard Delivery
                </button>

                <button
                  type="button"
                  onClick={() => setOptions({ ...options, deliverySpeed: 'express' })}
                  className={`flex-1 p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    options.deliverySpeed === 'express'
                      ? 'border-[#0058be] bg-[#d8e2ff] text-[#001a42]'
                      : 'border-[#cfc4c5] bg-white text-[#7e7576]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" /> Express 7-Day Sprint
                </button>
              </div>
            </div>
          </div>

          {/* Instant Estimate Display (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1b1b1b] text-white p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#3B82F6] mb-4">
                <Sparkles className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Instant Project Quote</span>
              </div>

              <div className="mb-6 border-b border-white/10 pb-6">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Estimated Investment</p>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl sm:text-5xl font-black font-manrope text-white">
                    ₹{estimate.priceINR.toLocaleString()}
                  </span>
                  <span className="text-lg text-gray-400 font-semibold">
                    (~${estimate.priceUSD} USD)
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-green-400" /> Full source code ownership & zero recurring platform commissions.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#3B82F6]" /> Delivery Horizon:
                  </span>
                  <span className="font-bold text-white">{estimate.days} Business Days</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Post-launch Support:</span>
                  <span className="font-bold text-white">30 Days Included</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Security & Hosting:</span>
                  <span className="font-bold text-white">Production Grade</span>
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={handleInquiry}
                className="w-full bg-[#0058be] hover:bg-[#3B82F6] text-white py-4 rounded-xl font-bold text-sm transition-all hover:shadow-lg active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Request Project Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-gray-400 text-center mt-3">
                No upfront payment required to request an architectural review.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
