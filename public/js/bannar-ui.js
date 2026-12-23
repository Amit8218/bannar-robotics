(function () {
  // 1. Scroll progress bar
  const bar = document.getElementById('bw-progress');
  if (bar) {
    window.addEventListener('scroll', () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      bar.style.width = max > 0 ? ((window.scrollY / max) * 100).toFixed(2) + '%' : '0%';
    }, { passive: true });
  }

  // 2. Mobile Menu Toggle
  const menuBtn = document.getElementById('bw-menu-btn');
  const mobileMenu = document.getElementById('bw-mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  }

  // 3. Staggered Scroll Reveal
  const targets = document.querySelectorAll('.bw-reveal');
  if ('IntersectionObserver' in window && targets.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach((el, idx) => {
      el.style.transitionDelay = ((idx % 4) * 65) + 'ms';
      io.observe(el);
    });
  } else {
    targets.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. FAQ Accordion (Career page)
  document.addEventListener('click', (e) => {
    const faqBtn = e.target.closest('[data-faq-toggle]');
    if (faqBtn) {
      const ans = faqBtn.nextElementSibling;
      if (ans) ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
    }
  });

  // 5. Full-stack Modals & Forms
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'buy') openOrderModal(btn.dataset.product, btn.dataset.price);
    if (action === 'enroll') openEnrollModal(btn.dataset.track);
    if (action === 'apply') openApplyModal(btn.dataset.role);
    if (action === 'feedback') openFeedbackModal();
  });

  // Contact form handler
  const contactForm = document.getElementById('bw-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const statusEl = document.getElementById('bw-contact-status');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fd.get('firstName'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          subject: fd.get('subject'),
          message: fd.get('message'),
          source: window.location.pathname
        })
      });
      const out = await res.json();
      if (statusEl) statusEl.textContent = out.message || out.error;
      if (res.ok) contactForm.reset();
    });
  }

  function openOrderModal(productName, price) {
    const b = document.createElement('div');
    b.className = 'br-modal-backdrop';
    b.innerHTML = `
      <div class="br-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="font-size:18px;font-weight:700;">Order ${productName}</h3>
          <button type="button" class="br-close" style="background:none;border:none;font-size:22px;cursor:pointer;">&times;</button>
        </div>
        <p style="margin:6px 0 12px;font-size:13px;color:#52525b;">₹${price} per unit (Incl. GST)</p>
        <form>
          <input name="customerName" required placeholder="Full Name*" />
          <input name="email" type="email" required placeholder="Email Address*" />
          <input name="phone" required placeholder="Phone Number*" />
          <input name="quantity" type="number" min="1" value="1" required />
          <textarea name="address" rows="2" required placeholder="Delivery Address*"></textarea>
          <button type="submit" class="bw-btn-black" style="width:100%;justify-content:center;margin-top:14px;">Confirm Order</button>
        </form>
      </div>`;
    document.body.appendChild(b);
    b.querySelector('.br-close').onclick = () => b.remove();
    b.querySelector('form').onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: productName.toLowerCase().replace(/\s+/g, '-'),
          productName, price,
          quantity: fd.get('quantity'),
          customerName: fd.get('customerName'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          address: fd.get('address')
        })
      });
      const out = await res.json();
      alert(out.message || out.error);
      if (res.ok) b.remove();
    };
  }

  function openEnrollModal(track) {
    const b = document.createElement('div');
    b.className = 'br-modal-backdrop';
    b.innerHTML = `
      <div class="br-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="font-size:18px;font-weight:700;">Enroll: ${track}</h3>
          <button type="button" class="br-close" style="background:none;border:none;font-size:22px;cursor:pointer;">&times;</button>
        </div>
        <form>
          <input name="studentName" required placeholder="Student Name*" />
          <input name="email" type="email" required placeholder="Email Address*" />
          <input name="phone" required placeholder="Phone Number*" />
          <input name="institution" placeholder="School / College" />
          <button type="submit" class="bw-btn-black" style="width:100%;justify-content:center;margin-top:14px;">Submit Enrollment</button>
        </form>
      </div>`;
    document.body.appendChild(b);
    b.querySelector('.br-close').onclick = () => b.remove();
    b.querySelector('form').onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          track,
          studentName: fd.get('studentName'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          institution: fd.get('institution')
        })
      });
      const out = await res.json();
      alert(out.message || out.error);
      if (res.ok) b.remove();
    };
  }

  function openApplyModal(roleTitle) {
    const b = document.createElement('div');
    b.className = 'br-modal-backdrop';
    b.innerHTML = `
      <div class="br-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="font-size:18px;font-weight:700;">Apply: ${roleTitle}</h3>
          <button type="button" class="br-close" style="background:none;border:none;font-size:22px;cursor:pointer;">&times;</button>
        </div>
        <form>
          <input name="applicantName" required placeholder="Full Name*" />
          <input name="email" type="email" required placeholder="Email Address*" />
          <input name="phone" required placeholder="Phone Number*" />
          <input name="portfolioUrl" type="url" placeholder="Resume / GitHub / LinkedIn URL" />
          <textarea name="coverNote" rows="2" placeholder="Short note"></textarea>
          <button type="submit" class="bw-btn-black" style="width:100%;justify-content:center;margin-top:14px;">Submit Application</button>
        </form>
      </div>`;
    document.body.appendChild(b);
    b.querySelector('.br-close').onclick = () => b.remove();
    b.querySelector('form').onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roleTitle,
          applicantName: fd.get('applicantName'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          portfolioUrl: fd.get('portfolioUrl'),
          coverNote: fd.get('coverNote')
        })
      });
      const out = await res.json();
      alert(out.message || out.error);
      if (res.ok) b.remove();
    };
  }

  function openFeedbackModal() {
    const b = document.createElement('div');
    b.className = 'br-modal-backdrop';
    b.innerHTML = `
      <div class="br-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="font-size:18px;font-weight:700;">Share Customer Feedback</h3>
          <button type="button" class="br-close" style="background:none;border:none;font-size:22px;cursor:pointer;">&times;</button>
        </div>
        <form>
          <input name="name" required placeholder="Your Name*" />
          <input name="role" placeholder="Role / Organization" />
          <input name="rating" type="number" min="1" max="5" value="5" required />
          <textarea name="text" rows="3" required placeholder="Your feedback*"></textarea>
          <button type="submit" class="bw-btn-black" style="width:100%;justify-content:center;margin-top:14px;">Publish Feedback</button>
        </form>
      </div>`;
    document.body.appendChild(b);
    b.querySelector('.br-close').onclick = () => b.remove();
    b.querySelector('form').onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          role: fd.get('role'),
          rating: fd.get('rating'),
          text: fd.get('text')
        })
      });
      const out = await res.json();
      alert(res.ok ? 'Thank you! Your feedback has been published.' : (out.error || 'Failed'));
      if (res.ok) b.remove();
    };
  }
})();
