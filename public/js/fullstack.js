(function () {
  // 0. Top scroll progress bar
  const bar = document.createElement('div');
  bar.id = 'br-scroll-progress';
  document.body.appendChild(bar);
  window.addEventListener('scroll', function () {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    bar.style.width = max > 0 ? ((window.scrollY / max) * 100).toFixed(2) + '%' : '0%';
  }, { passive: true });

  // 0b. Staggered Scroll-Reveal for cards and sections
  const revealTargets = document.querySelectorAll('.br-card, .br-program-card, #zNU0Ho > .br-container > div > div');
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((el, idx) => {
      el.classList.add('br-reveal');
      el.style.transitionDelay = ((idx % 4) * 70) + 'ms';
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealTargets.forEach((el) => io.observe(el));
  }

  // 0c. Add "Share Feedback" trigger inside Customer reviews section on Home if present
  const reviewsSec = document.getElementById('zoqVUv');
  if (reviewsSec) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'text-align:center;margin-top:24px;position:relative;z-index:5;';
    wrap.innerHTML = '<button type="button" id="br-feedback-btn" class="br-btn" style="margin-top:0;">Share Your Feedback</button>';
    reviewsSec.appendChild(wrap);
    document.getElementById('br-feedback-btn').onclick = openFeedbackModal;
  }

  // 1. Intercept all forms (Contact Us, etc.) and submit to Express + SQLite API
  document.addEventListener('submit', async function (e) {
    const form = e.target;
    if (!form || form.dataset.brCustom === 'true') return;
    e.preventDefault();

    const inputs = Array.from(form.querySelectorAll('input, textarea'));
    let email = '';
    let firstName = '';
    let message = '';

    for (const el of inputs) {
      const val = (el.value || '').trim();
      const type = (el.type || '').toLowerCase();
      const ph = (el.placeholder || el.name || '').toLowerCase();
      if (type === 'email' || ph.includes('email')) email = val;
      else if (el.tagName === 'TEXTAREA' || ph.includes('message') || ph.includes('write')) message = val;
      else if (!firstName) firstName = val;
    }

    if (!email || !message) {
      alert('Please enter your email address and message.');
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, email, message, source: window.location.pathname })
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || 'Submission failed');
      alert(out.message || 'Thank you! Your inquiry has been submitted.');
      form.reset();
    } catch (err) {
      alert(err.message);
    }
  });

  // 2. Wire "Buy Now" & "Enroll" buttons to full-stack modals
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('a, button');
    if (!btn) return;
    const text = (btn.textContent || '').trim().toLowerCase();

    if (text === 'buy now') {
      e.preventDefault();
      openOrderModal(btn.dataset.product || 'BANNAR Gas Detector', btn.dataset.price || 1699);
    } else if (btn.dataset.enrollTrack) {
      e.preventDefault();
      openEnrollModal(btn.dataset.enrollTrack);
    }
  });

  function openFeedbackModal() {
    const backdrop = document.createElement('div');
    backdrop.className = 'br-modal-backdrop';
    backdrop.innerHTML = `
      <div class="br-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;font-size:18px;font-weight:700;">Share Customer Feedback</h3>
          <button type="button" class="br-close" style="background:none;border:none;font-size:20px;cursor:pointer;">&times;</button>
        </div>
        <form data-br-custom="true">
          <input name="name" required placeholder="Your Name*" />
          <input name="role" placeholder="Role / Organization" />
          <input name="rating" type="number" min="1" max="5" value="5" required placeholder="Rating (1-5)" />
          <textarea name="text" rows="3" required placeholder="Your feedback*"></textarea>
          <button type="submit" class="br-btn" style="width:100%;">Submit Feedback</button>
        </form>
      </div>
    `;
    document.body.appendChild(backdrop);
    backdrop.querySelector('.br-close').onclick = () => backdrop.remove();
    backdrop.querySelector('form').onsubmit = async (ev) => {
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
      alert(res.ok ? 'Thank you! Your feedback has been recorded.' : (out.error || 'Failed'));
      if (res.ok) backdrop.remove();
    };
  }

  function openOrderModal(productName, price) {
    const backdrop = document.createElement('div');
    backdrop.className = 'br-modal-backdrop';
    backdrop.innerHTML = `
      <div class="br-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;font-size:18px;font-weight:700;">Order ${productName}</h3>
          <button type="button" class="br-close" style="background:none;border:none;font-size:20px;cursor:pointer;">&times;</button>
        </div>
        <p style="margin:4px 0 12px;font-size:13px;color:#52525b;">Price: ₹${price}</p>
        <form data-br-custom="true">
          <input name="customerName" required placeholder="Full Name*" />
          <input name="email" type="email" required placeholder="Email Address*" />
          <input name="phone" required placeholder="Phone Number*" />
          <input name="quantity" type="number" min="1" value="1" required placeholder="Quantity" />
          <textarea name="address" rows="2" required placeholder="Delivery Address*"></textarea>
          <button type="submit" class="br-btn" style="width:100%;">Confirm Order</button>
        </form>
      </div>
    `;
    document.body.appendChild(backdrop);
    backdrop.querySelector('.br-close').onclick = () => backdrop.remove();
    backdrop.querySelector('form').onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: productName.toLowerCase().replace(/\s+/g, '-'),
          productName,
          price,
          quantity: fd.get('quantity'),
          customerName: fd.get('customerName'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          address: fd.get('address')
        })
      });
      const out = await res.json();
      alert(out.message || out.error);
      if (res.ok) backdrop.remove();
    };
  }

  function openEnrollModal(track) {
    const backdrop = document.createElement('div');
    backdrop.className = 'br-modal-backdrop';
    backdrop.innerHTML = `
      <div class="br-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="margin:0;font-size:18px;font-weight:700;">Enroll: ${track}</h3>
          <button type="button" class="br-close" style="background:none;border:none;font-size:20px;cursor:pointer;">&times;</button>
        </div>
        <form data-br-custom="true">
          <input name="studentName" required placeholder="Student Name*" />
          <input name="email" type="email" required placeholder="Email Address*" />
          <input name="phone" required placeholder="Phone Number*" />
          <input name="institution" placeholder="School / College" />
          <button type="submit" class="br-btn" style="width:100%;">Submit Enrollment</button>
        </form>
      </div>
    `;
    document.body.appendChild(backdrop);
    backdrop.querySelector('.br-close').onclick = () => backdrop.remove();
    backdrop.querySelector('form').onsubmit = async (ev) => {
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
      if (res.ok) backdrop.remove();
    };
  }
})();
