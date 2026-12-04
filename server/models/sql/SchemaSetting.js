import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/sqlDb.js';

export const SchemaSettingSQL = sequelize.define(
  'SchemaSetting',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    organizationSchema: {
      type: DataTypes.JSON,
      defaultValue: {
        name: 'Freelax International',
        legalName: 'Freelax International Exim LLP',
        url: 'https://freelaxinternational.com',
        logo: 'https://freelaxinternational.com/logo.png',
        email: 'export@freelaxinternational.com',
        telephone: '+91 98765 43210',
        address: {
          streetAddress: 'APMC Market Yard, Highway Road',
          addressLocality: 'Unjha / Ahmedabad',
          addressRegion: 'Gujarat',
          postalCode: '384170',
          addressCountry: 'IN',
        },
        sameAs: [],
        isActive: true,
      },
    },
    websiteSchema: {
      type: DataTypes.JSON,
      defaultValue: {
        name: 'Freelax International',
        alternateName: 'Freelax Agro Exim',
        url: 'https://freelaxinternational.com',
        searchUrlTemplate: 'https://freelaxinternational.com/products?search={search_term_string}',
        isActive: true,
      },
    },
    customSchemas: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
  },
  {
    tableName: 'schema_settings',
    timestamps: true,
  }
);
