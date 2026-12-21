import { useState } from 'react';
import { X, Check, CheckCircle2 } from 'lucide-react';

export default function ProductsPage({ data }) {
  const { products, software } = data;
  const [detailProduct, setDetailProduct] = useState(null);
  const [buyProduct, setBuyProduct] = useState(null);
  const [orderForm, setOrderForm] = useState({
    quantity: 1,
    customerName: '',
    email: '',
    phone: '',
    address: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [orderStatus, setOrderStatus] = useState('');

  async function handleOrder(e) {
    e.preventDefault();
    setSubmitting(true);
    setOrderStatus('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: buyProduct.id,
          productName: buyProduct.name,
          price: buyProduct.price,
          ...orderForm
        })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Order failed');
      setOrderStatus(out.message);
      setOrderForm({ quantity: 1, customerName: '', email: '', phone: '', address: '' });
    } catch (err) {
      setOrderStatus(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="bg-[#09090b] py-16 text-center text-white">
        <div className="mx-auto max-w-5xl px-4">
          <h1 className="text-4xl font-semibold md:text-5xl">
            Explore Our New Hardware Products
          </h1>
        </div>
      </section>

      {/* Horizontal Tiered Showcase (Not square boxes) */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {products.map((prod) => (
            <div
              key={prod.id}
              className={`overflow-hidden rounded-2xl border transition ${
                prod.popular
                  ? 'border-black bg-[#09090b] text-white shadow-lg'
                  : 'border-zinc-200 bg-zinc-50 text-[#111111]'
              }`}
            >
              <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </div>

                <div className="lg:col-span-5">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      prod.popular ? 'bg-white text-black' : 'bg-zinc-200 text-zinc-800'
                    }`}
                  >
                    {prod.type}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold">{prod.name}</h3>
                  <p className={`mt-1 text-sm ${prod.popular ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    {prod.subtitle}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {prod.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs">
                        <Check className={`h-3.5 w-3.5 ${prod.popular ? 'text-white' : 'text-black'}`} />
                        <span className={prod.popular ? 'text-zinc-300' : 'text-zinc-700'}>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 border-t border-zinc-200/20 pt-4 lg:col-span-3 lg:items-end lg:border-t-0 lg:pt-0">
                  <p className="text-3xl font-bold">₹{prod.price.toFixed(2)}</p>
                  <div className="flex w-full gap-2.5 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => setDetailProduct(prod)}
                      className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition ${
                        prod.popular
                          ? 'border-zinc-600 text-white hover:border-white'
                          : 'border-zinc-300 text-black hover:border-black'
                      }`}
                    >
                      See More
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderStatus('');
                        setBuyProduct(prod);
                      }}
                      className={`rounded-full px-6 py-2.5 text-xs font-semibold transition ${
                        prod.popular
                          ? 'bg-white text-black hover:bg-zinc-200'
                          : 'bg-black text-white hover:bg-zinc-800'
                      }`}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Launched Software: Righttrack */}
      <section className="bg-zinc-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-2xl border border-zinc-200 bg-white p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                {software.badge}
              </p>
              <h2 className="mt-2 text-4xl font-semibold text-[#111111] md:text-5xl">
                {software.name}
              </h2>
              <p className="mt-3 text-lg text-zinc-600">{software.tagline}</p>
              <a
                href="/contact"
                className="mt-7 inline-block rounded-full bg-black px-8 py-3.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
              >
                Get the App Now
              </a>
            </div>
            <div className="flex justify-center md:col-span-5">
              <img
                src={software.logo}
                alt={software.name}
                className="h-56 w-56 rounded-2xl object-contain grayscale-[20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {detailProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-semibold text-[#111111]">{detailProduct.name}</h3>
              <button type="button" onClick={() => setDetailProduct(null)}>
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>
            <p className="mt-2 text-sm font-medium text-zinc-600">
              {detailProduct.subtitle} — {detailProduct.type}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700">{detailProduct.details}</p>
            <p className="mt-4 text-xl font-bold text-[#111111]">
              ₹{detailProduct.price.toFixed(2)}
            </p>
            <button
              type="button"
              onClick={() => {
                setBuyProduct(detailProduct);
                setDetailProduct(null);
                setOrderStatus('');
              }}
              className="mt-6 w-full rounded-full bg-black py-2.5 text-sm font-semibold text-white"
            >
              Buy Now
            </button>
          </div>
        </div>
      )}

      {buyProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-[#111111]">Order {buyProduct.name}</h3>
                <p className="text-sm text-zinc-500">₹{buyProduct.price.toFixed(2)} per unit</p>
              </div>
              <button type="button" onClick={() => setBuyProduct(null)}>
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>

            {orderStatus ? (
              <div className="mt-6 rounded-lg bg-zinc-100 p-4 text-center text-sm font-medium text-black">
                <CheckCircle2 className="mx-auto mb-2 h-7 w-7" />
                {orderStatus}
              </div>
            ) : (
              <form onSubmit={handleOrder} className="mt-5 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name*"
                  value={orderForm.customerName}
                  onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address*"
                  value={orderForm.email}
                  onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="tel"
                    required
                    placeholder="Phone*"
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                  />
                  <input
                    type="number"
                    min={1}
                    required
                    value={orderForm.quantity}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, quantity: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder="Delivery Address*"
                  value={orderForm.address}
                  onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-black py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  {submitting ? 'Submitting...' : 'Confirm Order'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
