import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/ProductSkeleton';
import { PRODUCTS } from '../data/products';
import { ProductCategory, SortOption } from '../types/store';
import { formatINR } from '../utils/format';

const CATEGORY_TABS: Array<{ value: 'all' | ProductCategory; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'home-goods', label: 'Home Goods' },
];

const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as 'all' | ProductCategory) || 'all';
  const validCategory = CATEGORY_TABS.some((t) => t.value === initialCategory)
    ? initialCategory
    : 'all';
  const initialQuery = searchParams.get('q') || '';

  const [category, setCategory] = useState<'all' | ProductCategory>(validCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isLoading, setIsLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync URL query params into local state when navigating from Header/Footer
  useEffect(() => {
    const paramCat = (searchParams.get('category') as 'all' | ProductCategory) || 'all';
    const nextCat = CATEGORY_TABS.some((t) => t.value === paramCat) ? paramCat : 'all';
    const nextQ = searchParams.get('q') || '';
    setCategory(nextCat);
    setSearchQuery(nextQ);
  }, [searchParams]);

  // Brief simulated skeleton transition for smooth UX when switching categories
  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, [category]);

  const handleCategoryChange = (next: 'all' | ProductCategory) => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('category');
    else params.set('category', next);
    setSearchParams(params, { replace: true });
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const params = new URLSearchParams(searchParams);
    if (!value.trim()) params.delete('q');
    else params.set('q', value);
    setSearchParams(params, { replace: true });
  };

  const resetFilters = () => {
    setCategory('all');
    setSearchQuery('');
    setMaxPrice(MAX_PRICE);
    setInStockOnly(false);
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (product.price > maxPrice) return false;
      if (inStockOnly && !product.inStock) return false;
      if (q) {
        const haystack =
          `${product.name} ${product.brand} ${product.categoryLabel} ${product.shortDescription}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
        break;
    }
    return sorted;
  }, [category, searchQuery, maxPrice, inStockOnly, sortBy]);

  const hasActiveFilters =
    category !== 'all' || searchQuery.trim() !== '' || maxPrice < MAX_PRICE || inStockOnly;

  const activeCategoryLabel =
    CATEGORY_TABS.find((t) => t.value === category)?.label || 'All Products';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: category === 'all' ? 'All Products' : activeCategoryLabel },
        ]}
      />

      <div className="mt-4 pb-6 border-b border-neutral-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
            {category === 'all' ? 'All products' : activeCategoryLabel}
          </h1>
          <p className="mt-1.5 text-sm text-neutral-600 tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} curated items
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Search products
            </label>
            <Search
              className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search products or brands…"
              className="w-full h-10 pl-9 pr-8 rounded-md border border-neutral-300 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-forest-900 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-800 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="catalog-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 pr-8 rounded-md border border-neutral-300 bg-white text-sm text-neutral-900 focus:border-forest-900 focus:outline-none flex-1 sm:flex-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="rating-desc">Top rated</option>
              <option value="name-asc">Name: A to Z</option>
            </select>

            <button
              type="button"
              onClick={() => setShowMobileFilters((prev) => !prev)}
              aria-expanded={showMobileFilters}
              className="lg:hidden h-10 px-3 inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white text-sm font-medium text-neutral-800 hover:bg-canvas-100 whitespace-nowrap cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category tabs & filters toolbar */}
      <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-neutral-100">
        <div
          role="tablist"
          aria-label="Filter by category"
          className="inline-flex items-center gap-1 p-1 bg-canvas-100 rounded-lg overflow-x-auto max-w-full"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(tab.value)}
                className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-forest-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className={`${
            showMobileFilters ? 'flex' : 'hidden lg:flex'
          } flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pt-2 lg:pt-0`}
        >
          <div className="flex items-center gap-3">
            <label
              htmlFor="price-range"
              className="text-xs font-medium text-neutral-700 whitespace-nowrap tabular-nums"
            >
              Max price: {formatINR(maxPrice)}
            </label>
            <input
              id="price-range"
              type="range"
              min={500}
              max={MAX_PRICE}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-36 accent-forest-900 cursor-pointer"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="w-4 h-4 rounded border-neutral-300 accent-forest-900"
            />
            <span>In stock only</span>
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-forest-900 hover:underline underline-offset-4 whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid / Loading / Empty states */}
      <div className="pt-8">
        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto">
            <h2 className="text-lg font-semibold text-neutral-900">No matching products found</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Try adjusting your search term, raising the maximum price, or browsing another category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-5 py-2.5 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
