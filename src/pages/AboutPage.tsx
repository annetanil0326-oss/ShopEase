import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductImage } from '../components/ProductImage';

const VALUES = [
  {
    title: '01. Honest Indian pricing',
    body: 'Every price listed across clothing, electronics, and home goods includes GST with no surprise service fees added at checkout.',
  },
  {
    title: '02. Materials built for daily life',
    body: 'From Karur handloom linen to BIS-certified chargers and high-fire Jaipur stoneware, we select goods meant to last years rather than seasons.',
  },
  {
    title: '03. Clutter-free shopping',
    body: 'No countdown popups, no spinning wheels, and no endless duplicate listings. Just 24 well-considered staples organized clearly.',
  },
];

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-tight">
            Fewer things, chosen with care.
          </h1>
          <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
            ShopEase started in Bengaluru with a straightforward idea: buying a breathable linen shirt, a reliable pair of headphones, or a well-made ceramic mug shouldn’t require wading through hundreds of near-identical pages.
          </p>
          <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
            We partner with independent weaving clusters, domestic audio designers, and family-run pottery studios across Tamil Nadu, Rajasthan, Gujarat, and Haryana to keep every essential grounded, useful, and fairly priced in ₹.
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors"
            >
              <span>Browse the collection</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-canvas-100">
            <ProductImage
              src="./src/assets/images/home_desk_lamp_1798775059757.jpg"
              alt="Matte forest green and brass swivel desk lamp illuminated on a stone desk"
              title="ShopEase Studio Design"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <section className="mt-16 pt-12 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {VALUES.map((item) => (
          <div key={item.title} className="space-y-2.5">
            <h2 className="text-base font-semibold text-neutral-900">{item.title}</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-16 p-8 sm:p-10 rounded-lg bg-canvas-50 border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-neutral-900">
            Have a question about sizing or delivery?
          </h2>
          <p className="mt-1.5 text-sm text-neutral-600">
            Our Bengaluru support desk replies Monday through Saturday, 9 AM to 6 PM IST.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          Contact us
        </Link>
      </section>
    </div>
  );
}
