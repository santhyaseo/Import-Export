import { ProductSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore, updateStore } from '../data/store.js';
import { Op } from 'sequelize';

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');

// Get all products with query filtering
export const getProducts = async (req, res) => {
  try {
    const { category, search, sliderOnly, featured } = req.query;

    if (getSQLStatus()) {
      const where = { status: 'active' };
      if (category) where.categorySlug = category;
      if (sliderOnly === 'true') where.featuredInSlider = true;
      if (featured === 'true') where.isFeatured = true;
      if (search) {
        where[Op.or] = [
          { title: { [Op.like]: `%${search}%` } },
          { shortDescription: { [Op.like]: `%${search}%` } },
        ];
      }
      const products = await ProductSQL.findAll({
        where,
        order: [['order', 'ASC'], ['createdAt', 'DESC']],
      });
      return res.json({ success: true, count: products.length, data: products });
    }

    // In-memory fallback
    const store = getStore();
    let prods = [...store.products];

    if (category) {
      prods = prods.filter((p) => p.categorySlug === category);
    }
    if (sliderOnly === 'true') {
      prods = prods.filter((p) => p.featuredInSlider);
    }
    if (featured === 'true') {
      prods = prods.filter((p) => p.isFeatured);
    }
    if (search) {
      const q = search.toLowerCase();
      prods = prods.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, count: prods.length, data: prods });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single product by slug
export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (getSQLStatus()) {
      const product = await ProductSQL.findOne({ where: { slug } });
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      return res.json({ success: true, data: product });
    }

    const store = getStore();
    const product = store.products.find((p) => p.slug === slug || p._id === slug || String(p.id) === slug);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create product
export const createProduct = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.title || !payload.category) {
      return res.status(400).json({ success: false, message: 'Title and Category are required' });
    }

    const slug = payload.slug ? slugify(payload.slug) : slugify(payload.title);

    if (getSQLStatus()) {
      const existing = await ProductSQL.findOne({ where: { slug } });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Product with this slug/title already exists' });
      }
      const newProduct = await ProductSQL.create({ ...payload, slug });
      return res.status(201).json({ success: true, data: newProduct });
    }

    const newProduct = {
      _id: 'prod_' + Date.now(),
      id: Date.now(),
      ...payload,
      slug,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
    }));

    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.title && !updates.slug) {
      updates.slug = slugify(updates.title);
    }

    if (getSQLStatus()) {
      const where = isNaN(id) ? { slug: id } : { id };
      const product = await ProductSQL.findOne({ where });
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }
      await product.update(updates);
      return res.json({ success: true, data: product });
    }

    let found = false;
    let updatedObj = null;

    updateStore((prev) => {
      const newProds = prev.products.map((p) => {
        if (p._id === id || p.slug === id || String(p.id) === id) {
          found = true;
          updatedObj = { ...p, ...updates, updatedAt: new Date().toISOString() };
          return updatedObj;
        }
        return p;
      });
      return { ...prev, products: newProds };
    });

    if (!found) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, data: updatedObj });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (getSQLStatus()) {
      const where = isNaN(id) ? { slug: id } : { id };
      await ProductSQL.destroy({ where });
      return res.json({ success: true, message: 'Product deleted successfully from SQL' });
    }

    updateStore((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p._id !== id && p.slug !== id && String(p.id) !== id),
    }));

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
