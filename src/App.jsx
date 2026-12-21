import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ProductsPage from './pages/ProductsPage';
import TeamPage from './pages/TeamPage';
import CareerPage from './pages/CareerPage';
import ContactPage from './pages/ContactPage';
import PathToIotPage from './pages/PathToIotPage';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/site-data')
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function handleAddReview(created) {
    setData((prev) =>
      prev ? { ...prev, reviews: [created, ...(prev.reviews || [])] } : prev
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <p className="text-sm font-medium">Loading Bannar Robotics...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-[#111111]">
        <p className="text-sm font-medium">Failed to load site data from backend.</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage data={data} onAddReview={handleAddReview} />} />
            <Route path="/services" element={<ServicesPage data={data} />} />
            <Route path="/products" element={<ProductsPage data={data} />} />
            <Route path="/our-team" element={<TeamPage data={data} />} />
            <Route path="/career" element={<CareerPage data={data} />} />
            <Route path="/contact" element={<ContactPage data={data} />} />
            <Route path="/pathtoiot" element={<PathToIotPage data={data} />} />
          </Routes>
        </main>
        <Footer company={data.company} />
      </div>
    </BrowserRouter>
  );
}
