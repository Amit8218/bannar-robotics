import { useState } from 'react';
import { ChevronDown, X, CheckCircle2 } from 'lucide-react';

export default function CareerPage({ data }) {
  const { careers, company } = data;
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedRole, setSelectedRole] = useState(null);
  const [appForm, setAppForm] = useState({
    applicantName: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    coverNote: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [appStatus, setAppStatus] = useState('');

  async function handleApply(e) {
    e.preventDefault();
    setSubmitting(true);
    setAppStatus('');
    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleTitle: selectedRole.title, ...appForm })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Application failed');
      setAppStatus(out.message);
      setAppForm({ applicantName: '', email: '', phone: '', portfolioUrl: '', coverNote: '' });
    } catch (err) {
      setAppStatus(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="bg-[#09090b] py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-semibold md:text-6xl">Join Us</h1>
          <p className="mt-4 text-base text-zinc-300 sm:text-lg">
            Check out active openings across tech, business, and engineering roles
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-3xl font-semibold text-[#111111] md:text-4xl">
              Current Openings
            </h3>
            <p className="mt-2 text-base text-zinc-600">
              Check out live intern and job vacancies across tech and business roles.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {careers.openings.map((job) => (
              <div
                key={job.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-black">
                    {job.status}
                  </span>
                  <h4 className="mt-4 text-lg font-semibold text-[#111111]">{job.title}</h4>
                  <p className="mt-2 text-sm text-zinc-600">{job.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAppStatus('');
                    setSelectedRole(job);
                  }}
                  className="mt-6 w-full rounded-full bg-black py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#09090b] p-8 text-center text-white">
            <h3 className="text-2xl font-semibold">Join Our Team</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Check current openings and submit your application today.
            </p>
            <h5 className="mt-5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
              HOW TO APPLY
            </h5>
            <p className="mt-1 text-sm text-zinc-200">
              Send your Resume with a job title at{' '}
              <a
                href={`mailto:${company.careerEmail}`}
                className="font-semibold text-white underline"
              >
                {company.careerEmail}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-3xl font-semibold text-[#111111]">FAQs</h3>
          <div className="mt-8 space-y-3">
            {careers.faqs.map((faq, idx) => (
              <div key={faq.q} className="rounded-xl border border-zinc-200 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-[#111111]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="border-t border-zinc-200 px-6 py-4 text-sm text-zinc-600">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-[#111111]">
                Apply for {selectedRole.title}
              </h3>
              <button type="button" onClick={() => setSelectedRole(null)}>
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>

            {appStatus ? (
              <div className="mt-6 rounded-lg bg-zinc-100 p-4 text-center text-sm font-medium text-black">
                <CheckCircle2 className="mx-auto mb-2 h-7 w-7" />
                {appStatus}
              </div>
            ) : (
              <form onSubmit={handleApply} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name*"
                  value={appForm.applicantName}
                  onChange={(e) => setAppForm({ ...appForm, applicantName: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address*"
                  value={appForm.email}
                  onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number*"
                  value={appForm.phone}
                  onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <input
                  type="url"
                  placeholder="Resume / GitHub / LinkedIn Link"
                  value={appForm.portfolioUrl}
                  onChange={(e) => setAppForm({ ...appForm, portfolioUrl: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <textarea
                  rows={2}
                  placeholder="Short note"
                  value={appForm.coverNote}
                  onChange={(e) => setAppForm({ ...appForm, coverNote: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-black"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-black py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
