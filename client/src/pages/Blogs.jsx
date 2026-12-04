import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight, BookOpen, Plus, Tag } from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.getBlogs();
        if (res.success) setBlogs(res.data);
      } catch (err) {
        console.warn('Error fetching blogs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title="Agro Export Insights & Grain Market Intelligence | Freelax International"
        description="Read latest analysis on Basmati rice exports, Indian millets trade, Incoterms FOB vs CIF, and ocean shipping freight."
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F6848] block mb-1">
              Knowledge Desk & Export Blogs
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-[#26352C] tracking-tight">
              Export Blogs & Market Intelligence
            </h1>
            <p className="text-sm text-[#59645C] mt-1 max-w-2xl">
              Practical guides on grain specifications, international contracts, quality grading, and ocean logistics.
            </p>
          </div>

          {isAuthenticated && (
            <Link
              to="/admin/blogs"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1F6848] text-white rounded-xl text-xs font-bold hover:bg-[#165037] transition shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create New Blog</span>
            </Link>
          )}
        </div>

        {loading ? (
          <div className="py-20 text-center text-sm font-semibold text-[#59645C] animate-pulse">
            Loading Export Blogs...
          </div>
        ) : blogs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DCE5DC] p-12 text-center max-w-md mx-auto">
            <BookOpen className="w-12 h-12 text-[#1F6848] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#26352C]">No Blogs Published Yet</h3>
            <p className="text-xs text-[#59645C] mt-1">Check back soon for market updates and guides.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog._id || blog.slug}
                className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={blog.coverImage || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#123D2B]/90 backdrop-blur-xs text-[#F3EBDD] text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
                    {blog.category || 'Agro Export'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#59645C] mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#1F6848]" />
                        {blog.readTime || '4 min read'}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-[#1F6848]" />
                        {blog.author || 'Freelax Exim'}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-[#26352C] group-hover:text-[#1F6848] transition line-clamp-2 leading-snug mb-2">
                      {blog.title}
                    </h2>

                    <p className="text-xs text-[#59645C] line-clamp-3 leading-relaxed mb-4">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DCE5DC] flex items-center justify-between">
                    <span className="text-[11px] text-[#59645C]">
                      {new Date(blog.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1F6848] group-hover:text-[#123D2B] transition"
                    >
                      <span>Read Blog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
