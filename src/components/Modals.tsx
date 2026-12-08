import React, { useState } from 'react';
import { X, Play, ExternalLink, Linkedin, ShieldCheck, Zap, Layers, Instagram } from 'lucide-react';
import { Project, TeamMember, Testimonial, SocialReel } from '../types';

/* -------------------------------------------------------------------------- */
/*                          1. REEL VIDEO LIGHTBOX MODAL                      */
/* -------------------------------------------------------------------------- */

interface ReelModalProps {
  reel: SocialReel | null;
  onClose: () => void;
}

export const ReelModal: React.FC<ReelModalProps> = ({ reel, onClose }) => {
  const [playing, setPlaying] = useState(true);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!reel) return null;

  const instaUrl = reel.instagramUrl || 'https://www.instagram.com/oyonecom/';

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
    >
      <div className="relative max-w-sm w-full bg-[#0d0d0d] rounded-3xl overflow-hidden shadow-2xl border border-white/20 flex flex-col max-h-[92vh]">
        {/* Top Header Bar with Prominent Back to Website & Close */}
        <div className="px-4 py-3 bg-black/90 border-b border-white/10 flex items-center justify-between z-20 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-white/20"
          >
            <span>← Back to Website</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video / Thumbnail Player Area */}
        <div className="relative aspect-[9/16] bg-black flex items-center justify-center overflow-hidden">
          {playing && reel.videoUrl ? (
            <video
              src={reel.videoUrl}
              poster={reel.image}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={reel.image}
                alt={reel.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group hover:bg-[#0058be] hover:scale-110 transition-all cursor-pointer shadow-2xl z-10"
              >
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </button>
            </div>
          )}

          {/* Top Badge Overlay */}
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <span className="bg-black/75 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-white/20">
              <Instagram className="w-3.5 h-3.5 text-[#f09433]" />
              <span>@oyonecom</span>
            </span>
          </div>
        </div>

        {/* Bottom Details & Action Buttons */}
        <div className="p-4 bg-[#000000] border-t border-white/10 text-white flex flex-col gap-2.5 shrink-0">
          <div>
            <p className="font-bold text-sm sm:text-base leading-snug">{reel.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">Design & Tech Breakdown • {reel.views} Views</p>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-1">
            <a
              href={instaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg hover:opacity-90 cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>Open on Instagram App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer border border-white/20"
            >
              Close & Return to Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                       3. PROJECT CASE STUDY DETAIL MODAL                    */
/* -------------------------------------------------------------------------- */

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenConsultation
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#cfc4c5] shadow-2xl max-w-3xl w-full overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 text-white bg-black/60 rounded-full hover:bg-black/80 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative aspect-[16/9] bg-[#000000]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
            <div>
              <span className="bg-[#0058be] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                {project.category}
              </span>
              <h3 className="font-manrope text-2xl sm:text-3xl font-bold text-white">
                {project.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#f3f3f3] rounded-2xl border border-[#cfc4c5]">
            <div>
              <p className="text-xs text-[#7e7576] uppercase font-bold">Client</p>
              <p className="font-bold text-sm text-black">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-[#7e7576] uppercase font-bold">Performance Metric</p>
              <p className="font-bold text-sm text-[#0058be]">{project.metrics}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-[#7e7576] tracking-wider mb-2">
              Case Study Overview
            </h4>
            <p className="text-sm sm:text-base text-[#4c4546] leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-[#7e7576] tracking-wider mb-3">
              Technologies & Architecture
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="bg-[#1b1b1b] text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#e2e2e2] flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="flex-1 bg-[#000000] hover:bg-[#0058be] text-white py-3.5 rounded-xl font-bold text-sm transition-colors cursor-pointer text-center"
            >
              Build a Similar Product
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3.5 border border-[#cfc4c5] rounded-xl text-sm font-bold text-[#1b1b1b] hover:bg-[#f3f3f3] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                         4. TEAM MEMBER BIO MODAL                           */
/* -------------------------------------------------------------------------- */

interface TeamModalProps {
  member: TeamMember | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const TeamModal: React.FC<TeamModalProps> = ({
  member,
  onClose,
  onOpenConsultation
}) => {
  if (!member) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#cfc4c5] shadow-2xl max-w-md w-full overflow-hidden relative p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-24 h-24 rounded-2xl overflow-hidden mx-auto mb-4 border-2 border-[#000000] shadow-md">
            <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
          </div>

          <h3 className="font-manrope text-2xl font-bold text-black">{member.name}</h3>
          <p className="text-xs font-bold text-[#0058be] uppercase tracking-wider mb-4">
            {member.role}
          </p>

          <p className="text-xs sm:text-sm text-[#4c4546] leading-relaxed mb-6">
            {member.bio}
          </p>

          <div className="mb-6">
            <p className="text-[11px] font-bold text-[#7e7576] uppercase tracking-wider mb-2">
              Core Expertise
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {member.expertise.map((exp) => (
                <span
                  key={exp}
                  className="bg-[#f3f3f3] text-[#1b1b1b] text-xs font-semibold px-2.5 py-1 rounded-full border border-[#cfc4c5]"
                >
                  {exp}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="w-full bg-[#000000] hover:bg-[#0058be] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Connect with {member.name.split(' ')[0]}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                       5. PREBUILT SAAS OPTION DETAIL MODAL                  */
/* -------------------------------------------------------------------------- */

interface OptionModalProps {
  optionType: 'custom' | 'prebuilt' | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const OptionModal: React.FC<OptionModalProps> = ({
  optionType,
  onClose,
  onOpenConsultation
}) => {
  if (!optionType) return null;

  const isPrebuilt = optionType === 'prebuilt';

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#cfc4c5] shadow-2xl max-w-xl w-full overflow-hidden relative p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl ${isPrebuilt ? 'bg-[#0058be] text-white' : 'bg-black text-white'}`}>
              {isPrebuilt ? <Zap className="w-6 h-6" /> : <Layers className="w-6 h-6" />}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7e7576]">
                {isPrebuilt ? 'Flat Price Package' : 'Bespoke Design Scope'}
              </span>
              <h3 className="font-manrope text-2xl font-bold text-black">
                {isPrebuilt ? 'Brand Identity @ ₹50,000 / $600' : 'Custom Visual Design'}
              </h3>
            </div>
          </div>

          <p className="text-sm text-[#4c4546] leading-relaxed">
            {isPrebuilt
              ? 'Our complete Brand Identity package delivers your full logo suite, visual guidelines, typography, and marketing templates in 7-14 business days with zero hidden fees.'
              : 'Our custom design agency service provides end-to-end visual identity, bespoke graphic design, social media handling, and strategic brand consulting tailored to your unique market.'}
          </p>

          <div className="bg-[#f9f9f9] p-4 rounded-2xl border border-[#cfc4c5] space-y-3 text-xs">
            <p className="font-bold text-black uppercase tracking-wider text-[11px]">Included Specifications:</p>
            {isPrebuilt ? (
              <>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>Full Vector Logo Package (SVG, PNG, EPS, AI)</span>
                </div>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>Color Palette & Typography Brand Style Guide</span>
                </div>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>Stationery & Business Card Mockups</span>
                </div>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>Social Media Template Pack & Banners</span>
                </div>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>30 Days Post-Handover Revision Support Included</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>Dedicated Senior Creative Director & Design Team</span>
                </div>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>AI Generative Concepts & 3D Visual Assets</span>
                </div>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>Full Brand Design Systems & Custom Collateral</span>
                </div>
                <div className="flex items-center gap-2 text-[#1b1b1b]">
                  <ShieldCheck className="w-4 h-4 text-[#0058be]" />
                  <span>Comprehensive Social Media Content Management</span>
                </div>
              </>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="flex-1 bg-[#0058be] hover:bg-[#3B82F6] text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer"
            >
              Order {isPrebuilt ? 'Brand Package' : 'Custom Design'}
            </button>
            <button
              onClick={onClose}
              className="px-5 py-3.5 border border-[#cfc4c5] rounded-xl text-sm font-bold text-[#1b1b1b] hover:bg-[#f3f3f3] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
