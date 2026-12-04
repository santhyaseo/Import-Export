import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/sqlDb.js';

export const CtaBannerSQL = sequelize.define(
  'CtaBanner',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    badge: {
      type: DataTypes.STRING(150),
      defaultValue: 'Immediate Proforma & CIF Rates',
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    subtitle: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    primaryButtonText: {
      type: DataTypes.STRING(120),
      defaultValue: 'Send RFQ Inquiry Now',
    },
    primaryButtonLink: {
      type: DataTypes.STRING(255),
      defaultValue: '/contact',
    },
    secondaryButtonText: {
      type: DataTypes.STRING(120),
      defaultValue: 'Browse Full Catalog',
    },
    secondaryButtonLink: {
      type: DataTypes.STRING(255),
      defaultValue: '/products',
    },
    targetPage: {
      type: DataTypes.STRING(60),
      defaultValue: 'all', // all, home, products, single-product, categories, blogs, single-blog, about, certifications, contact
    },
    themeVariant: {
      type: DataTypes.ENUM('forest', 'sage', 'sand'),
      defaultValue: 'forest',
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: 'cta_banners',
    timestamps: true,
  }
);
