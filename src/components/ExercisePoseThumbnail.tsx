import React, { useState } from 'react';
import {
  EXERCISE_VISUAL_MAP,
  EXTRA_POSE_IMAGES,
  ExerciseVisualKey,
} from '../data/ringIllustrations';

interface ExercisePoseThumbnailProps {
  exerciseId: string;
  exerciseName: string;
}

export const ExercisePoseThumbnail: React.FC<ExercisePoseThumbnailProps> = ({
  exerciseId,
  exerciseName,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const key: ExerciseVisualKey = EXERCISE_VISUAL_MAP[exerciseId] ?? 'support-rto';
  const photo = EXTRA_POSE_IMAGES[key];

  if (!imgFailed) {
    return (
      <img
        src={photo.src}
        alt={photo.alt || exerciseName}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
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
