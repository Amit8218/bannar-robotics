import { useState } from 'react';
import { X, Check, CheckCircle2 } from 'lucide-react';

export default function PathToIotPage({ data }) {
  const { programs } = data;
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [form, setForm] = useState({
    studentName: '',
    email: '',
    phone: '',
    institution: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  async function handleEnroll(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ track: selectedTrack, ...form })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Enrollment failed');
      setStatus(out.message);
      setForm({ studentName: '', email: '', phone: '', institution: '' });
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="relative overflow-hidden bg-[#09090b] py-20 text-center text-white">
        <img
          src="/images/pathtoiot-bg.svg"
          alt="Training and Workshops"
          className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-semibold md:text-5xl">Training and Workshops</h1>
          <p className="mt-4 text-base text-zinc-300">
            Structured hands-on robotics, IoT, and AI programs for School Students and Engineering
            Graduates.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {programs.map((prog) => (
            <div
              key={prog.id}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-xs"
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
                    <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 font-medium text-zinc-700">
                      {prog.duration}
                    </span>
                    <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 font-medium text-zinc-700">
                      {prog.format}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold text-[#111111]">{prog.title}</h2>
                  <p className="mt-1 text-sm font-medium text-zinc-700">{prog.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{prog.overview}</p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {prog.modules.map((m) => (
                      <div key={m.title} className="rounded-lg border border-zinc-200 bg-white p-3.5">
                        <p className="text-xs font-semibold text-[#111111]">{m.title}</p>
                        <p className="mt-1 text-xs text-zinc-600">{m.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4">
                    <div className="flex flex-wrap gap-4">
                      {prog.outcomes.map((o) => (
                        <span key={o} className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700">
                          <Check className="h-3.5 w-3.5 text-black" />
                          {o}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('');
                        setSelectedTrack(prog.title);
                      }}
                      className="rounded-full bg-black px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-[#111111]">Enroll: {selectedTrack}</h3>
              <button type="button" onClick={() => setSelectedTrack(null)}>
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>
            {status ? (
              <div className="mt-6 rounded-lg bg-zinc-100 p-4 text-center text-sm font-medium text-black">
                <CheckCircle2 className="mx-auto mb-2 h-7 w-7" />
                {status}
              </div>
            ) : (
              <form onSubmit={handleEnroll} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Student Name*"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address*"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number*"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <input
                  type="text"
                  placeholder="School / College"
                  value={form.institution}
                  onChange={(e) => setForm({ ...form, institution: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-black py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  {submitting ? 'Submitting...' : 'Submit Enrollment'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
