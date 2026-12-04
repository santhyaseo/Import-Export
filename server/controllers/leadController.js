import { LeadSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore, updateStore } from '../data/store.js';

// Public endpoint: Submit inquiry / Contact form
export const createLead = async (req, res) => {
  try {
    const { name, email, phone, company, country, productInquired, quantityNeeded, targetPort, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please provide Name, Email, and Message' });
    }

    if (getSQLStatus()) {
      const newLead = await LeadSQL.create({
        name,
        email,
        phone: phone || '',
        company: company || '',
        country: country || 'International',
        productInquired: productInquired || 'General Inquiry',
        quantityNeeded: quantityNeeded || '',
        targetPort: targetPort || '',
        message,
        status: 'New',
      });
      return res.status(201).json({
        success: true,
        message: 'Thank you! Your inquiry has been received. Our export desk will contact you within 24 hours.',
        data: newLead,
      });
    }

    const newLead = {
      _id: 'lead_' + Date.now(),
      id: Date.now(),
      name,
      email,
      phone: phone || '',
      company: company || '',
      country: country || 'International',
      productInquired: productInquired || 'General Inquiry',
      quantityNeeded: quantityNeeded || '',
      targetPort: targetPort || '',
      message,
      status: 'New',
      notes: '',
      createdAt: new Date().toISOString(),
    };

    updateStore((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
    }));

    res.status(201).json({
      success: true,
      message: 'Thank you! Your inquiry has been received. Our export desk will contact you within 24 hours.',
      data: newLead,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: View all inquiries/leads
export const getLeads = async (req, res) => {
  try {
    if (getSQLStatus()) {
      const leads = await LeadSQL.findAll({ order: [['createdAt', 'DESC']] });
      return res.json({ success: true, count: leads.length, data: leads });
    }
    const store = getStore();
    res.json({ success: true, count: store.leads.length, data: store.leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: Update lead status & notes
export const updateLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    if (getSQLStatus()) {
      const where = isNaN(id) ? { id: 0 } : { id };
      const lead = await LeadSQL.findOne({ where });
      if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
      await lead.update({
        status: status || lead.status,
        notes: notes !== undefined ? notes : lead.notes,
      });
      return res.json({ success: true, data: lead });
    }

    let updatedObj = null;
    updateStore((prev) => {
      const newLeads = prev.leads.map((l) => {
        if (l._id === id || String(l.id) === id) {
          updatedObj = { ...l, status: status || l.status, notes: notes !== undefined ? notes : l.notes };
          return updatedObj;
        }
        return l;
      });
      return { ...prev, leads: newLeads };
    });

    if (!updatedObj) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, data: updatedObj });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: Delete lead
export const deleteLead = async (req, res) => {
  try {
    const { id } = req.params;

    if (getSQLStatus()) {
      const where = isNaN(id) ? { id: 0 } : { id };
      await LeadSQL.destroy({ where });
      return res.json({ success: true, message: 'Lead removed successfully from SQL' });
    }

    updateStore((prev) => ({
      ...prev,
      leads: prev.leads.filter((l) => l._id !== id && String(l.id) !== id),
    }));

    res.json({ success: true, message: 'Lead removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
