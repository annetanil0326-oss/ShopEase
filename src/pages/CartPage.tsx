import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductImage } from '../components/ProductImage';
import { QuantityStepper } from '../components/QuantityStepper';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../utils/format';

export function CartPage() {
  const { cart, cartSubtotal, shippingFee, cartTotal, updateQuantity, removeFromCart } = useStore();

  const detailedItems = cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shopping Cart' }]} />

      <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
        Shopping cart
      </h1>

      {detailedItems.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto">
          <div className="w-14 h-14 mx-auto rounded-full bg-canvas-100 flex items-center justify-center text-neutral-500">
            <ShoppingBag className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-lg font-semibold text-neutral-900">Your cart is empty</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Explore our clothing, electronics, and home goods to add items to your bag.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors"
          >
            <span>Start shopping</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Item List */}
          <div className="lg:col-span-8">
            <div className="pb-4 mb-2 border-b border-neutral-200 text-sm text-neutral-600">
              {remainingForFreeShipping > 0 ? (
                <p>
                  Add <span className="font-semibold text-neutral-900 tabular-nums">{formatINR(remainingForFreeShipping)}</span> more to unlock free delivery across India.
                </p>
              ) : (
                <p className="font-medium text-forest-800">
                  Your order qualifies for free delivery across India.
                </p>
              )}
              <div className="mt-2.5 h-1.5 w-full rounded-full bg-canvas-200 overflow-hidden">
                <div
                  className="h-full bg-forest-900 transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <ul className="divide-y divide-neutral-200">
              {detailedItems.map((entry) => {
                const { product, quantity, selectedSize, selectedColor } = entry;
                const itemKey = `${product.id}-${selectedSize || 'na'}-${selectedColor || 'na'}`;
                const lineTotal = product.price * quantity;

                return (
                  <li key={itemKey} className="py-6 flex gap-4 sm:gap-6">
                    <Link
                      to={`/products/${product.slug}`}
                      className="w-24 sm:w-32 aspect-[4/3] rounded-lg overflow-hidden bg-canvas-100 shrink-0"
                    >
                      <ProductImage
                        src={product.images[0]}
                        alt={product.name}
                        title={product.name}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <Link
                            to={`/products/${product.slug}`}
                            className="text-base font-semibold text-neutral-900 hover:text-forest-900 transition-colors line-clamp-1"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-neutral-500">
                            {product.brand}
                            {selectedColor ? ` · ${selectedColor}` : ''}
                            {selectedSize ? ` · Size ${selectedSize}` : ''}
                          </p>
                        </div>

                        <p className="text-base font-semibold text-neutral-900 tabular-nums whitespace-nowrap">
                          {formatINR(lineTotal)}
                        </p>
                      </div>

                      <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-3">
                        <QuantityStepper
                          value={quantity}
                          min={1}
                          max={product.stockCount}
                          onChange={(next) =>
                            updateQuantity(product.id, next, selectedSize, selectedColor)
                          }
                          label={`Quantity for ${product.name}`}
                        />

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id, selectedSize, selectedColor)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-red-700 transition-colors cursor-pointer py-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4 rounded-lg bg-canvas-50 border border-neutral-200 p-6 lg:sticky lg:top-24">
            <h2 className="text-base font-semibold text-neutral-900">Order summary</h2>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-neutral-600">Subtotal</dt>
                <dd className="font-medium text-neutral-900 tabular-nums">
                  {formatINR(cartSubtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-neutral-600">Delivery</dt>
                <dd className="font-medium text-neutral-900 tabular-nums">
                  {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                </dd>
              </div>
              <div className="pt-3 border-t border-neutral-200 flex items-center justify-between text-base">
                <dt className="font-semibold text-neutral-900">Total</dt>
                <dd className="font-semibold text-neutral-900 tabular-nums">
                  {formatINR(cartTotal)}
                </dd>
              </div>
            </dl>
            <p className="mt-1 text-xs text-neutral-500">Inclusive of GST</p>

            <Link
              to="/checkout"
              className="mt-6 w-full h-11 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Proceed to checkout</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>

            <Link
              to="/products"
              className="mt-3 block text-center text-xs font-medium text-neutral-600 hover:text-forest-900 underline underline-offset-4 py-1"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
