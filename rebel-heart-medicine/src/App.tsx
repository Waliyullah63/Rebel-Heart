import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Layout } from './components/Layout';

// Pages (to be created)
import Home from './pages/Home';
import Breathwork from './pages/Breathwork';
import Reiki from './pages/Reiki';
import Cacao from './pages/Cacao';
import Mentorship from './pages/Mentorship';
import Training from './pages/Training';
import Events from './pages/Events';
import Shop from './pages/Shop';
import About from './pages/About';
import Schedule from './pages/Schedule';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/breathwork" element={<Breathwork />} />
            <Route path="/reiki" element={<Reiki />} />
            <Route path="/cacao" element={<Cacao />} />
            <Route path="/mentorship" element={<Mentorship />} />
            <Route path="/training" element={<Training />} />
            <Route path="/events" element={<Events />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<About />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      </CartProvider>
    </Router>
  );
}
