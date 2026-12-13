import { useEffect, useState } from 'react';
import { ArrowRight, Video, X } from 'lucide-react';

export interface VideoModalPayload {
  title: string;
  subtitle: string;
  videoSrc: string;
  videoFallbacks?: string[];
  outcome: string;
  formatLabel: string;
}

interface VideoModalProps {
  video: VideoModalPayload | null;
  onClose: () => void;
  onBookSimilar: (styleLabel: string) => void;
}

export function VideoModal({ video, onClose, onBookSimilar }: VideoModalProps) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setSourceIndex(0);
    setVideoFailed(false);
  }, [video?.videoSrc]);

  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  const candidates =
    video.videoFallbacks && video.videoFallbacks.length > 0
      ? video.videoFallbacks
      : [video.videoSrc];
  const activeSrc = candidates[sourceIndex] ?? video.videoSrc;

  const handleVideoError = () => {
    if (sourceIndex + 1 < candidates.length) {
      setSourceIndex((prev) => prev + 1);
    } else {
      setVideoFailed(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-[#181815] border border-white/15 text-[#F4F4EF] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#B7D400] truncate">{video.subtitle}</p>
            <h3
              id="video-modal-title"
              className="font-display font-bold text-lg sm:text-xl text-[#F4F4EF] truncate"
            >
              {video.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-10 h-10 rounded-md inline-flex items-center justify-center text-[#F4F4EF]/75 hover:text-[#F4F4EF] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Stage */}
        <div className="p-4 sm:p-5 space-y-4">
          <div className="relative rounded-lg bg-[#0B0B09] border border-white/10 overflow-hidden flex items-center justify-center">
            {videoFailed ? (
              <div className="py-16 px-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-white/8 flex items-center justify-center mx-auto">
                  <Video className="w-5 h-5 text-[#B7D400]" />
                </div>
                <p className="text-sm font-medium text-[#F4F4EF]">
                  Video source loading from {activeSrc}
                </p>
                <p className="text-xs text-[#F4F4EF]/60 max-w-sm mx-auto">
                  Ensure the MP4 file is placed in <code className="text-[#B7D400]">public{video.videoSrc}</code> to stream playback with audio.
                </p>
              </div>
            ) : (
              <video
                key={activeSrc}
                src={activeSrc}
                controls
                autoPlay
                playsInline
                onError={handleVideoError}
                className="w-full max-h-[68vh] bg-black object-contain"
              />
            )}
          </div>

          {/* Outcome & Action Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="min-w-0">
              <p className="text-xs text-[#F4F4EF]/55">Measured Outcome</p>
              <p className="text-sm font-semibold text-[#F4F4EF]">{video.outcome}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                const label = `${video.formatLabel} (${video.title} style)`;
                onClose();
                onBookSimilar(label);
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
  );
}
