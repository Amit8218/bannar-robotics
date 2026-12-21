import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, MessageSquarePlus, ArrowUpRight } from 'lucide-react';

export default function HomePage({ data, onAddReview }) {
  const { company, domains, programs, team, products, software, reviews } = data;
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: '', role: '', rating: 5, text: '' });
  const [reviewStatus, setReviewStatus] = useState('');

  const [contactForm, setContactForm] = useState({ firstName: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('');

  async function submitReview(e) {
    e.preventDefault();
    setReviewStatus('');
    const res = await fetch('/api/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewForm)
    });
    const out = await res.json();
    if (res.ok) {
      onAddReview(out);
      setReviewForm({ name: '', role: '', rating: 5, text: '' });
      setShowReviewForm(false);
      setReviewStatus('Thank you! Your feedback is published.');
    } else {
      setReviewStatus(out.error || 'Error submitting feedback');
    }
  }

  async function submitContact(e) {
    e.preventDefault();
    setContactStatus('');
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...contactForm, source: 'home' })
    });
    const out = await res.json();
    if (res.ok) {
      setContactStatus(out.message);
      setContactForm({ firstName: '', email: '', message: '' });
    } else {
      setContactStatus(out.error || 'Submission failed');
    }
  }

  return (
    <div className="bg-white text-[#111111]">
      {/* 1. Hero Section */}
      <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#09090b] text-white">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale"
          src={company.heroVideo}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-[#09090b]" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.25em] text-zinc-400 uppercase">
            Bannar Robotics • Dehradun
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
            {company.tagline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-300 sm:text-lg">
            {company.subTagline}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#domains"
              className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Get Started
            </a>
            <Link
              to="/products"
              className="rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Capabilities & Services Grid (Uniform Images + Uniform Font Sizes) */}
      <section id="domains" className="border-b border-zinc-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                Capabilities &amp; Services
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#111111] md:text-4xl">
                What We Engineer
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-black underline underline-offset-4 hover:text-zinc-600"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {domains.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="group overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:border-black hover:shadow-md"
              >
                <div className="overflow-hidden bg-zinc-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-[16/10] w-full object-cover grayscale-[20%] transition-transform duration-300 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-semibold text-[#111111]">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Programs Section (BEFORE Core Team as requested) */}
      <section id="programs" className="border-b border-zinc-200 bg-zinc-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
              Training and Workshops
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#111111] md:text-4xl">
              Structured Learning Programs
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Dedicated tracks for school students and engineering graduates with structured modules
              and real hardware labs.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {programs.map((prog) => (
              <div
                key={prog.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="aspect-[16/10] h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="rounded-full bg-black px-3 py-1 font-semibold text-white">
                        {prog.badge}
                      </span>
                      <span className="rounded-full border border-zinc-300 px-3 py-1 font-medium text-zinc-700">
                        {prog.duration}
                      </span>
                      <span className="rounded-full border border-zinc-300 px-3 py-1 font-medium text-zinc-700">
                        {prog.format}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold text-[#111111]">{prog.title}</h3>
                    <p className="mt-1 text-sm font-medium text-zinc-700">{prog.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{prog.overview}</p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {prog.modules.map((m) => (
                        <div key={m.title} className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                          <p className="text-xs font-semibold text-[#111111]">{m.title}</p>
                          <p className="mt-1 text-xs text-zinc-600">{m.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4">
                      <div className="flex flex-wrap gap-4">
                        {prog.outcomes.map((o) => (
                          <span key={o} className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700">
                            <Check className="h-3.5 w-3.5 text-black" />
                            {o}
                          </span>
                        ))}
                      </div>
                      <Link
                        to="/pathtoiot"
                        className="rounded-full bg-black px-5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
                      >
                        Enroll Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Team Section (AFTER Programs) */}
      <section id="team" className="border-b border-zinc-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                Leadership &amp; Researchers
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#111111] md:text-4xl">
                Our Core Team
              </h2>
            </div>
            <Link
              to="/our-team"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-black underline underline-offset-4 hover:text-zinc-600"
            >
              Meet All {team.length} Members
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.slice(0, 6).map((member) => (
              <div
                key={member.name}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
              >
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="aspect-[4/3] w-full object-cover object-top grayscale-[25%]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#09090b] text-3xl font-bold text-white">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                )}
                <div className="p-5">
                  <h3 className="text-base font-semibold text-[#111111]">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    {member.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">{member.credentials}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Tiered Products & Pricing (Horizontal Showcase, NOT Square Boxes) */}
      <section id="products" className="border-b border-zinc-200 bg-zinc-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
              Hardware &amp; Software
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#111111] md:text-4xl">
              Explore Our Hardware Products
            </h2>
          </div>

          <div className="mt-10 space-y-5">
            {products.map((prod) => (
              <div
                key={prod.id}
                className={`overflow-hidden rounded-2xl border transition ${
                  prod.popular
                    ? 'border-black bg-[#09090b] text-white shadow-lg'
                    : 'border-zinc-200 bg-white text-[#111111]'
                }`}
              >
                <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12">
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
                        prod.popular ? 'bg-white text-black' : 'bg-zinc-100 text-zinc-800'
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
                  <div className="flex flex-col items-start justify-between gap-4 border-t border-zinc-200/20 pt-4 lg:col-span-3 lg:items-end lg:border-t-0 lg:pt-0">
                    <div className="lg:text-right">
                      <p className="text-3xl font-bold">₹{prod.price.toFixed(2)}</p>
                      <p className={`text-xs ${prod.popular ? 'text-zinc-400' : 'text-zinc-500'}`}>
                        Inclusive of GST
                      </p>
                    </div>
                    <Link
                      to="/products"
                      className={`rounded-full px-7 py-2.5 text-xs font-semibold transition ${
                        prod.popular
                          ? 'bg-white text-black hover:bg-zinc-200'
                          : 'bg-black text-white hover:bg-zinc-800'
                      }`}
                    >
                      Buy Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {software && (
            <div className="mt-8 flex flex-col items-center justify-between gap-6 rounded-2xl border border-zinc-200 bg-white p-7 sm:flex-row">
              <div>
                <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                  {software.badge}
                </p>
                <h3 className="mt-1 text-2xl font-semibold text-[#111111]">{software.name}</h3>
                <p className="mt-1 text-sm text-zinc-600">{software.tagline}</p>
              </div>
              <Link
                to="/products"
                className="rounded-full bg-black px-7 py-3 text-xs font-semibold text-white transition hover:bg-zinc-800"
              >
                Get the App Now
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 6. Customer Feedback */}
      <section id="feedback" className="border-b border-zinc-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                Customer Feedback
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#111111] md:text-4xl">
                Client &amp; Student Reviews
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-xs font-semibold text-[#111111] transition hover:border-black"
            >
              <MessageSquarePlus className="h-4 w-4" />
              {showReviewForm ? 'Close Form' : 'Share Feedback'}
            </button>
          </div>

          {reviewStatus && (
            <p className="mt-4 text-sm font-medium text-[#111111]">{reviewStatus}</p>
          )}

          {showReviewForm && (
            <form
              onSubmit={submitReview}
              className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6"
            >
              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name*"
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  className="rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-black"
                />
                <input
                  type="text"
                  placeholder="Role / Organization"
                  value={reviewForm.role}
                  onChange={(e) => setReviewForm({ ...reviewForm, role: e.target.value })}
                  className="rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-black"
                />
                <div className="flex items-center gap-1.5 px-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: n })}
                    >
                      <Star
                        className={`h-5 w-5 ${
                          n <= reviewForm.rating ? 'fill-black text-black' : 'text-zinc-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={3}
                required
                placeholder="Write your feedback..."
                value={reviewForm.text}
                onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
                className="mt-4 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-black"
              />
              <button
                type="submit"
                className="mt-4 rounded-full bg-black px-6 py-2.5 text-xs font-semibold text-white"
              >
                Publish Feedback
              </button>
            </form>
          )}

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7"
              >
                <div className="flex gap-1 text-black">
                  {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-black text-black" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-700">{rev.text}</p>
                <div className="mt-5 flex items-center gap-3">
                  {rev.avatar ? (
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      className="h-11 w-11 rounded-full object-cover grayscale"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                      {rev.name[0]}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">{rev.name}</p>
                    <p className="text-xs text-zinc-500">{rev.role || 'Customer'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Us (Single Email + Single Message, No Repetition) */}
      <section id="contact" className="bg-zinc-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
              Contact Us
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#111111] md:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Reach out for custom robotics, home automation, agentic AI chatbots, IoT, or
              training &amp; workshops.
            </p>
            <div className="mt-6 space-y-2 text-sm text-zinc-700">
              <p className="font-semibold text-[#111111]">
                {company.addressLine1}, {company.addressLine2}
              </p>
              <p>Email: {company.email}</p>
              <p>Phone: {company.phone}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={submitContact}
              className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">Full Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={contactForm.firstName}
                    onChange={(e) => setContactForm({ ...contactForm, firstName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Email Address*
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700">Message*</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your inquiry..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>
              {contactStatus && <p className="text-sm font-medium text-black">{contactStatus}</p>}
              <button
                type="submit"
                className="rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Submit Your Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
