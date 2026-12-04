import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Wheat, ArrowLeft, Edit, ShieldCheck, Eye, Plus, AlertCircle } from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const CategoryProducts = () => {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();

  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Category Edit Modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', description: '', image: '', featured: false });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCategoryData = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.getCategory(slug);
        if (res.success && res.data) {
          setCategory(res.data);
          setEditForm({
            name: res.data.name,
            description: res.data.description || '',
            image: res.data.image || '',
            featured: Boolean(res.data.featured),
          });
        } else {
          setError(res.message || 'Category not found');
        }
      } catch (err) {
        setError('Error loading category');
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryData();
  }, [slug]);

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.updateCategory(category._id || category.slug, editForm);
      if (res.success) {
        setCategory({ ...category, ...res.data });
        setIsEditModalOpen(false);
      } else {
        alert(res.message || 'Failed to update category');
      }
    } catch (err) {
      alert('Error updating category: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-sm font-semibold text-[#59645C] bg-[#F7F5EC] min-h-screen animate-pulse">
        Loading Category Products...
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="py-24 px-4 bg-[#F7F5EC] min-h-screen text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-[#DCE5DC] shadow-soft">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-[#26352C]">{error || 'Category Not Found'}</h2>
          <Link to="/categories" className="btn-primary text-xs py-2 px-5 mt-4 inline-block">
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title={`${category.name} Exporter India | Freelax International`}
        description={category.description}
      />

      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-xs text-[#59645C]">
            <Link to="/" className="hover:text-[#123D2B] transition">Home</Link>
            <span>/</span>
            <Link to="/categories" className="hover:text-[#123D2B] transition">Categories</Link>
            <span>/</span>
            <span className="font-bold text-[#26352C]">{category.name}</span>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1F6848] text-white rounded-lg text-xs font-bold hover:bg-[#165037] transition shadow-xs"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit This Category</span>
              </button>
            )}
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F6848] hover:text-[#123D2B] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Categories
            </Link>
          </div>
        </div>

        {/* Category Header Banner */}
        <div className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft overflow-hidden p-6 sm:p-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block">
                Agro Export Commodity Line
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight">
                {category.name}
              </h1>
              <p className="text-sm text-[#59645C] leading-relaxed max-w-2xl">
                {category.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="bg-[#E5EDE5] text-[#123D2B] font-bold px-3 py-1 rounded-md">
                  {category.products?.length || 0} Export Products
                </span>
                <span className="bg-[#E5EDE5] text-[#123D2B] font-bold px-3 py-1 rounded-md">
                  Double Sortex Cleaned
                </span>
                <span className="bg-[#E5EDE5] text-[#123D2B] font-bold px-3 py-1 rounded-md">
                  FOB Mundra & CIF Available
                </span>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="rounded-2xl overflow-hidden h-44 sm:h-52 border border-[#DCE5DC]">
                <img
                  src={category.image || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Category Products Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#26352C] mb-6">
            Available {category.name} Products
          </h2>

          {!category.products || category.products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#DCE5DC] p-10 text-center">
              <Wheat className="w-10 h-10 text-[#1F6848] mx-auto mb-2" />
              <p className="text-sm text-[#59645C]">No products listed in this category yet.</p>
              {isAuthenticated && (
                <Link to="/admin/products" className="btn-secondary text-xs py-2 px-4 mt-3 inline-block">
                  Add Product to {category.name}
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.products.map((prod) => (
                <div
                  key={prod._id || prod.slug}
                  className="bg-white rounded-2xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={prod.primaryImage || prod.images?.[0] || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                      alt={prod.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 right-2 bg-white/95 text-[#1F6848] text-[10px] font-bold px-2 py-0.5 rounded shadow-xs flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#1F6848]" /> Sortex Clean
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#26352C] group-hover:text-[#1F6848] transition line-clamp-1 mb-1">
                        {prod.title}
                      </h3>
                      <p className="text-xs text-[#59645C] line-clamp-2 leading-relaxed mb-4">
                        {prod.shortDescription}
                      </p>

                      <div className="space-y-1 mb-4 text-xs">
                        {prod.specifications?.slice(0, 2).map((s, idx) => (
                          <div key={idx} className="flex justify-between py-0.5 border-b border-[#DCE5DC]/50">
                            <span className="text-[#59645C]">{s.label}:</span>
                            <span className="font-bold text-[#26352C]">{s.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#DCE5DC] flex items-center justify-between">
                      <span className="text-[11px] text-[#59645C]">
                        MOQ: <strong className="text-[#26352C]">1 FCL</strong>
                      </span>
                      <Link
                        to={`/product/${prod.slug}`}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#123D2B] bg-[#F3EBDD] hover:bg-[#E5D8C4] border border-[#d6c7b0] transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Category Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8">
            <div className="flex justify-between items-center pb-3 border-b border-[#DCE5DC] mb-5">
              <h3 className="text-xl font-black text-[#26352C]">Edit Category Information</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-gray-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateCategory} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-[#26352C] mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26352C] mb-1">Image URL</label>
                <input
                  type="text"
                  value={editForm.image}
                  onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848]"
                />
              </div>

              <div className="pt-4 border-t border-[#DCE5DC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 border border-[#DCE5DC] rounded-xl font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-secondary px-5 py-2"
                >
                  {saving ? 'Updating...' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
