import { useEffect, useState } from 'react';
import { Heart, ShieldCheck, ShoppingBag, Truck, RotateCcw } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';
import { QuantityStepper } from '../components/QuantityStepper';
import { RatingStars } from '../components/RatingStars';
import { useStore } from '../context/StoreContext';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { formatINR, getDiscountPercent } from '../utils/format';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    setSelectedColor(product?.colors?.[0]);
    setSelectedSize(product?.sizes?.[0]);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-neutral-900">
          Product not found
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          The item you are looking for may have been moved or is no longer available.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            to="/products"
            className="px-5 py-2.5 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors"
          >
            Browse all products
          </Link>
          <Link
            to="/"
            className="px-4 py-2.5 text-sm font-medium text-neutral-700 hover:text-forest-900 underline underline-offset-4"
          >
            Go home
          </Link>
        </div>
      </div>
    );
  }

  const saved = isInWishlist(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const related = getRelatedProducts(product, 4);

  const handleAdd = () => {
    addToCart(product.id, quantity, {
      color: selectedColor,
      size: selectedSize,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: product.categoryLabel, to: `/products?category=${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Image Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-canvas-100">
            <ProductImage
              src={product.images[activeImage] || product.images[0]}
              alt={`${product.name} — view ${activeImage + 1}`}
              title={product.name}
              eager
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  aria-current={activeImage === idx}
                  className={`w-24 aspect-[4/3] rounded-md overflow-hidden border-2 transition-colors shrink-0 cursor-pointer ${
                    activeImage === idx ? 'border-forest-900' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <ProductImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    title={product.name}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span>{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.categoryLabel}</span>
          </div>

          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 leading-tight">
            {product.name}
          </h1>

          <div className="mt-3">
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-neutral-900 tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-base text-neutral-400 line-through tabular-nums">
                {formatINR(product.originalPrice)}
              </span>
            )}
            {discount && (
              <span className="text-sm font-medium text-forest-800">{discount}% off</span>
            )}
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            Inclusive of all taxes · {product.inStock ? `In stock (${product.stockCount} available)` : 'Out of stock'}
          </p>

          <p className="mt-5 text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
            {product.description}
          </p>

          {/* Color variant */}
          {product.colors && product.colors.length > 0 && (
            <fieldset className="mt-6">
              <legend className="text-xs font-semibold text-neutral-900 mb-2">
                Colour: <span className="font-normal text-neutral-600">{selectedColor}</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = selectedColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'border-forest-900 bg-forest-50 text-forest-900'
                          : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* Size variant */}
          {product.sizes && product.sizes.length > 0 && (
            <fieldset className="mt-5">
              <legend className="text-xs font-semibold text-neutral-900 mb-2">
                Size: <span className="font-normal text-neutral-600">{selectedSize}</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={active}
                      className={`min-w-[44px] h-10 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'border-forest-900 bg-forest-900 text-white'
                          : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-500'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* Quantity & Actions */}
          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <QuantityStepper
              value={quantity}
              min={1}
              max={product.stockCount}
              onChange={setQuantity}
              label="Quantity"
            />

            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className="flex-1 h-11 px-6 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Add to cart</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`h-11 w-full sm:w-11 inline-flex items-center justify-center gap-2 rounded-md border text-sm font-medium transition-colors cursor-pointer ${
                saved
                  ? 'border-forest-900 bg-forest-50 text-forest-900'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.75} aria-hidden="true" />
              <span className="sm:hidden">{saved ? 'Saved in wishlist' : 'Save to wishlist'}</span>
            </button>
          </div>

          {/* Delivery & assurance notes */}
          <div className="mt-7 pt-6 border-t border-neutral-200 space-y-3 text-sm text-neutral-600">
            <div className="flex items-start gap-3">
              <Truck className="w-4 h-4 text-forest-800 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{product.deliveryNote}</span>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="w-4 h-4 text-forest-800 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>14-day hassle-free exchange on unused items.</span>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-forest-800 mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Cash on Delivery and simulated UPI checkout supported.</span>
            </div>
          </div>

          {/* Specifications */}
          <div className="mt-8 pt-6 border-t border-neutral-200">
            <h2 className="text-sm font-semibold text-neutral-900 mb-3">Specifications</h2>
            <dl className="divide-y divide-neutral-100 text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-neutral-500">{spec.label}</dt>
                  <dd className="text-neutral-900 font-medium text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-neutral-200">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900">
              You may also like
            </h2>
            <Link
              to={`/products?category=${product.category}`}
              className="text-sm font-medium text-forest-900 hover:underline underline-offset-4 whitespace-nowrap"
            >
              View all {product.categoryLabel.toLowerCase()}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
