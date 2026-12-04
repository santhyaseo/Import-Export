import { BlogSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore, updateStore } from '../data/store.js';

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');

export const getBlogs = async (req, res) => {
  try {
    if (getSQLStatus()) {
      const blogs = await BlogSQL.findAll({
        where: { isPublished: true },
        order: [['createdAt', 'DESC']],
      });
      return res.json({ success: true, count: blogs.length, data: blogs });
    }
    const store = getStore();
    res.json({ success: true, count: store.blogs.length, data: store.blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (getSQLStatus()) {
      const blog = await BlogSQL.findOne({ where: { slug } });
      if (!blog) {
        return res.status(404).json({ success: false, message: 'Article not found' });
      }
      return res.json({ success: true, data: blog });
    }

    const store = getStore();
    const blog = store.blogs.find((b) => b.slug === slug || b._id === slug || String(b.id) === slug);
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }
    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBlog = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.title || !payload.content) {
      return res.status(400).json({ success: false, message: 'Title and content are required' });
    }

    const slug = payload.slug ? slugify(payload.slug) : slugify(payload.title);

    if (getSQLStatus()) {
      const newBlog = await BlogSQL.create({ ...payload, slug });
      return res.status(201).json({ success: true, data: newBlog });
    }

    const newBlog = {
      _id: 'blog_' + Date.now(),
      id: Date.now(),
      ...payload,
      slug,
      isPublished: true,
      createdAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      blogs: [newBlog, ...prev.blogs],
    }));

    res.status(201).json({ success: true, data: newBlog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.title && !updates.slug) {
      updates.slug = slugify(updates.title);
    }

    if (getSQLStatus()) {
      const where = isNaN(id) ? { slug: id } : { id };
      const blog = await BlogSQL.findOne({ where });
      if (!blog) {
        return res.status(404).json({ success: false, message: 'Blog not found' });
      }
      await blog.update(updates);
      return res.json({ success: true, data: blog });
    }

    let found = false;
    let updatedObj = null;

    updateStore((prev) => {
      const newBlogs = prev.blogs.map((b) => {
        if (b._id === id || b.slug === id || String(b.id) === id) {
          found = true;
          updatedObj = { ...b, ...updates };
          return updatedObj;
        }
        return b;
      });
      return { ...prev, blogs: newBlogs };
    });

    if (!found) {
      return res.status(404).json({ success: false, message: 'Blog not found' });
    }

    res.json({ success: true, data: updatedObj });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (getSQLStatus()) {
      const where = isNaN(id) ? { slug: id } : { id };
      await BlogSQL.destroy({ where });
      return res.json({ success: true, message: 'Blog post deleted successfully from SQL' });
    }

    updateStore((prev) => ({
      ...prev,
      blogs: prev.blogs.filter((b) => b._id !== id && b.slug !== id && String(b.id) !== id),
    }));

    res.json({ success: true, message: 'Blog post deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
