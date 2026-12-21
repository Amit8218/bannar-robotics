import { useState } from 'react';

export default function ContactPage({ data }) {
  const { company } = data;
  const [form, setForm] = useState({ firstName: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'contact_page' })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Submission failed');
      setStatus(out.message);
      setForm({ firstName: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="relative flex min-h-[36vh] items-center justify-center overflow-hidden bg-[#09090b] text-white">
        <img
          src="/images/contact-bg.jpg"
          alt="Contact Bannar Robotics"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-4xl font-semibold md:text-5xl">Contact Us</h1>
          <p className="mt-3 text-base text-zinc-300">
            Reach out for inquiries about our robotics, AI, IoT, or workshop solutions.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Email Address*
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Optional"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Home Automation, IoT, Workshops"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700">Message*</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Type your message here"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

              {status && <p className="text-sm font-medium text-black">{status}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                {submitting ? 'Submitting...' : 'Submit Your Inquiry'}
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <h3 className="text-3xl font-semibold text-[#111111]">Our Location</h3>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              Bannar Robotics is located at the heart of innovation, providing cutting-edge robotics
              and AI solutions along with comprehensive IT support services.
            </p>
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <p className="text-xs font-bold tracking-wider text-zinc-500 uppercase">Address</p>
              <p className="mt-2 text-base font-medium text-[#111111]">{company.addressLine1}</p>
              <p className="text-base font-medium text-[#111111]">{company.addressLine2}</p>
              <p className="mt-3 text-sm text-zinc-600">Email: {company.email}</p>
              <p className="text-sm text-zinc-600">Phone: {company.phone}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
