import { FormEvent, useState } from 'react';
import { Banknote, ShieldCheck, Smartphone, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductImage } from '../components/ProductImage';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { PaymentMethod, ShippingAddress } from '../types/store';
import {
  INDIAN_STATES,
  formatINR,
  generateOrderId,
  getEstimatedDeliveryDate,
  isValidEmail,
  isValidIndianPhone,
  isValidPincode,
  isValidUpiId,
} from '../utils/format';

type FieldErrors = Partial<Record<keyof ShippingAddress | 'upiId', string>>;

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, shippingFee, cartTotal, clearCart, saveOrder, showToast } =
    useStore();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    street: '',
    apartment: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const detailedItems = cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (detailedItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-neutral-900">
          Your cart is empty
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Add at least one item to your cart before proceeding to checkout.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors"
        >
          <span>Browse products</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const updateField = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (address.fullName.trim().length < 2) {
      next.fullName = 'Enter the recipient’s full name.';
    }
    if (!isValidIndianPhone(address.phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!isValidEmail(address.email)) {
      next.email = 'Enter a valid email address for the receipt.';
    }
    if (address.street.trim().length < 5) {
      next.street = 'Enter your house number and street address.';
    }
    if (address.city.trim().length < 2) {
      next.city = 'Enter your city or town.';
    }
    if (!address.state) {
      next.state = 'Select a state.';
    }
    if (!isValidPincode(address.pincode)) {
      next.pincode = 'Enter a valid 6-digit Indian pincode.';
    }
    if (paymentMethod === 'upi' && !isValidUpiId(upiId)) {
      next.upiId = 'Enter a demo UPI ID like name@upi or name@okaxis.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast('Please check the highlighted checkout fields.', 'error');
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`checkout-${firstKey}`);
      el?.focus();
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const order = {
        orderId: generateOrderId(),
        placedAt: new Date().toISOString(),
        items: detailedItems.map((entry) => ({
          productId: entry.product.id,
          name: entry.product.name,
          image: entry.product.images[0],
          price: entry.product.price,
          quantity: entry.quantity,
          selectedSize: entry.selectedSize,
          selectedColor: entry.selectedColor,
        })),
        address: {
          ...address,
          fullName: address.fullName.trim(),
          phone: address.phone.trim(),
          email: address.email.trim(),
          street: address.street.trim(),
          apartment: address.apartment?.trim() || undefined,
          city: address.city.trim(),
          pincode: address.pincode.trim(),
        },
        paymentMethod,
        upiId: paymentMethod === 'upi' ? upiId.trim() : undefined,
        subtotal: cartSubtotal,
        shippingFee,
        discount: 0,
        total: cartTotal,
        estimatedDelivery: getEstimatedDeliveryDate(5),
      };

      saveOrder(order);
      clearCart();
      setIsSubmitting(false);
      navigate('/order-confirmation');
    }, 650);
  };

  const inputClass = (field: keyof FieldErrors) =>
    `w-full h-11 px-3.5 rounded-md border text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none transition-colors ${
      errors[field]
        ? 'border-red-600 focus:border-red-700 bg-red-50/30'
        : 'border-neutral-300 focus:border-forest-900 bg-white'
    }`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Cart', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
        Checkout
      </h1>
      <p className="mt-1.5 text-sm text-neutral-600">
        Demo storefront checkout — no real payment is charged and card details are never collected.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
      >
        {/* Left: Shipping Address & Demo Payment */}
        <div className="lg:col-span-7 space-y-10">
          <section aria-labelledby="shipping-heading">
            <h2 id="shipping-heading" className="text-lg font-semibold text-neutral-900 pb-3 border-b border-neutral-200">
              1. Delivery address
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="checkout-fullName" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  Full name <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-fullName"
                  type="text"
                  autoComplete="name"
                  value={address.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Ananya Nair"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                  className={inputClass('fullName')}
                />
                {errors.fullName && (
                  <p id="error-fullName" className="mt-1 text-xs text-red-700" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  Mobile number (India) <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="numeric"
                  value={address.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="9876543210"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  className={inputClass('phone')}
                />
                {errors.phone && (
                  <p id="error-phone" className="mt-1 text-xs text-red-700" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  Email address <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  value={address.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="ananya@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={inputClass('email')}
                />
                {errors.email && (
                  <p id="error-email" className="mt-1 text-xs text-red-700" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="checkout-street" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  House / flat no. and street <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-street"
                  type="text"
                  autoComplete="street-address"
                  value={address.street}
                  onChange={(e) => updateField('street', e.target.value)}
                  placeholder="14, 2nd Cross, Indiranagar"
                  aria-invalid={Boolean(errors.street)}
                  aria-describedby={errors.street ? 'error-street' : undefined}
                  className={inputClass('street')}
                />
                {errors.street && (
                  <p id="error-street" className="mt-1 text-xs text-red-700" role="alert">
                    {errors.street}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="checkout-apartment" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  Landmark / apartment (optional)
                </label>
                <input
                  id="checkout-apartment"
                  type="text"
                  value={address.apartment}
                  onChange={(e) => updateField('apartment', e.target.value)}
                  placeholder="Near 100 Feet Road Metro"
                  className={inputClass('apartment')}
                />
              </div>

              <div>
                <label htmlFor="checkout-city" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  City <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  autoComplete="address-level2"
                  value={address.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="Bengaluru"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'error-city' : undefined}
                  className={inputClass('city')}
                />
                {errors.city && (
                  <p id="error-city" className="mt-1 text-xs text-red-700" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-state" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  State <span className="text-red-700">*</span>
                </label>
                <select
                  id="checkout-state"
                  value={address.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  aria-invalid={Boolean(errors.state)}
                  className={`${inputClass('state')} cursor-pointer`}
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="checkout-pincode" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  Pincode <span className="text-red-700">*</span>
                </label>
                <input
                  id="checkout-pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  value={address.pincode}
                  onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="560038"
                  aria-invalid={Boolean(errors.pincode)}
                  aria-describedby={errors.pincode ? 'error-pincode' : undefined}
                  className={`${inputClass('pincode')} tabular-nums`}
                />
                {errors.pincode && (
                  <p id="error-pincode" className="mt-1 text-xs text-red-700" role="alert">
                    {errors.pincode}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section aria-labelledby="payment-heading">
            <h2 id="payment-heading" className="text-lg font-semibold text-neutral-900 pb-3 border-b border-neutral-200">
              2. Demo payment method
            </h2>

            <div className="mt-5 space-y-3" role="radiogroup" aria-label="Payment method">
              <label
                className={`flex items-start gap-3.5 p-4 rounded-lg border transition-colors cursor-pointer ${
                  paymentMethod === 'cod'
                    ? 'border-forest-900 bg-forest-50/60'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => {
                    setPaymentMethod('cod');
                    setErrors((prev) => ({ ...prev, upiId: undefined }));
                  }}
                  className="mt-1 w-4 h-4 accent-forest-900"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-semibold text-sm text-neutral-900">
                    <Banknote className="w-4 h-4 text-forest-800" aria-hidden="true" />
                    <span>Cash on Delivery (COD)</span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-600">
                    Pay in cash or UPI directly to the courier when your package arrives.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-4 rounded-lg border transition-colors cursor-pointer ${
                  paymentMethod === 'upi'
                    ? 'border-forest-900 bg-forest-50/60'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                  className="mt-1 w-4 h-4 accent-forest-900"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-semibold text-sm text-neutral-900">
                    <Smartphone className="w-4 h-4 text-forest-800" aria-hidden="true" />
                    <span>Simulated UPI (Demo)</span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-600">
                    Enter any sample UPI handle to test the confirmation flow. No bank request is sent.
                  </p>

                  {paymentMethod === 'upi' && (
                    <div className="mt-3">
                      <label htmlFor="checkout-upiId" className="block text-xs font-medium text-neutral-800 mb-1">
                        Demo UPI ID <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="checkout-upiId"
                        type="text"
                        value={upiId}
                        onChange={(e) => {
                          setUpiId(e.target.value);
                          if (errors.upiId) setErrors((prev) => ({ ...prev, upiId: undefined }));
                        }}
                        placeholder="ananya@okaxis"
                        aria-invalid={Boolean(errors.upiId)}
                        aria-describedby={errors.upiId ? 'error-upiId' : undefined}
                        className={inputClass('upiId')}
                      />
                      {errors.upiId && (
                        <p id="error-upiId" className="mt-1 text-xs text-red-700" role="alert">
                          {errors.upiId}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </label>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
              <ShieldCheck className="w-4 h-4 text-forest-800 shrink-0" aria-hidden="true" />
              <span>For your safety, this demo checkout never asks for debit or credit card numbers.</span>
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 rounded-lg bg-canvas-50 border border-neutral-200 p-6 lg:sticky lg:top-24">
          <h2 className="text-base font-semibold text-neutral-900">Order summary</h2>

          <ul className="mt-4 divide-y divide-neutral-200 max-h-80 overflow-y-auto pr-1">
            {detailedItems.map((entry) => {
              const { product, quantity, selectedSize, selectedColor } = entry;
              return (
                <li
                  key={`${product.id}-${selectedSize || 'na'}-${selectedColor || 'na'}`}
                  className="py-3 flex gap-3"
                >
                  <div className="w-16 aspect-[4/3] rounded overflow-hidden bg-canvas-100 shrink-0">
                    <ProductImage
                      src={product.images[0]}
                      alt={product.name}
                      title={product.name}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-900 line-clamp-1">
                      {product.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      Qty {quantity}
                      {selectedSize ? ` · ${selectedSize}` : ''}
                      {selectedColor ? ` · ${selectedColor}` : ''}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-neutral-900 tabular-nums whitespace-nowrap">
                    {formatINR(product.price * quantity)}
                  </p>
                </li>
              );
            })}
          </ul>

          <dl className="mt-5 pt-4 border-t border-neutral-200 space-y-2.5 text-sm">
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
              <dt className="font-semibold text-neutral-900">Total payable</dt>
              <dd className="font-semibold text-neutral-900 tabular-nums">
                {formatINR(cartTotal)}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full h-11 rounded-md bg-forest-900 hover:bg-forest-800 disabled:bg-forest-700 text-white text-sm font-medium transition-colors cursor-pointer disabled:cursor-wait"
          >
            {isSubmitting
              ? 'Placing demo order…'
              : paymentMethod === 'upi'
                ? `Simulate UPI payment · ${formatINR(cartTotal)}`
                : `Place order (COD) · ${formatINR(cartTotal)}`}
          </button>
        </aside>
      </form>
    </div>
  );
}
