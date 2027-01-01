import { CheckCircle2, Printer, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductImage } from '../components/ProductImage';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function OrderConfirmationPage() {
  const { lastOrder } = useStore();

  if (!lastOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-neutral-900">
          No recent order found
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Complete a demo checkout to view your order confirmation receipt here.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors"
        >
          <span>Continue shopping</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center pb-8 border-b border-neutral-200">
        <div className="w-12 h-12 mx-auto rounded-full bg-forest-50 text-forest-900 flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
          Order confirmed
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Thank you, <span className="font-medium text-neutral-900">{lastOrder.address.fullName}</span>. Your demo order{' '}
          <span className="font-semibold text-neutral-900 tabular-nums">#{lastOrder.orderId}</span> has been recorded.
        </p>
        <p className="mt-1 text-xs text-neutral-500">
          Estimated delivery by {lastOrder.estimatedDelivery} · No real charge was made
        </p>
      </div>

      {/* Receipt Metadata */}
      <div className="py-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-b border-neutral-200 text-sm">
        <div>
          <h2 className="text-xs font-semibold text-neutral-500 mb-2">Delivery address</h2>
          <p className="font-medium text-neutral-900">{lastOrder.address.fullName}</p>
          <p className="text-neutral-600 mt-0.5">{lastOrder.address.street}</p>
          {lastOrder.address.apartment && (
            <p className="text-neutral-600">{lastOrder.address.apartment}</p>
          )}
          <p className="text-neutral-600">
            {lastOrder.address.city}, {lastOrder.address.state} — {lastOrder.address.pincode}
          </p>
          <p className="text-neutral-600 mt-1 tabular-nums">Phone: +91 {lastOrder.address.phone}</p>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-neutral-500 mb-2">Payment &amp; contact</h2>
          <p className="font-medium text-neutral-900">
            {lastOrder.paymentMethod === 'cod'
              ? 'Cash on Delivery (COD)'
              : 'Simulated UPI Payment (Demo)'}
          </p>
          {lastOrder.upiId && (
            <p className="text-neutral-600 mt-0.5">UPI handle: {lastOrder.upiId}</p>
          )}
          <p className="text-neutral-600 mt-1">Receipt email: {lastOrder.address.email}</p>
          <p className="text-neutral-500 text-xs mt-1">
            Order date: {new Date(lastOrder.placedAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="py-8 border-b border-neutral-200">
        <h2 className="text-sm font-semibold text-neutral-900 mb-4">Items ordered</h2>
        <ul className="divide-y divide-neutral-100">
          {lastOrder.items.map((item, idx) => (
            <li key={`${item.productId}-${idx}`} className="py-3.5 flex items-center gap-4">
              <div className="w-16 aspect-[4/3] rounded overflow-hidden bg-canvas-100 shrink-0">
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  title={item.name}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 line-clamp-1">{item.name}</p>
                <p className="text-xs text-neutral-500">
                  Qty {item.quantity}
                  {item.selectedSize ? ` · Size ${item.selectedSize}` : ''}
                  {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                </p>
              </div>
              <p className="text-sm font-medium text-neutral-900 tabular-nums whitespace-nowrap">
                {formatINR(item.price * item.quantity)}
              </p>
            </li>
          ))}
        </ul>

        <dl className="mt-6 pt-4 border-t border-neutral-200 space-y-2 text-sm max-w-xs ml-auto">
          <div className="flex items-center justify-between">
            <dt className="text-neutral-600">Subtotal</dt>
            <dd className="tabular-nums text-neutral-900">{formatINR(lastOrder.subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-neutral-600">Delivery</dt>
            <dd className="tabular-nums text-neutral-900">
              {lastOrder.shippingFee === 0 ? 'Free' : formatINR(lastOrder.shippingFee)}
            </dd>
          </div>
          <div className="pt-2 border-t border-neutral-200 flex items-center justify-between text-base font-semibold">
            <dt className="text-neutral-900">Total</dt>
            <dd className="tabular-nums text-neutral-900">{formatINR(lastOrder.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="pt-8 flex flex-wrap items-center justify-center gap-4 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="h-11 px-5 rounded-md border border-neutral-300 text-neutral-800 hover:bg-canvas-100 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print receipt</span>
        </button>
        <Link
          to="/products"
          className="h-11 px-6 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
        >
          <span>Continue shopping</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
