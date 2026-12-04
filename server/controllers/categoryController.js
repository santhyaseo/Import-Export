import { CategorySQL, ProductSQL } from '../models/sql/index.js';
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

export const getCategories = async (req, res) => {
  try {
    if (getSQLStatus()) {
      const categories = await CategorySQL.findAll({
        order: [['order', 'ASC'], ['name', 'ASC']],
      });
      return res.json({ success: true, count: categories.length, data: categories });
    }
    const store = getStore();
    res.json({ success: true, count: store.categories.length, data: store.categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCategoryBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    if (getSQLStatus()) {
      const category = await CategorySQL.findOne({ where: { slug } });
      if (!category) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
      const products = await ProductSQL.findAll({
        where: { categorySlug: slug, status: 'active' },
        order: [['order', 'ASC']],
      });
      return res.json({
        success: true,
        data: { ...category.toJSON(), products },
      });
    }

    const store = getStore();
    const category = store.categories.find((c) => c.slug === slug || c._id === slug || String(c.id) === slug);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    const products = store.products.filter((p) => p.categorySlug === slug);

    res.json({ success: true, data: { ...category, products } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, description, image, featured, order } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required' });
    }

    const slug = req.body.slug ? slugify(req.body.slug) : slugify(name);

    if (getSQLStatus()) {
      const exists = await CategorySQL.findOne({ where: { slug } });
      if (exists) {
        return res.status(400).json({ success: false, message: 'Category slug already exists' });
      }
      const newCat = await CategorySQL.create({
        name,
        slug,
        description: description || '',
        image: image || '',
        featured: Boolean(featured),
        order: Number(order) || 0,
      });
      return res.status(201).json({ success: true, data: newCat });
    }

    const newCat = {
      _id: 'cat_' + Date.now(),
      id: Date.now(),
      name,
      slug,
      description: description || '',
      image: image || '',
      featured: Boolean(featured),
      order: Number(order) || 0,
      createdAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      categories: [...prev.categories, newCat],
    }));

    res.status(201).json({ success: true, data: newCat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.name && !updates.slug) {
      updates.slug = slugify(updates.name);
    }

    if (getSQLStatus()) {
      const where = isNaN(id) ? { slug: id } : { id };
      const cat = await CategorySQL.findOne({ where });
      if (!cat) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
      await cat.update(updates);
      return res.json({ success: true, data: cat });
    }

    let found = false;
    let updatedCat = null;

    updateStore((prev) => {
      const newCats = prev.categories.map((c) => {
        if (c._id === id || c.slug === id || String(c.id) === id) {
          found = true;
          updatedCat = { ...c, ...updates };
          return updatedCat;
        }
        return c;
      });
      return { ...prev, categories: newCats };
    });

    if (!found) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    res.json({ success: true, data: updatedCat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    if (getSQLStatus()) {
      const where = isNaN(id) ? { slug: id } : { id };
      await CategorySQL.destroy({ where });
      return res.json({ success: true, message: 'Category deleted successfully from SQL' });
    }

    updateStore((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c._id !== id && c.slug !== id && String(c.id) !== id),
    }));

    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
