import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wheat, ArrowRight, ShieldCheck, Plus, Edit } from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.getCategories();
        if (res.success) setCategories(res.data);
      } catch (err) {
        console.warn('Error fetching categories:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title="Agro Commodity Categories | Freelax International"
        description="Explore Indian Basmati Rice, Wheat, Millets, Pulses, and Oilseed categories."
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
              Organized Product Classifications
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight">
              Commodity Categories
            </h1>
            <p className="text-sm text-[#59645C] mt-1 max-w-2xl">
              Each category links directly to dedicated product listings with certified laboratory specifications.
            </p>
          </div>

          {isAuthenticated && (
            <Link
              to="/admin/categories"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1F6848] text-white rounded-xl text-xs font-bold hover:bg-[#165037] transition shadow-xs"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Manage & Add Categories</span>
            </Link>
          )}
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm font-semibold text-[#59645C] animate-pulse">
            Loading Categories...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <div
                key={cat._id || cat.slug}
                className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={cat.image || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <h3 className="absolute bottom-4 left-5 text-xl font-bold text-white drop-shadow-sm">
                    {cat.name}
                  </h3>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-[#59645C] leading-relaxed mb-6">
                    {cat.description || 'Export grade agricultural commodities from certified farms.'}
                  </p>
                  <div className="pt-4 border-t border-[#DCE5DC] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#59645C] flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-[#1F6848]" /> APEDA / FSSAI
                    </span>
                    <Link
                      to={`/category/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition shadow-xs group-hover:shadow"
                    >
                      <span>Open Category Page</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#123D2B]" />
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
