import { Link } from 'react-router-dom';

export default function Footer({ company }) {
  return (
    <footer className="border-t border-zinc-800 bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h5 className="text-xl font-semibold tracking-tight text-white">
              {company?.footerTitle || 'Innovate'}
            </h5>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              {company?.footerDesc || 'Leading robotics and AI solutions for businesses.'}
            </p>
            <p className="mt-6 text-xs text-zinc-500">
              {company?.copyright || '© 2024. All rights reserved.'}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li><Link to="/pathtoiot" className="hover:text-white">Training &amp; Workshops</Link></li>
              <li><Link to="/our-team" className="hover:text-white">Our Team</Link></li>
              <li><Link to="/products" className="hover:text-white">Products</Link></li>
              <li><Link to="/career" className="hover:text-white">Career</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase">
              Support &amp; Office
            </p>
            <div className="mt-3 space-y-2 text-sm text-zinc-300">
              <p>
                <a href={`mailto:${company?.email || 'contact@bannarrobotics.com'}`} className="hover:text-white">
                  {company?.email || 'contact@bannarrobotics.com'}
                </a>
              </p>
              <p>
                <a href={`tel:${company?.phone || '8802474694'}`} className="hover:text-white">
                  {company?.phone || '8802474694'}
                </a>
              </p>
              <p className="text-xs text-zinc-400">
                {company?.addressLine1}, {company?.addressLine2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
