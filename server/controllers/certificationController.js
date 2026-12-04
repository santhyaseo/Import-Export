import { CertificationSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore, updateStore } from '../data/store.js';

export const getCertifications = async (req, res) => {
  try {
    const showAll = req.query.all === 'true';

    if (getSQLStatus()) {
      const where = showAll ? {} : { isActive: true };
      const certs = await CertificationSQL.findAll({
        where,
        order: [['order', 'ASC'], ['id', 'ASC']],
      });
      return res.json({ success: true, count: certs.length, data: certs });
    }

    const store = getStore();
    let certs = store.certifications || [];
    if (!showAll) {
      certs = certs.filter((c) => c.isActive !== false);
    }
    certs = [...certs].sort((a, b) => (a.order || 0) - (b.order || 0));
    res.json({ success: true, count: certs.length, data: certs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCertification = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.title) {
      return res.status(400).json({ success: false, message: 'Certification title is required' });
    }

    if (getSQLStatus()) {
      const created = await CertificationSQL.create(payload);
      return res.status(201).json({ success: true, data: created });
    }

    const newCert = {
      _id: 'cert_' + Date.now(),
      id: Date.now(),
      shortCode: payload.shortCode || payload.title.slice(0, 12).toUpperCase(),
      authority: payload.authority || '',
      badge: payload.badge || 'Verified Export',
      regNumber: payload.regNumber || '',
      logoUrl: payload.logoUrl || '',
      description: payload.description || '',
      scope: payload.scope || '',
      highlights: Array.isArray(payload.highlights) ? payload.highlights : [],
      isActive: payload.isActive !== undefined ? payload.isActive : true,
      order: Number(payload.order) || 0,
      ...payload,
      createdAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      certifications: [...(prev.certifications || []), newCert],
    }));

    res.status(201).json({ success: true, data: newCert });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCertification = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (getSQLStatus()) {
      const cert = await CertificationSQL.findByPk(id);
      if (!cert) {
        return res.status(404).json({ success: false, message: 'Certification not found' });
      }
      await cert.update(updates);
      return res.json({ success: true, data: cert });
    }

    let found = false;
    let updatedCert = null;

    updateStore((prev) => {
      const next = (prev.certifications || []).map((c) => {
        if (c._id === id || String(c.id) === String(id)) {
          found = true;
          updatedCert = { ...c, ...updates };
          return updatedCert;
        }
        return c;
      });
      return { ...prev, certifications: next };
    });

    if (!found) {
      return res.status(404).json({ success: false, message: 'Certification not found' });
    }

    res.json({ success: true, data: updatedCert });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCertification = async (req, res) => {
  try {
    const { id } = req.params;

    if (getSQLStatus()) {
      await CertificationSQL.destroy({ where: { id } });
      return res.json({ success: true, message: 'Certification deleted from SQL' });
    }

    updateStore((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).filter((c) => c._id !== id && String(c.id) !== String(id)),
    }));

    res.json({ success: true, message: 'Certification deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
