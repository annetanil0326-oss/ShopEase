import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductImage } from '../components/ProductImage';
import { RatingStars } from '../components/RatingStars';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { formatINR } from '../utils/format';

export function WishlistPage() {
  const { wishlist, toggleWishlist, moveWishlistToCart } = useStore();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />

      <div className="mt-4 pb-6 border-b border-neutral-200 flex items-baseline justify-between gap-4">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
          Wishlist
        </h1>
        <p className="text-sm text-neutral-600 tabular-nums">
          {items.length} {items.length === 1 ? 'item' : 'items'} saved
        </p>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto">
          <div className="w-14 h-14 mx-auto rounded-full bg-canvas-100 flex items-center justify-center text-neutral-500">
            <Heart className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-neutral-900">No saved items yet</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Tap the heart icon on any product to bookmark favourites here for later.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors"
          >
            <span>Explore catalog</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {items.map((product) => (
            <article key={product.id} className="flex flex-col h-full">
              <Link
                to={`/products/${product.slug}`}
                className="block aspect-[4/3] w-full overflow-hidden rounded-lg bg-canvas-100 group"
              >
                <ProductImage
                  src={product.images[0]}
                  alt={product.name}
                  title={product.name}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-[1.03]"
                />
              </Link>

              <div className="pt-3.5 flex flex-col flex-1">
                <p className="text-xs text-neutral-500">
                  {product.categoryLabel} · {product.brand}
                </p>
                <h2 className="mt-1 text-[15px] font-semibold text-neutral-900 line-clamp-1">
                  <Link
                    to={`/products/${product.slug}`}
                    className="hover:text-forest-900 transition-colors"
                  >
                    {product.name}
                  </Link>
                </h2>
                <div className="mt-1.5">
                  <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
                </div>
                <p className="mt-2.5 text-[15px] font-semibold text-neutral-900 tabular-nums">
                  {formatINR(product.price)}
                </p>

                <div className="mt-auto pt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveWishlistToCart(product.id)}
                    className="flex-1 h-10 px-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Move to cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="w-10 h-10 rounded-md border border-neutral-300 text-neutral-500 hover:text-red-700 hover:border-red-300 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
