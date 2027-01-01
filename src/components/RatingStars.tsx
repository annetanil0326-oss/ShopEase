import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
}

export function RatingStars({ rating, reviewCount, size = 'sm' }: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4;
  const iconClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div
      className="inline-flex items-center gap-1.5"
      aria-label={`Rated ${rating.toFixed(1)} out of 5${reviewCount !== undefined ? ` based on ${reviewCount} reviews` : ''}`}
    >
      <div className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((index) => {
          const filled = index <= fullStars || (index === fullStars + 1 && hasHalf);
          return (
            <Star
              key={index}
              className={`${iconClass} ${
                filled
                  ? 'fill-forest-700 text-forest-700'
                  : 'fill-transparent text-neutral-300'
              }`}
              strokeWidth={1.75}
            />
          );
        })}
      </div>
      <span className={`${size === 'md' ? 'text-sm' : 'text-xs'} font-medium text-neutral-800 tabular-nums`}>
        {rating.toFixed(1)}
      </span>
      {reviewCount !== undefined && (
        <span className={`${size === 'md' ? 'text-sm' : 'text-xs'} text-neutral-500 tabular-nums`}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
