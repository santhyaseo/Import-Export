import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/sqlDb.js';

export const ProductSQL = sequelize.define(
  'Product',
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
    category: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    categorySlug: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    shortDescription: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    fullDescription: {
      type: DataTypes.TEXT('long'),
      defaultValue: '',
    },
    primaryImage: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    originCountry: {
      type: DataTypes.STRING(255),
      defaultValue: 'India',
    },
    hsCode: {
      type: DataTypes.STRING(100),
      defaultValue: '',
    },
    minOrderQuantity: {
      type: DataTypes.STRING(255),
      defaultValue: '1x20ft Container (approx 25 MT)',
    },
    packagingOptions: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    specifications: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    keyHighlights: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    applications: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    shelfLife: {
      type: DataTypes.STRING(150),
      defaultValue: '12 - 24 Months (Cool & Dry Storage)',
    },
    storageConditions: {
      type: DataTypes.STRING(255),
      defaultValue: 'Store in cool, dry, ventilated warehouse away from direct sunlight & moisture.',
    },
    loadingPorts: {
      type: DataTypes.STRING(255),
      defaultValue: 'Mundra (INMUN), Kandla (INIXY) & Nhava Sheva (INNSA)',
    },
    containerLoadability: {
      type: DataTypes.STRING(255),
      defaultValue: '20ft FCL: 24-25 MT | 40ft FCL: 27-28 MT',
    },
    supplyCapacity: {
      type: DataTypes.STRING(255),
      defaultValue: '500+ Metric Tons / Month (Year-Round Stock)',
    },
    harvestSeason: {
      type: DataTypes.STRING(255),
      defaultValue: 'Year-Round Supply (Current Crop Available)',
    },
    incoterms: {
      type: DataTypes.STRING(255),
      defaultValue: 'FOB (Mundra / JNPT), CFR, CIF Destination Port',
    },
    paymentTerms: {
      type: DataTypes.STRING(255),
      defaultValue: '100% Irrevocable L/C at Sight or Advance T/T',
    },
    supplyAvailabilityNote: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    supplyCalendar: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    whyChooseItems: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    productFaqs: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    featuredInSlider: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    isFeatured: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    metaTitle: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
    metaDescription: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
    status: {
      type: DataTypes.ENUM('active', 'draft'),
      defaultValue: 'active',
    },
    order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: 'products',
    timestamps: true,
  }
);
