import { SchemaSettingSQL } from '../models/sql/index.js';
import { getSQLStatus } from '../config/sqlDb.js';
import { getStore, updateStore } from '../data/store.js';

// Public endpoint: Fetch active schemas for a specific page route
export const getActivePageSchemas = async (req, res) => {
  try {
    const { page = 'all' } = req.query;

    let schemaSettings;
    if (getSQLStatus()) {
      schemaSettings = await SchemaSettingSQL.findOne();
    } else {
      schemaSettings = getStore().schemaSettings;
    }

    if (!schemaSettings) {
      return res.json({ success: true, schemas: [] });
    }

    const liveSchemas = [];

    // 1. Organization Schema
    if (schemaSettings.organizationSchema && schemaSettings.organizationSchema.isActive) {
      const org = schemaSettings.organizationSchema;
      liveSchemas.push({
        id: 'system_org',
        type: 'Organization',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: org.name,
          legalName: org.legalName,
          url: org.url,
          logo: org.logo,
          email: org.email,
          telephone: org.telephone,
          address: {
            '@type': 'PostalAddress',
            streetAddress: org.address?.streetAddress,
            addressLocality: org.address?.addressLocality,
            addressRegion: org.address?.addressRegion,
            postalCode: org.address?.postalCode,
            addressCountry: org.address?.addressCountry || 'IN',
          },
          sameAs: org.sameAs || [],
        },
      });
    }

    // 2. WebSite Schema
    if (schemaSettings.websiteSchema && schemaSettings.websiteSchema.isActive && (page === 'home' || page === 'all')) {
      const ws = schemaSettings.websiteSchema;
      liveSchemas.push({
        id: 'system_website',
        type: 'WebSite',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: ws.name,
          alternateName: ws.alternateName,
          url: ws.url,
          potentialAction: {
            '@type': 'SearchAction',
            target: ws.searchUrlTemplate,
            'query-input': 'required name=search_term_string',
          },
        },
      });
    }

    // 3. Custom Schemas
    if (schemaSettings.customSchemas && Array.isArray(schemaSettings.customSchemas)) {
      schemaSettings.customSchemas
        .filter((s) => s.isActive)
        .filter((s) => s.targetPage === 'all' || s.targetPage === page)
        .forEach((s) => {
          try {
            const parsed = typeof s.rawJsonLd === 'string' ? JSON.parse(s.rawJsonLd) : s.rawJsonLd;
            liveSchemas.push({
              id: s._id || s.id,
              type: s.schemaType || 'Custom',
              title: s.title,
              targetPage: s.targetPage,
              jsonLd: parsed,
            });
          } catch (e) {
            console.warn('Invalid custom schema JSON:', e.message);
          }
        });
    }

    res.json({ success: true, count: liveSchemas.length, schemas: liveSchemas });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: Get all schema settings
