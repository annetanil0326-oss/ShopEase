import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-canvas-50 text-neutral-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display text-xl font-semibold tracking-tight text-forest-900 inline-block"
            >
              ShopEase
            </Link>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-xs">
              Thoughtful clothing, everyday electronics, and calm home essentials curated for homes across India.
            </p>
            <p className="text-xs text-neutral-500">
              All prices inclusive of GST · INR (₹)
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-900 mb-3">Shop</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/products" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?category=clothing" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  Clothing
                </Link>
              </li>
              <li>
                <Link to="/products?category=electronics" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/products?category=home-goods" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  Home Goods
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-900 mb-3">Account &amp; Store</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/cart" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  About ShopEase
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-600 hover:text-forest-900 transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-900 mb-3">Delivery &amp; Payments</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Free shipping across India on orders over ₹999. Demo checkout supports Cash on Delivery and simulated UPI.
            </p>
            <p className="mt-3 text-xs text-neutral-500">
              Bengaluru, Karnataka · Mon–Sat, 9 AM–6 PM IST
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} ShopEase. Demo storefront built for showcasing.</p>
          <p>No real payments or card details are collected.</p>
        </div>
      </div>
    </footer>
  );
}
