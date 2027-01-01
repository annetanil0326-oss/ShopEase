import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="text-sm font-semibold text-forest-800 tabular-nums">404</p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
        The link you followed may be broken or the page has been moved. Head back home or browse our full catalog.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors"
        >
          Back to home
        </Link>
        <Link
          to="/products"
          className="px-4 py-3 text-sm font-medium text-neutral-800 hover:text-forest-900 underline underline-offset-4"
        >
          Shop all products
        </Link>
      </div>
    </div>
  );
}
