import express from 'express';
import {
  getActivePageSchemas,
  getAllSchemaSettings,
  updateBaseSchemaSettings,
  addCustomSchema,
  updateCustomSchema,
  deleteCustomSchema,
} from '../controllers/schemaController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/active', getActivePageSchemas); // Public live injection
router.get('/all', protect, getAllSchemaSettings);
router.put('/base', protect, updateBaseSchemaSettings);
router.post('/custom', protect, addCustomSchema);
router.put('/custom/:id', protect, updateCustomSchema);
router.delete('/custom/:id', protect, deleteCustomSchema);

export default router;
