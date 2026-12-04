import { CtaBannerSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore, updateStore } from '../data/store.js';

// Public: Get active CTA banners (optionally filtered for a specific page)
export const getCtaBanners = async (req, res) => {
  try {
    const { page, all } = req.query;

    if (getSQLStatus()) {
      const where = all === 'true' ? {} : { isActive: true };
      let ctas = await CtaBannerSQL.findAll({
        where,
        order: [['order', 'ASC'], ['id', 'ASC']],
      });
      if (page && all !== 'true') {
        // Prefer page-specific CTA if exists, else fallback to 'all'
        const specific = ctas.filter((c) => c.targetPage === page);
        const globalCtas = ctas.filter((c) => c.targetPage === 'all');
        ctas = specific.length > 0 ? specific : globalCtas;
      }
      return res.json({ success: true, count: ctas.length, data: ctas });
    }

    const store = getStore();
    let ctas = store.ctaBanners || [];
    if (all !== 'true') {
      ctas = ctas.filter((c) => c.isActive !== false);
      if (page) {
        const specific = ctas.filter((c) => c.targetPage === page);
        const globalCtas = ctas.filter((c) => c.targetPage === 'all');
        ctas = specific.length > 0 ? specific : globalCtas;
      }
    }
    ctas = [...ctas].sort((a, b) => (a.order || 0) - (b.order || 0));
    res.json({ success: true, count: ctas.length, data: ctas });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCtaBanner = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.title) {
      return res.status(400).json({ success: false, message: 'CTA Banner title is required' });
    }

    if (getSQLStatus()) {
      const created = await CtaBannerSQL.create(payload);
      return res.status(201).json({ success: true, data: created });
    }

    const newCta = {
      _id: 'cta_' + Date.now(),
      id: Date.now(),
      badge: payload.badge || 'Immediate Proforma & CIF Rates',
      title: payload.title,
      subtitle: payload.subtitle || '',
      primaryButtonText: payload.primaryButtonText || 'Send RFQ Inquiry Now',
      primaryButtonLink: payload.primaryButtonLink || '/contact',
      secondaryButtonText: payload.secondaryButtonText || 'Browse Full Catalog',
      secondaryButtonLink: payload.secondaryButtonLink || '/products',
      targetPage: payload.targetPage || 'all',
      themeVariant: payload.themeVariant || 'forest',
      isActive: payload.isActive !== undefined ? payload.isActive : true,
      order: Number(payload.order) || 0,
      createdAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      ctaBanners: [...(prev.ctaBanners || []), newCta],
    }));

    res.status(201).json({ success: true, data: newCta });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCtaBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (getSQLStatus()) {
      const cta = await CtaBannerSQL.findByPk(id);
      if (!cta) return res.status(404).json({ success: false, message: 'CTA Banner not found' });
      await cta.update(updates);
      return res.json({ success: true, data: cta });
    }

    let found = false;
    let updatedObj = null;

    updateStore((prev) => {
      const next = (prev.ctaBanners || []).map((c) => {
        if (c._id === id || String(c.id) === String(id)) {
          found = true;
          updatedObj = { ...c, ...updates };
          return updatedObj;
        }
        return c;
      });
      return { ...prev, ctaBanners: next };
    });

    if (!found) return res.status(404).json({ success: false, message: 'CTA Banner not found' });
    res.json({ success: true, data: updatedObj });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCtaBanner = async (req, res) => {
  try {
    const { id } = req.params;

    if (getSQLStatus()) {
      await CtaBannerSQL.destroy({ where: { id } });
      return res.json({ success: true, message: 'CTA Banner deleted from SQL' });
    }

    updateStore((prev) => ({
      ...prev,
      ctaBanners: (prev.ctaBanners || []).filter((c) => c._id !== id && String(c.id) !== String(id)),
    }));

    res.json({ success: true, message: 'CTA Banner deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
