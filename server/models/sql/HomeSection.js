import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/sqlDb.js';

export const HomeSectionSQL = sequelize.define(
  'HomeSection',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    seo: {
      type: DataTypes.JSON,
      defaultValue: {
        metaTitle: 'Freelax International | Premium Grain & Agro Commodity Exporter',
        metaDescription: 'Leading exporter of Basmati Rice, Wheat, Millets, Pulses, and Agro commodities from India.',
        metaKeywords: 'grain export, agro commodities, basmati rice export, freelax international',
      },
    },
    hero: {
      type: DataTypes.JSON,
      defaultValue: {
        badge: '  Trusted Global Agro Export Partner',
        title: 'Premium Quality Grains & Agro Commodities Exported Worldwide',
        subtitle: 'Connecting international markets with certified Indian agricultural produce.',
        primaryCtaText: 'Explore Commodities',
        primaryCtaLink: '/products',
        secondaryCtaText: 'Request Quick Quote',
        secondaryCtaLink: '/contact',
        stats: [
          { value: '25+', label: 'Countries Served' },
          { value: '50K+', label: 'Metric Tons Exported' },
          { value: '99.8%', label: 'Purity Standard' },
          { value: '100%', label: 'FSSAI & APEDA Certified' },
        ],
      },
    },
    featuresGrid: {
      type: DataTypes.JSON,
      defaultValue: {
        title: 'Why Global Importers Choose Freelax International',
        subtitle: 'Uncompromising agricultural quality, transparent logistics, and direct farm sourcing.',
        items: [],
      },
    },
    exportProcess: {
      type: DataTypes.JSON,
      defaultValue: {
        title: 'Our Step-by-Step Export Process',
        subtitle: 'A transparent, verified workflow from buyer inquiry to clean vessel discharge.',
        steps: [],
      },
    },
    certificationsSection: {
      type: DataTypes.JSON,
      defaultValue: {
        badge: 'Verified Global Compliance',
        title: 'Verified Indian Export Registrations & Trade Documentation',
        subtitle: 'Registered and audited by apex Indian and international trade authorities for smooth customs clearance.',
      },
    },
    blogsSection: {
      type: DataTypes.JSON,
      defaultValue: {
        badge: 'Trade Knowledge & Export Blogs',
        title: 'Related Export Blogs',
        subtitle: 'Practical guides on grain quality standards, global demand trends, and international shipping.',
        maxDisplay: 3,
        isVisible: true,
      },
    },
    faqs: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
  },
  {
    tableName: 'home_sections',
    timestamps: true,
  }
);
