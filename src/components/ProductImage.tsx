import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  containerClassName?: string;
  eager?: boolean;
  objectPosition?: string;
}

export function ProductImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
  eager = false,
  objectPosition,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-canvas-100 text-neutral-500 p-4 text-center ${containerClassName}`}
      >
        <Package className="w-8 h-8 text-forest-700/60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium text-neutral-600 line-clamp-2 max-w-[180px]">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-canvas-100 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={objectPosition ? { objectPosition } : undefined}
        className={`${className} transition-transform duration-300 ease-out`}
      />
    </div>
  );
}
