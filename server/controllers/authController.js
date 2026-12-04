import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { UserSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore } from '../data/store.js';

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'freelax_secret_key_agro_import_export_2026', {
    expiresIn: '30d',
  });
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const defaultAdminEmail = process.env.ADMIN_DEFAULT_EMAIL || 'admin@freelax.com';
    const defaultAdminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'Admin@123456';

    // Direct check for master admin credentials
    if (email.toLowerCase() === defaultAdminEmail.toLowerCase() && password === defaultAdminPassword) {
      const token = generateToken(1, 'admin');
      return res.json({
        success: true,
        token,
        user: {
          id: 1,
          name: 'Freelax Super Admin',
          email: defaultAdminEmail,
          role: 'admin',
        },
      });
    }

    if (getSQLStatus()) {
      const user = await UserSQL.findOne({ where: { email: email.toLowerCase() } });
      if (user && (await user.comparePassword(password))) {
        const token = generateToken(user.id, user.role);
        return res.json({
          success: true,
          token,
          user: { id: user.id, name: user.name, email: user.email, role: user.role },
        });
      }
    } else {
      const store = getStore();
      const user = store.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (user) {
        const match = await bcrypt.compare(password, user.password);
        if (match) {
          const token = generateToken(user._id || user.id, user.role);
          return res.json({
            success: true,
            token,
            user: { id: user._id || user.id, name: user.name, email: user.email, role: user.role },
          });
        }
      }
    }

    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

export const getMe = async (req, res) => {
  try {
    res.json({
      success: true,
      user: {
        id: req.user.id,
        role: req.user.role,
        email: process.env.ADMIN_DEFAULT_EMAIL || 'admin@freelax.com',
        name: 'Freelax Admin',
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
