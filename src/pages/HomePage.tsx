import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';
import { CATEGORIES, HERO_BANNER_IMAGE, getFeaturedProducts } from '../data/products';

const PROMISES = [
  {
    title: 'Free shipping over ₹999',
    description: 'Tracked doorstep delivery to 19,000+ Indian pincodes.',
  },
  {
    title: 'Cash on Delivery & UPI',
    description: 'Simple, transparent checkout with zero hidden charges.',
  },
  {
    title: '14-day easy exchanges',
    description: 'Quick pickup for clothing sizing or damaged transit items.',
  },
  {
    title: 'Inclusive GST pricing',
    description: 'Every rupee listed on the product card is what you pay.',
  },
];

export function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* 1. Split Editorial Hero */}
      <section className="bg-canvas-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[460px] lg:min-h-[540px] gap-8 lg:gap-12 py-10 lg:py-0">
            <div className="lg:col-span-5 flex flex-col justify-center lg:py-16">
              <p className="text-xs font-medium text-forest-800 mb-3">
                Curated for homes across India
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-neutral-900 leading-[1.08]">
                Everyday goods, thoughtfully chosen.
              </h1>
              <p className="mt-5 text-base text-neutral-600 leading-relaxed max-w-md">
                Breathable handloom clothing, reliable personal electronics, and calm stoneware essentials priced clearly in ₹.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Shop collection</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link
                  to="/products?category=home-goods"
                  className="px-2 py-3 text-sm font-medium text-neutral-800 hover:text-forest-900 underline underline-offset-8 transition-colors whitespace-nowrap"
                >
                  Explore home goods
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 flex items-stretch lg:py-8">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[440px] overflow-hidden rounded-lg bg-canvas-100">
                <ProductImage
                  src={HERO_BANNER_IMAGE}
                  alt="Folded deep green linen shirt, matte charcoal headphones, and white ceramic vase with eucalyptus on a stone table"
                  title="ShopEase Everyday Essentials"
                  eager
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-right scale-[1.06] origin-right"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
              Shop by category
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              Three focused departments built for daily durability.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-900 hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>View all 24 items</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-900 rounded-lg"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-canvas-100">
                <ProductImage
                  src={category.image}
                  alt={category.alt}
                  title={category.name}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-3.5 flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-forest-900 transition-colors">
                  {category.name}
                </h3>
                <span className="text-xs font-medium text-forest-800 whitespace-nowrap">
                  Browse
                </span>
              </div>
              <p className="mt-1 text-sm text-neutral-600 leading-relaxed">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Collection */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                Featured essentials
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Customer favourites across apparel, personal audio, and living spaces.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-900 hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>Shop full catalog</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 lg:gap-x-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Store Promises */}
      <section className="border-t border-neutral-200 bg-canvas-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROMISES.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h3 className="text-sm font-semibold text-neutral-900">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
