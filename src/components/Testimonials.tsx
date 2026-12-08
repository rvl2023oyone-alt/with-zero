import React, { useState, useRef, useEffect } from 'react';
import { Star, Video, BadgeCheck, Play, Pause } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';
import { Testimonial } from '../types';

interface TestimonialsProps {
  onSelectTestimonial?: (testimonial: Testimonial) => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onSelectTestimonial }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoNode = videoRef.current;
    if (!videoNode) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Pause the video if it is currently playing and moves out of the viewport view
          if (!entry.isIntersecting && !videoNode.paused) {
            videoNode.pause();
            setIsPlaying(false);
          }
        });
      },
      {
        threshold: 0.25, // Pauses when less than 25% of the video element is visible on screen
      }
    );

    observer.observe(videoNode);

    return () => {
      observer.unobserve(videoNode);
    };
  }, []);

  const handleTogglePlay = () => {
    if (videoError) {
      setVideoError(false);
      if (videoRef.current) {
        videoRef.current.load();
      }
    }

    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.error("Playback error:", err);
          setIsPlaying(false);
        });
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleRetryVideo = () => {
    setVideoError(false);
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <section className="py-20 bg-[#f9f9f9] border-b border-[#e2e2e2]" id="about">
      <div className="max-w-[1280px] mx-auto px-4 text-center">
        {/* Section Header */}
        <span className="bg-[#f3f4f6] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#4c4546] border border-[#cfc4c5]/40 inline-block mb-3">
          CLIENT VIDEO TESTIMONIAL
        </span>
        <h2 className="font-manrope text-3xl md:text-5xl font-semibold text-[#000000] mb-8">
          Happy Client Testimonial
        </h2>

        {/* Featured Video Card */}
        <div className="max-w-md mx-auto bg-white rounded-3xl border border-[#cfc4c5] p-6 shadow-xl relative overflow-hidden text-center">
          <div className="w-full aspect-[9/16] bg-black rounded-2xl overflow-hidden relative shadow-md border border-gray-800 mx-auto mb-6 group">
            {videoError ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white text-center bg-gray-900">
                <Video className="w-12 h-12 text-blue-400 mb-3" />
                <p className="text-sm font-semibold">Click to play client video review</p>
                <button
                  type="button"
                  onClick={handleRetryVideo}
                  className="mt-4 bg-[#0058be] hover:bg-blue-600 text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-md cursor-pointer flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Play Video Now</span>
                </button>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  playsInline
                  loop
                  controls
                  preload="metadata"
                  poster="/portfolio/protirodh/banner1.jpg"
                  className="w-full h-full object-cover relative z-10"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => {
                    console.warn("Video load initial notice, enabling retry mode.");
                  }}
                >
                  <source src="/testimonial-video.mp4" type="video/mp4" />
                  <source src="/api/testimonial-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Big Center Play/Pause Button Overlay (Visible when paused) */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="absolute inset-0 z-20 w-full h-full flex items-center justify-center bg-black/30 hover:bg-black/10 transition-all cursor-pointer group-hover:scale-100"
                    aria-label="Play Testimonial Video"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#0058be] hover:bg-blue-600 text-white flex items-center justify-center shadow-2xl border-2 border-white/50 transform hover:scale-110 transition-all">
                      <Play className="w-8 h-8 fill-white ml-1 text-white" />
                    </div>
                  </button>
                )}

                {/* Top Badge Overlay */}
                <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between text-white pointer-events-none">
                  <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[11px] font-bold shadow-md">
                    <Video className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                    <span>CLIENT REVIEW</span>
                  </div>
                  <span className="bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-yellow-400 flex items-center gap-1 border border-white/20 shadow-md">
                    <Star className="w-3 h-3 fill-yellow-400" /> 5.0
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Client Details */}
          <div className="flex flex-col items-center justify-center space-y-1">
            <div className="flex items-center gap-1.5 justify-center">
              <h3 className="font-manrope font-extrabold text-2xl text-black">
                Tamim Iqbal
              </h3>
              <BadgeCheck className="w-6 h-6 text-[#0058be]" />
            </div>
            <p className="text-sm font-bold text-[#0058be] uppercase tracking-wider">
              CTO & CFO • <span className="text-black">Mishawash X</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};





