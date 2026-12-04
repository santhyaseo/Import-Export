import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/sqlDb.js';

export const BlogSQL = sequelize.define(
  'Blog',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    excerpt: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    content: {
      type: DataTypes.TEXT('long'),
      allowNull: false,
    },
    coverImage: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    category: {
      type: DataTypes.STRING(255),
      defaultValue: 'Agro Export Insights',
    },
    author: {
      type: DataTypes.STRING(255),
      defaultValue: 'Freelax International Market Desk',
    },
    readTime: {
      type: DataTypes.STRING(100),
      defaultValue: '5 min read',
    },
    tags: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    metaTitle: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
    metaDescription: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    isPublished: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'blogs',
    timestamps: true,
  }
);
