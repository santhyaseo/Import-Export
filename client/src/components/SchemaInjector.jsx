import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../services/api';

export const SchemaInjector = () => {
  const location = useLocation();
  const [schemas, setSchemas] = useState([]);

  const determinePageType = (pathname) => {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/product/')) return 'single-product';
    if (pathname === '/products') return 'products';
    if (pathname.startsWith('/blog/')) return 'single-blog';
    if (pathname === '/blogs') return 'blogs';
    if (pathname === '/contact') return 'contact';
    if (pathname === '/about') return 'about';
    return 'all';
  };

  useEffect(() => {
    const pageType = determinePageType(location.pathname);

    const loadSchemas = async () => {
      try {
        const res = await api.getActiveSchemas(pageType);
        if (res.success && Array.isArray(res.schemas)) {
          setSchemas(res.schemas);
        }
      } catch (err) {
        console.warn('Could not fetch dynamic schemas:', err);
      }
    };

    loadSchemas();
  }, [location.pathname]);

  // Inject into document.head dynamically
  useEffect(() => {
    // Remove previous dynamic schema scripts
    const existing = document.querySelectorAll('script[data-dynamic-schema="true"]');
    existing.forEach((el) => el.remove());

    schemas.forEach((item) => {
      try {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-dynamic-schema', 'true');
        script.setAttribute('data-schema-id', item.id);
        script.textContent = JSON.stringify(item.jsonLd);
        document.head.appendChild(script);
      } catch (err) {
        console.warn('Failed to inject JSON-LD schema:', err);
      }
    });

    return () => {
      const cleanup = document.querySelectorAll('script[data-dynamic-schema="true"]');
      cleanup.forEach((el) => el.remove());
    };
  }, [schemas]);

  return null; // Pure head-injection component
};
