import express from 'express';
import { getHomeData, updateHomeData } from '../controllers/homeController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getHomeData);
router.put('/', protect, updateHomeData);

export default router;
