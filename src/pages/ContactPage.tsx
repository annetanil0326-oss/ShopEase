import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { isValidEmail } from '../utils/format';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Delivery');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please share a short message (at least 10 characters).');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
              Contact us
            </h1>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Questions about fabric care, warranty claims, bulk orders, or pan-India shipping? Send us a note and our team will respond within one business day.
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-200 space-y-4 text-sm text-neutral-700">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-forest-800 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-neutral-900">ShopEase Studio</p>
                <p className="text-neutral-600">42, 12th Main Road, Indiranagar, Bengaluru, Karnataka 560038</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-forest-800 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-neutral-900">Email</p>
                <p className="text-neutral-600">support@shopease.example</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-forest-800 mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-neutral-900">Phone</p>
                <p className="text-neutral-600 tabular-nums">+91 80 4123 0190 (Mon–Sat, 9 AM–6 PM IST)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-lg bg-forest-50 border border-forest-200 p-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-forest-900 font-semibold">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Message received (Demo)</span>
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Thank you, {name}. Because this is a frontend-only demo storefront, no email was actually sent, but your inquiry flow completed successfully.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-2 px-4 py-2 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg bg-canvas-50 border border-neutral-200 p-6 sm:p-8 space-y-5"
            >
              {error && (
                <p
                  role="alert"
                  className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                    Your name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Kulkarni"
                    className="w-full h-11 px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                    Email address <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rohan@example.com"
                    className="w-full h-11 px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-neutral-900 focus:border-forest-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-neutral-900 focus:border-forest-900 focus:outline-none cursor-pointer"
                >
                  <option>Order &amp; Delivery</option>
                  <option>Returns &amp; Exchanges</option>
                  <option>Product &amp; Sizing</option>
                  <option>Warranty Support</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-neutral-800 mb-1.5">
                  Message <span className="text-red-700">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you today?"
                  className="w-full p-3.5 rounded-md border border-neutral-300 bg-white text-sm text-neutral-900 focus:border-forest-900 focus:outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                className="h-11 px-6 rounded-md bg-forest-900 hover:bg-forest-800 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
