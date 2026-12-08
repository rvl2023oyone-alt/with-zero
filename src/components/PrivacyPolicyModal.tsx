import React, { useEffect } from 'react';
import { X, Shield, FileText, Mail, ArrowLeft, ExternalLink, Lock } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#0d0d0d] text-white flex items-center justify-between shrink-0 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0058be] rounded-xl text-white">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Privacy Notice & Policy
              </h2>
              <p className="text-xs text-gray-400">With Zero • Last updated December 31, 2025</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-white/20"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/15 rounded-xl transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto text-gray-700 text-sm leading-relaxed space-y-6 divide-y divide-gray-100">
          
          {/* Introductory Section */}
          <section className="space-y-4">
            <div className="bg-[#f0f7ff] border border-[#d2e3fc] p-5 rounded-2xl text-gray-800">
              <p className="font-semibold text-base text-[#0058be] mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" /> About Our Privacy Policy
              </p>
              <p className="text-xs sm:text-sm text-gray-700 leading-normal">
                This Privacy Notice for <strong>With Zero</strong> describes how and why we might access, collect, store, use, and/or share ("process") your personal information when you use our services, visit our website at{' '}
                <a href="https://withzero.ai.studio/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-bold hover:underline">
                  https://withzero.ai.studio/
                </a>
                , or engage with us in other related ways.
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl">
              <h4 className="font-bold text-gray-900 text-sm mb-1">About With Zero</h4>
              <p className="text-xs sm:text-sm text-gray-600">
                With Zero is a creative design agency that helps startups, creators, and businesses build memorable brands through strategic design. We specialize in logo design, brand identity, graphic design, social media creatives, and complete visual branding. Our minimalist approach combines creativity with business strategy to create designs that not only look exceptional but also help brands grow, connect with their audience, and stand out in competitive markets.
              </p>
            </div>

            <p className="text-xs text-gray-600">
              <strong>Questions or concerns?</strong> Reading this Privacy Notice will help you understand your privacy rights and choices. If you do not agree with our policies and practices, please do not use our Services. If you still have questions, contact us at{' '}
              <a href="mailto:withzeroa@gmail.com" className="text-[#0058be] font-bold hover:underline">
                withzeroa@gmail.com
              </a>
              .
            </p>
          </section>

          {/* Key Points Summary */}
          <section className="pt-6 space-y-3">
            <h3 className="text-base font-extrabold text-gray-900 uppercase tracking-wider text-xs text-[#0058be]">
              SUMMARY OF KEY POINTS
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <li className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70">
                <strong className="text-gray-900 block mb-1">What personal information do we process?</strong>
                When you visit or use our Services, we may process personal information depending on your interactions with us, your choices, and the services used.
              </li>
              <li className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70">
                <strong className="text-gray-900 block mb-1">Do we process sensitive information?</strong>
                We process sensitive personal information (such as contact preferences or student data) only when necessary with your explicit consent or as permitted by applicable law.
              </li>
              <li className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70">
                <strong className="text-gray-900 block mb-1">Do we collect third-party information?</strong>
                We do not collect any personal information from third-party data brokers or external data sellers.
              </li>
              <li className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70">
                <strong className="text-gray-900 block mb-1">How do we process your information?</strong>
                To provide, improve, and administer our Services, communicate with you, ensure security/fraud prevention, and comply with law.
              </li>
              <li className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70">
                <strong className="text-gray-900 block mb-1">How do we keep your information safe?</strong>
                We enforce organizational and technical security measures to safeguard your personal data.
              </li>
              <li className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70">
                <strong className="text-gray-900 block mb-1">What are your rights?</strong>
                Depending on your geographical location, privacy laws grant you rights regarding access, correction, or deletion of your personal data.
              </li>
            </ul>
          </section>

          {/* Section 1: Information Collection */}
          <section className="pt-6 space-y-3">
            <h3 className="text-base font-bold text-gray-900">1. WHAT INFORMATION DO WE COLLECT?</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              <strong>Personal information you disclose to us:</strong> We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products, when you submit contact forms or order design services, or when you reach out directly.
            </p>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
              <p className="font-semibold text-xs text-gray-800 mb-2">Collected information may include:</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-gray-600">
                <div>• Names & Job Titles</div>
                <div>• Email Addresses</div>
                <div>• Phone Numbers</div>
                <div>• Billing Addresses</div>
                <div>• Debit/Credit Card Details</div>
                <div>• Contact Preferences</div>
                <div>• Usernames & Passwords</div>
                <div>• Contact / Inquiry Data</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600">
              <strong>Information automatically collected:</strong> We automatically collect standard device information (IP addresses, browser characteristics, operating systems, referring URLs, and usage analytics) to maintain site security and internal analytics.
            </p>
            <div className="bg-blue-50/50 p-3.5 rounded-xl border border-blue-100 text-xs text-gray-700">
              <strong>Google API Services:</strong> Our use of information received from Google APIs will strictly adhere to the{' '}
              <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className="text-[#0058be] underline font-bold">
                Google API Services User Data Policy
              </a>
              , including Limited Use requirements.
            </div>
          </section>

          {/* Section 2: How we process information */}
          <section className="pt-6 space-y-3">
            <h3 className="text-base font-bold text-gray-900">2. HOW DO WE PROCESS YOUR INFORMATION?</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We process your information to deliver, manage, and optimize our creative design services, respond to client inquiries, fulfill project orders, send administrative notices, protect against fraud, and comply with legal requirements.
            </p>
            <ul className="list-disc list-inside text-xs sm:text-sm text-gray-600 space-y-1">
              <li>To deliver and facilitate delivery of design services and brand assets.</li>
              <li>To respond to user inquiries and offer ongoing project support.</li>
              <li>To send administrative details regarding terms, quotes, and revisions.</li>
              <li>To fulfill orders, invoices, and payment processing safely.</li>
              <li>To evaluate and improve our Services, promotional campaigns, and client experience.</li>
            </ul>
          </section>

          {/* Section 3: Third Party Sharing */}
          <section className="pt-6 space-y-3">
            <h3 className="text-base font-bold text-gray-900">3. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We may share data with trusted third-party service providers, contractors, or agents who perform services on our behalf (such as cloud hosting, payment gateways, or customer support tools). We never sell your personal data to advertisers.
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              We may also share information in connection with business transfers (mergers, asset sales) or with legal authorities if required by law.
            </p>
          </section>

          {/* Section 4 & 5: Cookies, Analytics, AI */}
          <section className="pt-6 space-y-3">
            <h3 className="text-base font-bold text-gray-900">4. COOKIES & TRACKING TECHNOLOGIES</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We use cookies and similar technologies (like web beacons) to save preferences, facilitate smooth navigation, and analyze web traffic using Google Analytics. You can opt out of Google Analytics tracking via standard browser extensions or at{' '}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[#0058be] underline">
                Google Analytics Opt-Out
              </a>
              .
            </p>

            <h3 className="text-base font-bold text-gray-900 pt-2">5. ARTIFICIAL INTELLIGENCE-BASED PRODUCTS</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              As part of our creative branding agency, we utilize cutting-edge AI tools (e.g. prompt-based generative artwork, design prototypes, smart estimators). All data processed through AI features is protected under strict privacy guidelines and enterprise security agreements.
            </p>
          </section>

          {/* Section 6 & 7 & 8: Data Retention & Security */}
          <section className="pt-6 space-y-3">
            <h3 className="text-base font-bold text-gray-900">6. DATA RETENTION & SECURITY</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We retain your personal information only as long as necessary to fulfill the purposes set out in this notice, or as required by law (tax, accounting, audit requirements). When no longer needed, data is deleted or anonymized.
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              We maintain administrative, technical, and physical safeguards designed to protect personal information against accidental, unlawful, or unauthorized destruction, loss, alteration, or access.
            </p>
          </section>

          {/* Section 9 & 10: Minors & Rights */}
          <section className="pt-6 space-y-3">
            <h3 className="text-base font-bold text-gray-900">7. PRIVACY RIGHTS & MINORS</h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We do not knowingly collect or solicit data from children under 18 years of age. Depending on your location, you have rights to request access to, update, correct, or delete your personal data at any time.
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              You can withdraw consent or opt out of marketing communications whenever you choose by emailing us directly.
            </p>
          </section>

          {/* Contact Section */}
          <section className="pt-6 space-y-3 bg-[#f8fafd] p-5 rounded-2xl border border-[#d2e3fc]">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#0058be]" /> Contact Us About This Notice
            </h3>
            <p className="text-xs sm:text-sm text-gray-700">
              If you have any questions, comments, or data removal requests regarding this Privacy Policy, please contact us:
            </p>
            <div className="text-xs sm:text-sm text-gray-800 font-medium space-y-1 bg-white p-4 rounded-xl border border-gray-200">
              <p><strong>Agency:</strong> With Zero</p>
              <p><strong>Email:</strong> <a href="mailto:withzeroa@gmail.com" className="text-[#0058be] font-bold hover:underline">withzeroa@gmail.com</a></p>
              <p><strong>Location:</strong> Bangladesh</p>
              <p><strong>Website:</strong> <a href="https://withzero.ai.studio/" target="_blank" rel="noopener noreferrer" className="text-[#0058be] font-bold hover:underline">https://withzero.ai.studio/</a></p>
            </div>
          </section>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between shrink-0">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} With Zero. All Rights Reserved.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#0058be] hover:bg-[#3B82F6] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};
