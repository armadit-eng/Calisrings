import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  EXERCISE_VISUAL_MAP,
  EXTRA_POSE_IMAGES,
  ExerciseVisualKey,
} from '../data/ringIllustrations';

interface ExercisePoseThumbnailProps {
  exerciseId: string;
  exerciseName: string;
  variant?: 'thumbnail' | 'full';
}

export const ExercisePoseThumbnail: React.FC<ExercisePoseThumbnailProps> = ({
  exerciseId,
  exerciseName,
  variant = 'thumbnail',
}) => {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const key: ExerciseVisualKey = EXERCISE_VISUAL_MAP[exerciseId] ?? 'support-rto';
  const media = EXTRA_POSE_IMAGES[key];

  useEffect(() => {
    setVideoFailed(false);
    setImgFailed(false);
    setIsPlaying(true);
  }, [exerciseId, media.src, media.videoSrc, media.gifSrc]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isPlaying && el.paused) {
      void el.play().catch(() => {});
    } else if (!isPlaying && !el.paused) {
      el.pause();
    }
  }, [isPlaying, media.videoSrc]);

  const fitClass = variant === 'full' ? 'object-contain' : 'object-cover';
  const hasVideo = Boolean(media.videoSrc) && !videoFailed;
  const activeImgSrc = media.gifSrc || media.src;
  const isGif =
    Boolean(media.gifSrc) || activeImgSrc.toLowerCase().endsWith('.gif');

  if (hasVideo && media.videoSrc) {
    return (
      <div className="relative w-full h-full">
        <video
          ref={videoRef}
          key={media.videoSrc}
          src={media.videoSrc}
          poster={media.src}
          autoPlay
          loop
          muted
          playsInline
          preload={variant === 'full' ? 'auto' : 'metadata'}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setVideoFailed(true)}
          aria-label={media.alt || exerciseName}
          className={`w-full h-full ${fitClass}`}
        />
        {variant === 'thumbnail' ? (
          <span className="absolute bottom-1 right-1 bg-[#141413]/85 text-[#C4F500] px-1 py-0.5 font-mono text-[8px] font-bold leading-none pointer-events-none">
            VIDEO
          </span>
        ) : (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span className="bg-white/95 border border-[#E2E2DC] px-2.5 py-1 font-mono text-[10px] font-bold text-[#0F766E]">
              ANIMASI GERAKAN · LOOP
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="pointer-events-auto bg-[#141413] text-[#C4F500] px-2.5 py-1.5 font-mono text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  JEDA VIDEO
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  PUTAR VIDEO
                </>
              )}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (!imgFailed) {
    return (
      <div className="relative w-full h-full">
        <img
          src={activeImgSrc}
          alt={media.alt || exerciseName}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full ${fitClass}`}
        />
        {isGif && variant === 'thumbnail' && (
          <span className="absolute bottom-1 right-1 bg-[#141413]/85 text-[#C4F500] px-1 py-0.5 font-mono text-[8px] font-bold leading-none pointer-events-none">
            GIF
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#E3E3E1] flex items-center justify-center p-1.5 text-center">
      <span className="font-mono text-[9px] font-bold text-[#141413] leading-tight">
        {exerciseName}
      </span>
    </div>
  );
};
