import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  HERO_REEL_FRAMES,
  buildWhatsAppUrl,
  type HeroReelFrame,
} from '../data/agencyData';

interface HeroProps {
  onGetQuote: () => void;
  onExplorePortfolio: () => void;
  onOpenReelModal: (frame: HeroReelFrame) => void;
}

export function Hero({
  onGetQuote,
  onExplorePortfolio,
  onOpenReelModal,
}: HeroProps) {
  const [activeFrame, setActiveFrame] = useState(0);
  const [isLooping, setIsLooping] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [sourceIdxMap, setSourceIdxMap] = useState<Record<string, number>>({});
  const [videoFailedMap, setVideoFailedMap] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const currentFrame = HERO_REEL_FRAMES[activeFrame];
  const currentSourceIndex = sourceIdxMap[currentFrame.id] ?? 0;
  const activeVideoSrc = currentFrame.videoFallbacks[currentSourceIndex];
  const hasVideoError = Boolean(videoFailedMap[currentFrame.id]);

  // Slide progression timer synced with isLooping
  useEffect(() => {
    if (!isLooping) return;
    const timer = window.setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % HERO_REEL_FRAMES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isLooping]);

  // Sync actual <video> play/pause and mute state with Pause Reel / Play Reel
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || hasVideoError) return;

    vid.muted = isMuted;
    if (isLooping) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isLooping, isMuted, activeFrame, activeVideoSrc, hasVideoError]);

  const handleVideoError = () => {
    const nextIdx = currentSourceIndex + 1;
    if (nextIdx < currentFrame.videoFallbacks.length) {
      setSourceIdxMap((prev) => ({
        ...prev,
        [currentFrame.id]: nextIdx,
      }));
    } else {
      setVideoFailedMap((prev) => ({
        ...prev,
        [currentFrame.id]: true,
      }));
    }
  };

  const openActiveReelModal = () => {
    setIsLooping(false);
    setIsMuted(true);
    onOpenReelModal({
      ...currentFrame,
      videoSrc: activeVideoSrc,
    });
  };

  return (
    <section
      id="top"
      className="bg-[#111111] text-[#F4F4EF] pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy & Conversion Zone */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B7D400] mb-4">
                One-Window Solution Creative Agency Based in Islamabad, Working Globally.
              </p>

              <h1 className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.08] tracking-tight text-[#F4F4EF] [text-wrap:balance] max-w-2xl">
                Spoil the trends. Set the next one.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#F4F4EF]/80 leading-relaxed max-w-xl">
                Video production, AI commercial ads, reels, design, printing, and web development—built under one roof for ambitious brands, startups, and businesses worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onGetQuote}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7D400]"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    'Hi The Spoilers Media, I want a quote for video / AI ads / branding for my business.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F4F4EF] border border-white/25 rounded-md hover:border-[#B7D400] hover:text-[#B7D400] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7D400]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#F4F4EF]/70">
              <span>Headquartered in Islamabad · Working Globally</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>48h Turnaround · Built for Scale</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="text-[#F4F4EF] underline underline-offset-4 decoration-[#B7D400]/70 hover:text-[#B7D400] transition-colors cursor-pointer"
              >
                Watch sample reels
              </button>
            </div>
          </div>

          {/* Right Focal Anchor: Live Looping 4-Slide Reel Showcase Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-xl bg-[#1A1A17] border border-white/12 p-5 sm:p-6 flex flex-col justify-between min-h-[380px] lg:h-full relative overflow-hidden">
              {/* Background Looping Reel Video */}
              {!hasVideoError && (
                <video
                  ref={videoRef}
                  key={activeVideoSrc}
                  src={activeVideoSrc}
                  preload="metadata"
                  autoPlay={isLooping}
                  muted={isMuted}
                  loop
                  playsInline
                  onError={handleVideoError}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              )}

              {/* Dark Contrast Scrim over Video */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/65 to-[#111111]/75"
              />
              {hasVideoError && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 82% 18%, rgba(183, 212, 0, 0.28), transparent 48%), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 40px 40px, 40px 40px',
                  }}
                />
              )}

              {/* Top Showreel Control Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#B7D400] tracking-wide truncate">
                  {currentFrame.label}
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#F4F4EF]/85 bg-black/50 hover:bg-black/75 border border-white/15 transition-colors cursor-pointer"
                    aria-label={isMuted ? 'Unmute reel audio' : 'Mute reel audio'}
                    title={isMuted ? 'Unmute audio' : 'Mute audio'}
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5 text-[#F4F4EF]" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[#B7D400]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={openActiveReelModal}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#F4F4EF]/85 bg-black/50 hover:bg-black/75 border border-white/15 transition-colors cursor-pointer"
                    aria-label="Expand reel in modal player"
                    title="Expand video player"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-[#F4F4EF]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsLooping((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#F4F4EF] bg-black/60 hover:bg-black/80 border border-white/15 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    aria-label={isLooping ? 'Pause reel and progression' : 'Play reel and progression'}
                  >
                    {isLooping ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#B7D400]" />
                        <span>Pause Reel</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#B7D400]" />
                        <span>Play Reel</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Center Frame Stage (click to watch with audio in modal) */}
              <button
                type="button"
                onClick={openActiveReelModal}
                className="relative z-10 my-8 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7D400] rounded-lg"
                aria-label={`Open ${currentFrame.title} in video player`}
              >
                <div className="text-xs text-[#F4F4EF]/75 mb-2">
                  {currentFrame.location}
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-[1.75rem] leading-tight text-[#F4F4EF] group-hover:text-[#B7D400] transition-colors [text-wrap:balance]">
                  {currentFrame.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#F4F4EF]/85 leading-relaxed">
                  {currentFrame.headline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B7D400]">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch with audio</span>
                </span>
              </button>

              {/* Bottom Timeline Selector (01 - 04) */}
              <div className="relative z-10 space-y-3">
                <div className="text-xs text-[#F4F4EF]/75">{currentFrame.specs}</div>

                <div className="grid grid-cols-4 gap-2 pt-1">
                  {HERO_REEL_FRAMES.map((frame, index) => {
                    const isActive = index === activeFrame;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => {
                          setActiveFrame(index);
                        }}
                        aria-label={`Preview reel frame ${index + 1}: ${frame.title}`}
                        className="group text-left py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B7D400]"
                      >
                        <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                          {isActive ? (
                            <div
                              key={`${frame.id}-${isLooping ? 'play' : 'paused'}`}
                              className={`h-full bg-[#B7D400] ${
                                isLooping ? 'animate-reel-progress' : 'w-full'
                              }`}
                            />
                          ) : (
                            <div className="h-full w-0 group-hover:w-full bg-white/45 transition-all duration-200" />
                          )}
                        </div>
                        <span
                          className={`mt-1.5 block text-[11px] tabular-nums truncate ${
                            isActive ? 'text-[#B7D400] font-semibold' : 'text-[#F4F4EF]/60'
                          }`}
                        >
                          0{index + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#F4F4EF]/55">Reach</p>
            <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#F4F4EF]">
              Headquartered in Islamabad · Working Globally
            </p>
          </div>
          <div>
            <p className="text-xs text-[#F4F4EF]/55">Velocity</p>
            <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#F4F4EF] tabular-nums">
              48h Turnaround · Built for Scale
            </p>
          </div>
          <div>
            <p className="text-xs text-[#F4F4EF]/55">Capabilities</p>
            <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#F4F4EF]">
              Video, AI Ads, Print &amp; Web
            </p>
          </div>
          <div>
            <p className="text-xs text-[#F4F4EF]/55">Engagement</p>
            <p className="mt-1 font-display font-semibold text-base sm:text-lg text-[#F4F4EF]">
              Custom-Scoped Global Quotes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
