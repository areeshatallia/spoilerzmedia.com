import { useEffect, useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/agencyData';

interface PortfolioProps {
  onBookSimilar: (projectTitle: string) => void;
  onOpenVideo: (item: PortfolioItem) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'AI Ads',
  'Reels',
  'Posters/Design',
];

export function Portfolio({ onBookSimilar, onOpenVideo }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeKitItem, setActiveKitItem] = useState<PortfolioItem | null>(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});

  const visibleItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const handleCardClick = (item: PortfolioItem) => {
    if (item.isVideo && item.videoSrc) {
      onOpenVideo(item);
      return;
    }
    setActiveKitItem(item);
    setActiveSceneIndex(0);
  };

  const closeKitModal = () => {
    setActiveKitItem(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeKitModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-[#111111] text-[#F4F4EF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#B7D400] mb-2">
              Selected Reels, Ads &amp; Print Work
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F4EF] [text-wrap:balance]">
              Tap any sample to preview the storyboard
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white/6 rounded-lg self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#B7D400] text-[#111111]'
                      : 'text-[#F4F4EF]/75 hover:text-[#F4F4EF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 9-Item Responsive Grid — Tap-to-Play, zero heavy autoplay */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item) => {
            const showVideoThumb =
              item.isVideo && item.videoSrc && !failedThumbnails[item.id];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCardClick(item)}
                className="group text-left rounded-xl overflow-hidden border border-white/12 bg-[#191916] hover:border-[#B7D400]/70 transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7D400]"
              >
                {/* Poster / Lightweight Video Frame */}
                <div
                  className="relative aspect-[4/5] w-full p-5 flex flex-col justify-between overflow-hidden"
                  style={{ backgroundColor: item.palette.bg }}
                >
                  {showVideoThumb && (
                    <>
                      <video
                        src={`${item.videoSrc}#t=0.1`}
                        preload="metadata"
                        muted
                        playsInline
                        onError={() =>
                          setFailedThumbnails((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-75 transition-opacity duration-200 pointer-events-none"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/55 to-[#111111]/70"
                      />
                    </>
                  )}

                  {!showVideoThumb && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: `radial-gradient(circle at 80% 20%, ${item.palette.accent}33, transparent 55%)`,
                      }}
                    />
                  )}

                  {/* Top Unboxed Metadata */}
                  <div className="relative z-10 flex items-center justify-between gap-2 text-xs">
                    <span style={{ color: item.palette.ink }} className="opacity-80 truncate">
                      {item.category} · {item.duration}
                    </span>

                    {item.isVideo && (
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#B7D400] text-[#111111] group-hover:scale-105 transition-transform duration-150 shrink-0">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                    )}
                  </div>

                  {/* Editorial Poster Centerpiece */}
                  <div className="relative z-10 my-auto py-4">
                    <div
                      className="w-8 h-0.5 mb-3"
                      style={{ backgroundColor: item.palette.accent }}
                    />
                    <p
                      className="text-xs font-medium mb-1 opacity-80"
                      style={{ color: item.palette.ink }}
                    >
                      {item.client}
                    </p>
                    <h3
                      className="font-display font-bold text-xl leading-snug tracking-tight [text-wrap:balance]"
                      style={{ color: item.palette.ink }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Bottom Format & Tap Hint */}
                  <div className="relative z-10 pt-3 border-t border-current/15 flex items-center justify-between gap-2 text-xs">
                    <span
                      className="opacity-75 truncate"
                      style={{ color: item.palette.ink }}
                    >
                      {item.format}
                    </span>
                    <span
                      className="font-semibold shrink-0"
                      style={{ color: item.palette.accent }}
                    >
                      {item.isVideo ? 'Tap to Play' : 'View Kit'}
                    </span>
                  </div>
                </div>

                {/* Outcome Caption Bar */}
                <div className="p-4 bg-[#191916] border-t border-white/10">
                  <p className="text-xs text-[#F4F4EF]/60">{item.location}</p>
                  <p className="mt-1 text-sm font-medium text-[#F4F4EF] line-clamp-2">
                    {item.outcome}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Posters/Design Kit Storyboard Modal (unchanged for non-video items) */}
      {activeKitItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={closeKitModal}
        >
          <div
            className="w-full max-w-2xl rounded-xl bg-[#181815] border border-white/15 text-[#F4F4EF] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#B7D400]">
                  {activeKitItem.client} · {activeKitItem.location}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="font-display font-bold text-lg sm:text-xl text-[#F4F4EF]"
                >
                  {activeKitItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeKitModal}
                aria-label="Close preview"
                className="w-10 h-10 rounded-md inline-flex items-center justify-center text-[#F4F4EF]/75 hover:text-[#F4F4EF] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Storyboard Stage */}
            <div className="p-5 sm:p-6 space-y-5">
              <div className="rounded-lg bg-[#111111] border border-white/10 p-5 sm:p-6 min-h-[220px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#B7D400] tabular-nums">
                    {activeKitItem.scenes[activeSceneIndex].timecode}
                  </span>
                </div>

                <div className="my-5">
                  <p className="text-xs text-[#F4F4EF]/55 mb-1">
                    Deliverable Focus: {activeKitItem.scenes[activeSceneIndex].visualFocus}
                  </p>
                  <p className="font-display font-bold text-xl sm:text-2xl text-[#F4F4EF] [text-wrap:balance]">
                    {activeKitItem.scenes[activeSceneIndex].caption}
                  </p>
                </div>

                {/* Scene Stepper */}
                <div className="grid grid-cols-3 gap-2">
                  {activeKitItem.scenes.map((scene, idx) => (
                    <button
                      key={scene.timecode}
                      type="button"
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`text-left p-2.5 rounded-md border transition-colors cursor-pointer ${
                        idx === activeSceneIndex
                          ? 'bg-white/10 border-[#B7D400] text-[#F4F4EF]'
                          : 'bg-transparent border-white/10 text-[#F4F4EF]/60 hover:border-white/25'
                      }`}
                    >
                      <span className="block text-[11px] font-semibold tabular-nums">
                        {scene.timecode}
                      </span>
                      <span className="block text-xs truncate mt-0.5">
                        {scene.visualFocus}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Outcome & Action Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div>
                  <p className="text-xs text-[#F4F4EF]/55">Measured Outcome</p>
                  <p className="text-sm font-semibold text-[#F4F4EF]">{activeKitItem.outcome}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const title = `${activeKitItem.format} (${activeKitItem.title} style)`;
                    closeKitModal();
                    onBookSimilar(title);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#B7D400] text-[#111111] rounded-md hover:bg-[#CBEB00] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Book Similar Style</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
