import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectSQL } from './config/sqlDb.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import homeRoutes from './routes/homeRoutes.js';
import schemaRoutes from './routes/schemaRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import certificationRoutes from './routes/certificationRoutes.js';
import ctaRoutes from './routes/ctaRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to SQL Database (MySQL / MariaDB via Sequelize)
connectSQL();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'Freelax International API (SQL Edition)',
    dbDialect: 'MySQL / SQL',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/schemas', schemaRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/certifications', certificationRoutes);
app.use('/api/ctas', ctaRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`  Freelax International SQL Server listening on http://localhost:${PORT}`);
});
