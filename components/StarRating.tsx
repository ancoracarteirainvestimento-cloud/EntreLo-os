
import React from 'react';
import { Icons } from '../constants';

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
}

const StarRating: React.FC<StarRatingProps> = ({ rating, count, size = 'sm' }) => {
  const sizeClass = size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6';
  
  return (
    <div className="flex items-center gap-1">
      <Icons.Star className={`${sizeClass} text-amber-500`} />
      <span className={`font-semibold text-slate-800 ${size === 'lg' ? 'text-lg' : 'text-sm'}`}>
        {rating.toFixed(1)}
      </span>
      {count !== undefined && (
        <span className="text-xs text-slate-500">
          ({count})
        </span>
      )}
    </div>
  );
};

export default StarRating;
