import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, User, ArrowLeft, Share2, Tag, BookOpen, AlertCircle, PhoneCall } from 'lucide-react';
import { SeoHelmet } from '../components/SeoHelmet';
import { api } from '../services/api';

export const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.getBlog(slug);
        if (res.success && res.data) {
          setBlog(res.data);
        } else {
          setError(res.message || 'Article not found');
        }
      } catch (err) {
        setError('Error loading article');
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-24 text-center text-sm font-semibold text-[#59645C] bg-[#F7F5EC] min-h-screen animate-pulse">
        Loading Export Blog...
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="py-24 px-4 bg-[#F7F5EC] min-h-screen text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-[#DCE5DC] shadow-soft">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-[#26352C]">{error || 'Blog Not Found'}</h2>
          <Link to="/blogs" className="btn-primary text-xs py-2 px-5 mt-4 inline-block">
            Return to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <SeoHelmet
        title={blog.metaTitle || `${blog.title} | Freelax International`}
        description={blog.metaDescription || blog.excerpt}
      />

      <article className="max-w-4xl mx-auto">
        {/* Navigation Back */}
        <div className="mb-6">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6848] hover:text-[#123D2B] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Export Blogs</span>
          </Link>
        </div>

        {/* Article Container */}
        <div className="bg-white rounded-3xl border border-[#DCE5DC] shadow-soft overflow-hidden p-6 sm:p-12 mb-10">
          {/* Header Meta */}
          <div className="mb-6 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#1F6848] bg-[#E5EDE5] px-3 py-1 rounded-md">
              {blog.category || 'Agro Export Insights'}
            </span>

            <h1 className="text-2xl sm:text-4xl font-black text-[#26352C] tracking-tight leading-tight font-serif">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#59645C] pt-2 border-b border-[#DCE5DC] pb-4">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#1F6848]" />
                {blog.author || 'Freelax International Market Desk'}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#1F6848]" />
                {blog.readTime || '5 min read'}
              </span>
              <span>•</span>
              <span>
                {new Date(blog.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>

          {/* Cover Image */}
          {blog.coverImage && (
            <div className="rounded-2xl overflow-hidden mb-8 border border-[#DCE5DC] max-h-96">
              <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Excerpt Lead Box */}
          {blog.excerpt && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#E5EDE5]/70 border-l-4 border-[#1F6848] text-xs sm:text-sm text-[#26352C] font-medium leading-relaxed mb-8">
              {blog.excerpt}
            </div>
          )}

          {/* Article Body Content */}
          <div className="text-xs sm:text-base text-[#26352C] leading-relaxed space-y-5 prose prose-slate max-w-none">
            {blog.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-xl sm:text-2xl font-bold text-[#123D2B] pt-4 font-serif">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('#### ')) {
                return (
                  <h4 key={idx} className="text-base sm:text-lg font-bold text-[#26352C] pt-2">
                    {paragraph.replace('#### ', '')}
                  </h4>
                );
              }
              if (paragraph.startsWith('* ')) {
                const listItems = paragraph.split('\n').map((item) => item.replace('* ', ''));
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#59645C]">
                    {listItems.map((li, i) => (
                      <li key={i}>{li}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-xs sm:text-sm text-[#59645C] leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="pt-8 mt-8 border-t border-[#DCE5DC] flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#26352C] flex items-center gap-1 mr-2">
                <Tag className="w-3.5 h-3.5 text-[#1F6848]" /> Tags:
              </span>
              {blog.tags.map((t, idx) => (
                <span key={idx} className="text-xs bg-[#E5EDE5] text-[#123D2B] px-3 py-1 rounded-full font-medium">
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
};
