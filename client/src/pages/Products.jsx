import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, Eye, ShieldCheck, Wheat, ArrowRight } from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';
import { api } from '../services/api';

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await api.getCategories();
        if (res.success) setCategories(res.data);
      } catch (e) {
        console.warn(e);
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedCategory) params.category = selectedCategory;
        if (searchTerm) params.search = searchTerm;
        const res = await api.getProducts(params);
        if (res.success) setProducts(res.data);
      } catch (err) {
        console.warn('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchTerm]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    if (slug) {
      searchParams.set('category', slug);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm) {
      searchParams.set('search', searchTerm);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title="Agro & Grain Products Catalog | Freelax International"
        description="Browse certified export quality Basmati Rice, Sharbati Wheat, Bajra, Millets, Pulses, and Sesame Seeds."
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
            Export Ready Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight">
            Agricultural Commodities & Grains
          </h1>
          <p className="text-sm text-[#59645C] mt-1 max-w-2xl">
            Double Sortex cleaned, moisture-inspected, and packed in customized international shipping containers.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-[#DCE5DC] shadow-soft mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button
              onClick={() => handleCategoryChange('')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedCategory === ''
                  ? 'bg-[#123D2B] text-white shadow-xs'
                  : 'bg-[#E5EDE5] text-[#26352C] hover:bg-[#DCE5DC]'
              }`}
            >
              All Commodities ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id || cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedCategory === cat.slug
                    ? 'bg-[#1F6848] text-white shadow-xs'
                    : 'bg-[#E5EDE5] text-[#26352C] hover:bg-[#DCE5DC]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search by grain or spec..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-[#DCE5DC] rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#1F6848] bg-[#F7F5EC]/50 text-[#26352C]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          </form>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="py-20 text-center text-sm font-semibold text-[#59645C] animate-pulse">
            Loading Agricultural Products...
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DCE5DC] p-12 text-center max-w-lg mx-auto">
            <Wheat className="w-12 h-12 text-[#1F6848] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#26352C]">No Commodities Found</h3>
            <p className="text-xs text-[#59645C] mt-1 mb-4">
              Try resetting your category filter or search terms.
            </p>
            <button onClick={() => { setSelectedCategory(''); setSearchTerm(''); }} className="btn-primary text-xs py-2 px-4">
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((prod) => (
              <div
                key={prod._id || prod.slug}
                className="bg-white rounded-2xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={prod.primaryImage || prod.images?.[0] || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#123D2B]/90 backdrop-blur-xs text-[#F3EBDD] text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
                    {prod.category}
                  </span>
                  <span className="absolute bottom-2 right-2 bg-white/95 text-[#1F6848] text-[10px] font-bold px-2 py-0.5 rounded shadow-xs flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[#1F6848]" /> Sortex Clean
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#26352C] group-hover:text-[#1F6848] transition line-clamp-1 mb-2">
                      {prod.title}
                    </h3>
                    <p className="text-xs text-[#59645C] line-clamp-2 leading-relaxed mb-4">
                      {prod.shortDescription}
                    </p>

                    {/* Key Specs Tags */}
                    <div className="space-y-1.5 mb-4">
                      {prod.specifications?.slice(0, 3).map((spec, idx) => (
                        <div key={idx} className="flex justify-between text-xs py-1 border-b border-[#DCE5DC]/50">
                          <span className="text-[#59645C] font-medium">{spec.label}</span>
                          <span className="text-[#26352C] font-bold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions: View Product */}
                  <div className="pt-3 border-t border-[#DCE5DC] flex items-center justify-between gap-3">
                    <div className="text-[11px] text-[#59645C]">
                      Origin: <strong className="text-[#26352C]">{prod.originCountry || 'India'}</strong>
                    </div>
                    <Link
                      to={`/product/${prod.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition shadow-xs group-hover:shadow"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Product</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
