import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Product } from '../types/store';
import { formatINR, getDiscountPercent } from '../utils/format';
import { ProductImage } from './ProductImage';
import { RatingStars } from './RatingStars';

interface ProductCardProps {
  product: Product;
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="group flex flex-col h-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-canvas-100">
        <Link
          to={`/products/${product.slug}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900 rounded-lg"
          aria-label={`View ${product.name}`}
        >
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            title={product.name}
            eager={eager}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            saved
              ? 'bg-forest-900 text-white'
              : 'bg-white/95 text-neutral-700 hover:text-forest-900 hover:bg-white shadow-sm'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.75} aria-hidden="true" />
        </button>

        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 bg-white/95 text-neutral-900 text-[11px] font-medium px-2.5 py-1 rounded">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 pt-3.5">
        <div className="flex items-center gap-1.5 text-xs text-neutral-500">
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.brand}</span>
        </div>

        <h3 className="mt-1 text-[15px] font-semibold text-neutral-900 leading-snug line-clamp-1">
          <Link
            to={`/products/${product.slug}`}
            className="hover:text-forest-900 transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-1.5">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-[15px] font-semibold text-neutral-900 tabular-nums whitespace-nowrap">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-neutral-400 line-through tabular-nums whitespace-nowrap">
                {formatINR(product.originalPrice)}
              </span>
            )}
            {discount && (
              <span className="text-xs font-medium text-forest-800 whitespace-nowrap">
                {discount}% off
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1)}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-forest-900 bg-forest-50 hover:bg-forest-900 hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