export const getAllSchemaSettings = async (req, res) => {
  try {
    if (getSQLStatus()) {
      let doc = await SchemaSettingSQL.findOne();
      if (!doc) {
        doc = await SchemaSettingSQL.create({});
      }
      return res.json({ success: true, data: doc });
    }
    const store = getStore();
    res.json({ success: true, data: store.schemaSettings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: Update organization / website schema
export const updateBaseSchemaSettings = async (req, res) => {
  try {
    const { organizationSchema, websiteSchema } = req.body;

    if (getSQLStatus()) {
      let doc = await SchemaSettingSQL.findOne();
      if (!doc) {
        doc = await SchemaSettingSQL.create({ organizationSchema, websiteSchema });
      } else {
        await doc.update({
          organizationSchema: organizationSchema || doc.organizationSchema,
          websiteSchema: websiteSchema || doc.websiteSchema,
        });
      }
      return res.json({ success: true, data: doc });
    }

    let updatedObj = null;
    updateStore((prev) => {
      updatedObj = {
        ...prev.schemaSettings,
        organizationSchema: organizationSchema || prev.schemaSettings.organizationSchema,
        websiteSchema: websiteSchema || prev.schemaSettings.websiteSchema,
      };
      return { ...prev, schemaSettings: updatedObj };
    });

    res.json({ success: true, data: updatedObj });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: Add custom schema
export const addCustomSchema = async (req, res) => {
  try {
    const { title, schemaType, targetPage, rawJsonLd, isActive, description } = req.body;

    if (!title || !rawJsonLd) {
      return res.status(400).json({ success: false, message: 'Title and raw JSON-LD are required' });
    }

    try {
      JSON.parse(rawJsonLd);
    } catch (e) {
      return res.status(400).json({ success: false, message: 'Invalid JSON-LD format. Please check syntax.' });
    }

    const newItem = {
      id: 'sch_' + Date.now(),
      _id: 'sch_' + Date.now(),
      title,
      schemaType: schemaType || 'Custom',
      targetPage: targetPage || 'all',
      rawJsonLd,
      isActive: isActive !== undefined ? isActive : true,
      description: description || '',
    };

    if (getSQLStatus()) {
      let doc = await SchemaSettingSQL.findOne();
      if (!doc) doc = await SchemaSettingSQL.create({});
      const customs = [...(doc.customSchemas || []), newItem];
      await doc.update({ customSchemas: customs });
      return res.status(201).json({ success: true, data: newItem });
    }

    updateStore((prev) => ({
      ...prev,
      schemaSettings: {
        ...prev.schemaSettings,
        customSchemas: [newItem, ...(prev.schemaSettings.customSchemas || [])],
      },
    }));

    res.status(201).json({ success: true, data: newItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: Update custom schema
export const updateCustomSchema = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, schemaType, targetPage, rawJsonLd, isActive, description } = req.body;

    if (rawJsonLd) {
      try {
        JSON.parse(rawJsonLd);
      } catch (e) {
        return res.status(400).json({ success: false, message: 'Invalid JSON-LD syntax' });
      }
    }

    if (getSQLStatus()) {
      const doc = await SchemaSettingSQL.findOne();
      if (!doc) return res.status(404).json({ success: false, message: 'Schema not found' });
      let updated = null;
      const customs = (doc.customSchemas || []).map((s) => {
        if (s._id === id || s.id === id) {
          updated = {
            ...s,
            title: title !== undefined ? title : s.title,
            schemaType: schemaType !== undefined ? schemaType : s.schemaType,
            targetPage: targetPage !== undefined ? targetPage : s.targetPage,
            rawJsonLd: rawJsonLd !== undefined ? rawJsonLd : s.rawJsonLd,
            isActive: isActive !== undefined ? isActive : s.isActive,
            description: description !== undefined ? description : s.description,
          };
          return updated;
        }
        return s;
      });
      await doc.update({ customSchemas: customs });
      return res.json({ success: true, data: updated });
    }

    let updated = null;
    updateStore((prev) => {
      const customs = (prev.schemaSettings.customSchemas || []).map((s) => {
        if (s._id === id || s.id === id) {
          updated = {
            ...s,
            title: title !== undefined ? title : s.title,
            schemaType: schemaType !== undefined ? schemaType : s.schemaType,
            targetPage: targetPage !== undefined ? targetPage : s.targetPage,
            rawJsonLd: rawJsonLd !== undefined ? rawJsonLd : s.rawJsonLd,
            isActive: isActive !== undefined ? isActive : s.isActive,
            description: description !== undefined ? description : s.description,
          };
          return updated;
        }
        return s;
      });
      return {
        ...prev,
        schemaSettings: {
          ...prev.schemaSettings,
          customSchemas: customs,
        },
      };
    });

    if (!updated) return res.status(404).json({ success: false, message: 'Schema not found' });
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin protected: Delete custom schema
export const deleteCustomSchema = async (req, res) => {
  try {
    const { id } = req.params;

    if (getSQLStatus()) {
      const doc = await SchemaSettingSQL.findOne();
      if (doc) {
        const customs = (doc.customSchemas || []).filter((s) => s._id?.toString() !== id && s.id !== id);
        await doc.update({ customSchemas: customs });
      }
      return res.json({ success: true, message: 'Schema removed successfully from SQL' });
    }

    updateStore((prev) => ({
      ...prev,
      schemaSettings: {
        ...prev.schemaSettings,
        customSchemas: (prev.schemaSettings.customSchemas || []).filter((s) => s._id !== id && s.id !== id),
      },
    }));

    res.json({ success: true, message: 'Schema removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
