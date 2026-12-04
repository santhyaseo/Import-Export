import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';

export const GlobalCtaBanner = () => {
  const location = useLocation();
  const [ctas, setCtas] = useState([]);

  // Never show public CTA banner inside Admin Dashboard / Admin Login
  const isAdminRoute = location.pathname.startsWith('/admin');

  const getPageKey = (pathname) => {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/product/')) return 'single-product';
    if (pathname === '/products') return 'products';
    if (pathname.startsWith('/category') || pathname === '/categories') return 'categories';
    if (pathname.startsWith('/blog/')) return 'single-blog';
    if (pathname === '/blogs') return 'blogs';
    if (pathname === '/about') return 'about';
    if (pathname === '/certifications') return 'certifications';
    if (pathname === '/contact') return 'contact';
    return 'all';
  };

  useEffect(() => {
    if (isAdminRoute) return;
    const pageKey = getPageKey(location.pathname);

    const fetchCtas = async () => {
      try {
        const res = await api.getCtaBanners({ page: pageKey });
        if (res.success && Array.isArray(res.data)) {
          setCtas(res.data);
        }
      } catch (err) {
        console.warn('Could not fetch CTA banners:', err);
      }
    };
    fetchCtas();
  }, [location.pathname, isAdminRoute]);

  if (isAdminRoute || ctas.length === 0) return null;

  const getThemeClasses = (variant) => {
    if (variant === 'sage') {
      return {
        wrapper: 'bg-[#E5EDE5] text-[#26352C] border-[#DCE5DC]',
        badge: 'bg-[#123D2B] text-[#F3EBDD]',
        heading: 'text-[#26352C]',
        subtitle: 'text-[#59645C]',
      };
    }
    if (variant === 'sand') {
      return {
        wrapper: 'bg-[#F3EBDD] text-[#123D2B] border-[#d6c7b0]',
        badge: 'bg-[#1F6848] text-white',
        heading: 'text-[#123D2B]',
        subtitle: 'text-[#26352C]/80',
      };
    }
    // Default: forest (#123D2B)
    return {
      wrapper: 'bg-[#123D2B] text-white border-[#1b4b35]',
      badge: 'bg-[#1F6848] text-[#F3EBDD]',
      heading: 'text-white',
      subtitle: 'text-[#ccd8cc]',
    };
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F5EC]">
      <div className="max-w-7xl mx-auto space-y-6">
        {ctas.map((cta, idx) => {
          const theme = getThemeClasses(cta.themeVariant);
          return (
            <div
              key={cta.id || cta._id || idx}
              className={`rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-elevated border ${theme.wrapper}`}
            >
              <div className="max-w-2xl mx-auto relative z-10 space-y-4">
                {cta.badge && (
                  <span
                    className={`text-xs uppercase font-bold tracking-widest px-3.5 py-1 rounded-full inline-block ${theme.badge}`}
                  >
                    {cta.badge}
                  </span>
                )}

                <h2 className={`text-2xl sm:text-4xl font-black font-serif ${theme.heading}`}>
                  {cta.title}
                </h2>

                {cta.subtitle && (
                  <p className={`text-sm sm:text-base leading-relaxed ${theme.subtitle}`}>
                    {cta.subtitle}
                  </p>
                )}

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  {cta.primaryButtonText && (
                    <Link
                      to={cta.primaryButtonLink || '/contact'}
                      className="w-full sm:w-auto btn-primary text-sm sm:text-base font-bold px-8 py-3.5 shadow-md"
                    >
                      <span>{cta.primaryButtonText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  {cta.secondaryButtonText && (
                    <Link
                      to={cta.secondaryButtonLink || '/products'}
                      className="w-full sm:w-auto btn-secondary text-sm sm:text-base font-bold px-8 py-3.5 shadow-md"
                    >
                      <span>{cta.secondaryButtonText}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
