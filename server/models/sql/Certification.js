import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/sqlDb.js';

export const CertificationSQL = sequelize.define(
  'Certification',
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
    shortCode: {
      type: DataTypes.STRING(50),
      defaultValue: '',
    },
    authority: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
    badge: {
      type: DataTypes.STRING(100),
      defaultValue: 'Verified Export',
    },
    regNumber: {
      type: DataTypes.STRING(150),
      defaultValue: '',
    },
    logoUrl: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    description: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    scope: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
    highlights: {
      type: DataTypes.JSON,
      defaultValue: [],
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
    tableName: 'certifications',
    timestamps: true,
  }
);
