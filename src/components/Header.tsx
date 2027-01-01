import { useState, useEffect, FormEvent } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Shop', to: '/products' },
  { label: 'Clothing', to: '/products?category=clothing' },
  { label: 'Electronics', to: '/products?category=electronics' },
  { label: 'Home Goods', to: '/products?category=home-goods' },
];

export function Header() {
  const { cartCount, wishlistCount } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleMobileSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = mobileSearch.trim();
    setMenuOpen(false);
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-forest-900 whitespace-nowrap shrink-0"
        >
          ShopEase
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
        >
          {NAV_LINKS.map((link) => {
            const isCategoryMatch =
              link.to.includes('?category=') &&
              `${location.pathname}${location.search}` === link.to;
            const isAllShop =
              link.to === '/products' &&
              location.pathname === '/products' &&
              !location.search.includes('category=');

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={`whitespace-nowrap shrink-0 py-1 underline-offset-8 transition-colors hover:text-forest-900 hover:underline ${
                  isCategoryMatch || isAllShop ? 'text-forest-900 underline' : ''
                }`}
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Wishlist & Cart primary action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-md text-neutral-700 hover:text-forest-900 hover:bg-canvas-100 transition-colors shrink-0"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-forest-900 text-white text-[10px] font-semibold inline-flex items-center justify-center tabular-nums leading-none">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart (${cartCount} items)`}
            className="inline-flex items-center gap-2 h-10 px-3.5 sm:px-4 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="tabular-nums font-semibold" aria-hidden="true">
              ({cartCount})
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-neutral-700 hover:bg-canvas-100 transition-colors shrink-0 cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-neutral-200 bg-white px-4 pt-4 pb-6 space-y-4"
        >
          <form onSubmit={handleMobileSearch} role="search" className="relative">
            <label htmlFor="mobile-header-search" className="sr-only">
              Search products
            </label>
            <Search
              className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="mobile-header-search"
              type="search"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Search clothing, electronics, home…"
              className="w-full h-11 pl-10 pr-4 rounded-md border border-neutral-300 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-forest-900 focus:outline-none"
            />
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-neutral-100">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="py-3 text-base font-medium text-neutral-800 hover:text-forest-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/about"
              className="py-3 text-base font-medium text-neutral-800 hover:text-forest-900 transition-colors"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="py-3 text-base font-medium text-neutral-800 hover:text-forest-900 transition-colors"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
