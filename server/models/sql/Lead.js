import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/sqlDb.js';

export const LeadSQL = sequelize.define(
  'Lead',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(100),
      defaultValue: '',
    },
    company: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
    country: {
      type: DataTypes.STRING(100),
      defaultValue: 'International',
    },
    productInquired: {
      type: DataTypes.STRING(255),
      defaultValue: 'General Inquiry',
    },
    quantityNeeded: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
    targetPort: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('New', 'In Progress', 'Quotation Sent', 'Closed', 'Archived'),
      defaultValue: 'New',
    },
    notes: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
  },
  {
    tableName: 'leads',
    timestamps: true,
  }
);
