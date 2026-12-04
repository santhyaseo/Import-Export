import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Eye, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

export const HeroProductSlider = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchSliderProducts = async () => {
      try {
        const res = await api.getProducts({ sliderOnly: 'true' });
        if (res.success && res.data.length > 0) {
          setProducts(res.data);
        } else {
          // fallback to all products if sliderOnly is empty
          const fallback = await api.getProducts();
          if (fallback.success) setProducts(fallback.data);
        }
      } catch (err) {
        console.warn('Failed to load slider products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSliderProducts();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (loading) {
    return (
      <div className="py-8 bg-[#E5EDE5]/50 animate-pulse text-center text-[#59645C] text-sm font-medium">
        Loading Featured Export Grains...
      </div>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="bg-gradient-to-b from-[#E5EDE5] to-[#F7F5EC] py-10 px-4 sm:px-6 lg:px-8 border-y border-[#DCE5DC]">
      <div className="max-w-7xl mx-auto">
        {/* Slider Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#123D2B]/10 text-[#123D2B] text-xs font-bold tracking-wide uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#1F6848]" />
              <span>Export Ready Grain Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#26352C] tracking-tight">
              Featured Export Commodities
            </h2>
            <p className="text-sm text-[#59645C] mt-1">
              Click on any product to inspect detailed laboratory specifications, packing types, and commercial RFQ.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-full bg-white border border-[#DCE5DC] text-[#26352C] hover:bg-[#F3EBDD] hover:text-[#123D2B] shadow-sm transition active:scale-95"
              aria-label="Previous Products"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-full bg-white border border-[#DCE5DC] text-[#26352C] hover:bg-[#F3EBDD] hover:text-[#123D2B] shadow-sm transition active:scale-95"
              aria-label="Next Products"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <Link
              to="/products"
              className="ml-2 text-xs font-bold text-[#1F6848] hover:text-[#123D2B] flex items-center gap-1 transition"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((item) => (
            <div
              key={item._id || item.slug}
              className="min-w-[280px] sm:min-w-[320px] max-w-[320px] bg-white rounded-2xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col snap-start group overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative h-44 overflow-hidden bg-gray-100">
                <img
                  src={item.primaryImage || item.images?.[0] || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-[#123D2B]/90 backdrop-blur-sm text-[#F3EBDD] text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-sm">
                  {item.category}
                </span>
                <span className="absolute bottom-2 right-2 bg-white/95 text-[#1F6848] text-[10px] font-bold px-2 py-0.5 rounded shadow-sm flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#1F6848]" /> Sortex Clean
                </span>
              </div>

              {/* Product Info */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#26352C] group-hover:text-[#1F6848] transition line-clamp-1 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#59645C] line-clamp-2 mb-3">
                    {item.shortDescription || 'Export grade agricultural commodity from certified Indian growers.'}
                  </p>

                  {/* Highlights Pill */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {item.specifications?.slice(0, 2).map((spec, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] bg-[#E5EDE5] text-[#26352C] px-2 py-0.5 rounded font-medium"
                      >
                        {spec.label}: <strong className="text-[#1F6848]">{spec.value}</strong>
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Product Button: Clicking opens the full product page! */}
                <div className="pt-2 border-t border-[#DCE5DC]/80 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#59645C]">
                    MOQ: <span className="font-semibold text-[#26352C]">1 FCL</span>
                  </span>
                  <Link
                    to={`/product/${item.slug}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition shadow-xs group-hover:shadow"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#123D2B]" />
                    <span>View Product</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
