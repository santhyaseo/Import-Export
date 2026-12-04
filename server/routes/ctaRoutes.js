import express from 'express';
import {
  getCtaBanners,
  createCtaBanner,
  updateCtaBanner,
  deleteCtaBanner,
} from '../controllers/ctaController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getCtaBanners);
router.post('/', protect, createCtaBanner);
router.put('/:id', protect, updateCtaBanner);
router.delete('/:id', protect, deleteCtaBanner);

export default router;
