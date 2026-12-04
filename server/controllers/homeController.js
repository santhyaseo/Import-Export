import { HomeSectionSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore, updateStore } from '../data/store.js';

// Get home page sections & SEO
export const getHomeData = async (req, res) => {
  try {
    if (getSQLStatus()) {
      let home = await HomeSectionSQL.findOne();
      if (!home) {
        home = await HomeSectionSQL.create({});
      }
      return res.json({ success: true, data: home });
    }
    const store = getStore();
    res.json({ success: true, data: store.homeSection });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update home sections, faqs, grid, title & meta
export const updateHomeData = async (req, res) => {
  try {
    const updates = req.body;

    if (getSQLStatus()) {
      let home = await HomeSectionSQL.findOne();
      if (!home) {
        home = await HomeSectionSQL.create(updates);
      } else {
        await home.update(updates);
      }
      return res.json({ success: true, message: 'Homepage sections updated successfully in SQL', data: home });
    }

    let updatedObj = null;
    updateStore((prev) => {
      updatedObj = { ...prev.homeSection, ...updates };
      return { ...prev, homeSection: updatedObj };
    });

    res.json({ success: true, message: 'Homepage sections updated successfully', data: updatedObj });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
