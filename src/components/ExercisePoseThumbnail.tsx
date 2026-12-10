import React, { useEffect, useState } from 'react';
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

  const key: ExerciseVisualKey = EXERCISE_VISUAL_MAP[exerciseId] ?? 'support-rto';
  const media = EXTRA_POSE_IMAGES[key];

  useEffect(() => {
    setVideoFailed(false);
    setImgFailed(false);
  }, [exerciseId, media.src, media.videoSrc, media.gifSrc]);

  const fitClass = variant === 'full' ? 'object-contain' : 'object-cover';
  const hasVideo = Boolean(media.videoSrc) && !videoFailed;
  const activeImgSrc = media.gifSrc || media.src;
  const isGif =
    Boolean(media.gifSrc) || activeImgSrc.toLowerCase().endsWith('.gif');

  if (hasVideo && media.videoSrc) {
    return (
      <div className="relative w-full h-full">
        <video
          src={media.videoSrc}
          poster={media.src}
          autoPlay
          loop
          muted
          playsInline
          preload={variant === 'full' ? 'auto' : 'metadata'}
          onError={() => setVideoFailed(true)}
          aria-label={media.alt || exerciseName}
          className={`w-full h-full ${fitClass}`}
        />
        {variant === 'thumbnail' && (
          <span className="absolute bottom-1 right-1 bg-[#141413]/85 text-[#C4F500] px-1 py-0.5 font-mono text-[8px] font-bold leading-none pointer-events-none">
            VIDEO
          </span>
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
