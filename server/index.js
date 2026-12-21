import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import db from './db.js';
import { siteData } from './data/siteData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Bannar Robotics Full-Stack API' });
});

app.get('/api/site-data', (_req, res) => {
  const testimonials = db
    .prepare('SELECT id, name, role, rating, text, avatar, created_at FROM testimonials ORDER BY id DESC')
    .all();
  res.json({ ...siteData, reviews: testimonials });
});

app.post('/api/testimonials', (req, res) => {
  const { name, role, rating, text } = req.body || {};
  if (!name?.trim() || !text?.trim()) {
    return res.status(400).json({ error: 'Name and feedback message are required.' });
  }
  const safeRating = Math.min(5, Math.max(1, Number(rating) || 5));
  const result = db
    .prepare('INSERT INTO testimonials (name, role, rating, text, avatar) VALUES (?, ?, ?, ?, ?)')
    .run(name.trim(), (role || 'Customer').trim(), safeRating, text.trim(), null);

  const created = db
    .prepare('SELECT id, name, role, rating, text, avatar, created_at FROM testimonials WHERE id = ?')
    .get(result.lastInsertRowid);
  res.status(201).json(created);
});

app.post('/api/contact', (req, res) => {
  const { firstName, email, phone, subject, message, source } = req.body || {};
  if (!email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Email address and message are required.' });
  }
  const result = db
    .prepare(
      'INSERT INTO inquiries (first_name, email, phone, subject, message, source) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(
      (firstName || '').trim(),
      email.trim(),
      (phone || '').trim(),
      (subject || '').trim(),
      message.trim(),
      source || 'contact'
    );

  res.status(201).json({
    id: result.lastInsertRowid,
    message: 'Thank you! Your inquiry has been submitted.'
  });
});

app.post('/api/orders', (req, res) => {
  const { productId, productName, price, quantity, customerName, email, phone, address } = req.body || {};
  if (!productId || !customerName?.trim() || !email?.trim() || !phone?.trim() || !address?.trim()) {
    return res.status(400).json({ error: 'All order fields are required.' });
  }
  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const result = db
    .prepare(
      'INSERT INTO orders (product_id, product_name, price, quantity, customer_name, email, phone, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    )
    .run(
      productId,
      productName,
      Number(price) || 0,
      qty,
      customerName.trim(),
      email.trim(),
      phone.trim(),
      address.trim()
    );

  res.status(201).json({
    id: result.lastInsertRowid,
    message: 'Order request received! Our team will contact you shortly.'
  });
});

app.post('/api/apply', (req, res) => {
  const { roleTitle, applicantName, email, phone, portfolioUrl, coverNote } = req.body || {};
  if (!roleTitle || !applicantName?.trim() || !email?.trim() || !phone?.trim()) {
    return res.status(400).json({ error: 'Role, name, email, and phone are required.' });
  }
  const result = db
    .prepare(
      'INSERT INTO applications (role_title, applicant_name, email, phone, portfolio_url, cover_note) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(
      roleTitle,
      applicantName.trim(),
      email.trim(),
      phone.trim(),
      (portfolioUrl || '').trim(),
      (coverNote || '').trim()
    );

  res.status(201).json({
    id: result.lastInsertRowid,
    message: 'Application submitted! Check career@bannrrobotics.com for updates.'
  });
});

app.post('/api/enroll', (req, res) => {
  const { track, studentName, email, phone, institution } = req.body || {};
  if (!track || !studentName?.trim() || !email?.trim() || !phone?.trim()) {
    return res.status(400).json({ error: 'Track, name, email, and phone are required.' });
  }
  const result = db
    .prepare('INSERT INTO enrollments (track, student_name, email, phone, institution) VALUES (?, ?, ?, ?, ?)')
    .run(track, studentName.trim(), email.trim(), phone.trim(), (institution || '').trim());

  res.status(201).json({
    id: result.lastInsertRowid,
    message: 'Enrollment inquiry received for Training and Workshops.'
  });
});

const publicPath = path.join(__dirname, '..', 'public');
app.use(express.static(publicPath));

const pageRoutes = {
  '/': 'index.html',
  '/services': 'services.html',
  '/products': 'products.html',
  '/our-team': 'our-team.html',
  '/career': 'career.html',
  '/contact': 'contact.html',
  '/pathtoiot': 'pathtoiot.html'
};

for (const [route, file] of Object.entries(pageRoutes)) {
  app.get(route, (_req, res) => {
    res.sendFile(path.join(publicPath, file));
  });
}

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Bannar Robotics server running on http://localhost:${PORT}`);
});
