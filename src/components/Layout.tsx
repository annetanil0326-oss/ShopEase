import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { ToastContainer } from './Toast';

export function Layout() {
  const location = useLocation();
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.search]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-forest-900 focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {bannerVisible && (
        <div className="bg-forest-900 text-white h-9 px-4 flex items-center justify-center relative text-xs font-medium">
          <p className="truncate pr-7">
            Free delivery across India on orders over ₹999 · Cash on Delivery available
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <Header />

      <main id="main-content" className="flex-1 w-full">
        <Outlet />
      </main>

      <Footer />
      <ToastContainer />
    </div>
  );
}
