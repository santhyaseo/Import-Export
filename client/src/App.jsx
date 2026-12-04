import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalCtaBanner } from './components/GlobalCtaBanner';
import { SchemaInjector } from './components/SchemaInjector';
import { WhatsAppButton } from './components/WhatsAppButton';

import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Categories } from './pages/Categories';
import { CategoryProducts } from './pages/CategoryProducts';
import { Blogs } from './pages/Blogs';
import { BlogDetail } from './pages/BlogDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Certifications } from './pages/Certifications';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';

const AppLayout = () => {
  const location = useLocation();
  const isAdminWorkspace =
    location.pathname.startsWith('/admin') && !location.pathname.startsWith('/admin/login');

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F5EC] text-[#26352C] [overflow-x:clip]">
      {!isAdminWorkspace && <Navbar />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/category/:slug" element={<CategoryProducts />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />

          {/* Admin Portal */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAdminWorkspace && <GlobalCtaBanner />}
      {!isAdminWorkspace && <Footer />}
      {!isAdminWorkspace && <WhatsAppButton />}
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        {/* Dynamic Live Schema Injector into document.head */}
        <SchemaInjector />
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
