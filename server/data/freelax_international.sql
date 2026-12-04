-- Freelax International Agro Import-Export MySQL Database Dump
-- Compatible with MySQL 5.7, 8.0, 8.4, MariaDB 10+
-- Database: freelax_international

CREATE DATABASE IF NOT EXISTS `freelax_international` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `freelax_international`;

-- 1. Table structure for categories
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `description` TEXT,
  `image` TEXT,
  `featured` TINYINT(1) DEFAULT 0,
  `order` INT DEFAULT 0,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed data for categories
INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `image`, `featured`, `order`) VALUES
(1, 'Basmati & Non-Basmati Rice', 'rice', 'Export-grade long grain Basmati, 1121, 1509, Pusa, Sugandha, and Sona Masoori with Sortex cleaning.', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', 1, 1),
(2, 'Wheat & Coarse Grains', 'grains-wheat', 'Premium Sharbati, Lokwan, Milling Wheat, Yellow Maize, and Barley sourced from rich agricultural belts.', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80', 1, 2),
(3, 'Millets & Ancient Supergrains', 'millets', 'Gluten-free nutrient-dense Pearl Millet (Bajra), Sorghum (Jowar), Finger Millet (Ragi).', 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80', 1, 3),
(4, 'Pulses & Lentils', 'pulses-lentils', 'High-protein Chickpeas (Kabuli Chana), Red Lentils, Green Moong, Black Matpe, and Pigeon Peas.', 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=800&q=80', 1, 4),
(5, 'Oil Seeds & Spices', 'oil-seeds-spices', 'Natural & Hulled White Sesame Seeds, Cumin Seeds (Jeera), Coriander, Mustard, and Groundnuts.', 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80', 1, 5);

-- 2. Table structure for products
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `category` VARCHAR(255) NOT NULL,
  `categorySlug` VARCHAR(255) NOT NULL,
  `shortDescription` TEXT,
  `fullDescription` LONGTEXT,
  `primaryImage` TEXT,
  `images` JSON,
  `originCountry` VARCHAR(255) DEFAULT 'India',
  `hsCode` VARCHAR(100) DEFAULT '',
  `minOrderQuantity` VARCHAR(255) DEFAULT '1x20ft Container (approx 25 MT)',
  `packagingOptions` JSON,
  `specifications` JSON,
  `featuredInSlider` TINYINT(1) DEFAULT 1,
  `isFeatured` TINYINT(1) DEFAULT 1,
  `metaTitle` VARCHAR(255) DEFAULT '',
  `metaDescription` TEXT,
  `status` ENUM('active', 'draft') DEFAULT 'active',
  `order` INT DEFAULT 0,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed data for products
INSERT INTO `products` (`id`, `title`, `slug`, `category`, `categorySlug`, `shortDescription`, `fullDescription`, `primaryImage`, `originCountry`, `hsCode`, `minOrderQuantity`, `packagingOptions`, `specifications`, `featuredInSlider`) VALUES
(1, '1121 Steam Basmati Rice (XXL Long Grain)', '1121-steam-basmati-rice', 'Basmati & Non-Basmati Rice', 'rice', 'World-renowned extra long grain Indian Basmati rice with exquisite aroma and 8.35mm raw length.', 'Freelax International proudly exports authentic 1121 Steam Basmati Rice. Sourced directly from certified paddy growers in Haryana and Punjab, this grain undergoes gentle steam processing.', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=80', 'India (Punjab Belt)', '10063020', '1x20ft Container (approx 25 MT)', '[\"25kg PP Bags\", \"50kg PP Bags\", \"BOPP Bags\"]', '[{\"label\":\"Grain Length\",\"value\":\"8.35 mm - 8.40 mm\"},{\"label\":\"Moisture\",\"value\":\"Under 12.5% Max\"},{\"label\":\"Purity\",\"value\":\"95% Min\"}]', 1),
(2, 'Premium Sharbati Golden Wheat (MP Origin)', 'premium-sharbati-golden-wheat', 'Wheat & Coarse Grains', 'grains-wheat', 'Regarded as the Queen of Wheat, Sharbati features heavy amber lustrous kernels with high gluten index.', 'Cultivated in the black soils of Madhya Pradesh, Sharbati wheat produces the softest flatbreads. Double sortex cleaned with zero foreign matter.', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1000&q=80', 'India (Madhya Pradesh)', '10019910', '1x20ft Container (approx 24 MT)', '[\"25kg PP Bags\", \"50kg Jute Bags\"]', '[{\"label\":\"Protein Content\",\"value\":\"12.5% - 13.5% Min\"},{\"label\":\"Moisture\",\"value\":\"11.0% Max\"}]', 1),
(3, 'Green Pearl Millet / Bajra (Export Grade)', 'green-pearl-millet-bajra', 'Millets & Ancient Supergrains', 'millets', 'Rich in iron, dietary fiber, and essential amino acids, our pearl millet is machine sorted.', 'Pearl Millet (Bajra) is one of India’s most resilient supergrains. Sourced from Gujarat and Rajasthan, cleaned using modern vibration aspirators.', 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1000&q=80', 'India (Gujarat)', '10082100', '1x20ft Container (approx 25 MT)', '[\"25kg PP Bags\", \"50kg PP Bags\"]', '[{\"label\":\"Moisture\",\"value\":\"12% Max\"},{\"label\":\"Purity\",\"value\":\"99% Min\"}]', 1);

-- 3. Table structure for blogs
DROP TABLE IF EXISTS `blogs`;
CREATE TABLE `blogs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `excerpt` TEXT,
  `content` LONGTEXT NOT NULL,
  `coverImage` TEXT,
  `category` VARCHAR(255) DEFAULT 'Agro Export Insights',
  `author` VARCHAR(255) DEFAULT 'Freelax International Market Desk',
  `readTime` VARCHAR(100) DEFAULT '5 min read',
  `tags` JSON,
  `metaTitle` VARCHAR(255) DEFAULT '',
  `metaDescription` TEXT,
  `isPublished` TINYINT(1) DEFAULT 1,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed data for blogs
INSERT INTO `blogs` (`id`, `title`, `slug`, `excerpt`, `content`, `coverImage`, `category`, `author`, `readTime`, `tags`) VALUES
(1, 'Essential Guide to Sourcing Basmati Rice from India: Standards & Moisture Guidelines', 'guide-sourcing-basmati-rice-india', 'Learn key parameters international grain buyers evaluate: elongation ratio, moisture limits, and Sortex grading.', '### Sourcing Indian Basmati Rice\n\nIndia accounts for over 70% of global Basmati production. Quality evaluation requires checking raw length, moisture limits under 12.5%, and Sortex grading.', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80', 'Agro Export Insights', 'Freelax Research Team', '5 min read', '[\"Basmati Rice\", \"Export Quality\"]');

-- 4. Table structure for leads
DROP TABLE IF EXISTS `leads`;
CREATE TABLE `leads` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100) DEFAULT '',
  `company` VARCHAR(255) DEFAULT '',
  `country` VARCHAR(100) DEFAULT 'International',
  `productInquired` VARCHAR(255) DEFAULT 'General Inquiry',
  `quantityNeeded` VARCHAR(255) DEFAULT '',
  `targetPort` VARCHAR(255) DEFAULT '',
  `message` TEXT NOT NULL,
  `status` ENUM('New', 'In Progress', 'Quotation Sent', 'Closed', 'Archived') DEFAULT 'New',
  `notes` TEXT,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed data for leads
INSERT INTO `leads` (`id`, `name`, `email`, `phone`, `company`, `country`, `productInquired`, `quantityNeeded`, `targetPort`, `message`, `status`) VALUES
(1, 'Ahmed Al Mansoor', 'a.mansoor@gulfgrains.ae', '+971 50 123 4567', 'Gulf Grains Trading LLC', 'United Arab Emirates', '1121 Steam Basmati Rice (XXL Long Grain)', '4x20ft Containers (100 MT)', 'Jebel Ali Port, Dubai', 'Looking for 1121 Steam Basmati Rice 8.35mm in 25kg BOPP bags with private label.', 'New');

-- 5. Table structure for home_sections
DROP TABLE IF EXISTS `home_sections`;
CREATE TABLE `home_sections` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `seo` JSON,
  `hero` JSON,
  `featuresGrid` JSON,
  `exportProcess` JSON,
  `faqs` JSON,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Table structure for schema_settings
DROP TABLE IF EXISTS `schema_settings`;
CREATE TABLE `schema_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `organizationSchema` JSON,
  `websiteSchema` JSON,
  `customSchemas` JSON,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Table structure for users
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'manager') DEFAULT 'admin',
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed default admin user (Password: Admin@123456)
INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`) VALUES
(1, 'Freelax Admin', 'admin@freelax.com', '$2a$10$wEeVg0a/FpC1hPshF4P61O8QcO8q4d0fGg3K3w9Uo9i3o1l7y9U4i', 'admin');

-- 8. Table structure for certifications
DROP TABLE IF EXISTS `certifications`;
CREATE TABLE `certifications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `shortCode` VARCHAR(50) DEFAULT '',
  `authority` VARCHAR(255) DEFAULT '',
  `badge` VARCHAR(100) DEFAULT 'Verified Export',
  `regNumber` VARCHAR(150) DEFAULT '',
  `logoUrl` TEXT,
  `description` TEXT,
  `scope` VARCHAR(255) DEFAULT '',
  `highlights` JSON,
  `isActive` TINYINT(1) DEFAULT 1,
  `order` INT DEFAULT 0,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `certifications` (`id`, `title`, `shortCode`, `authority`, `badge`, `regNumber`, `description`, `scope`, `highlights`, `isActive`, `order`) VALUES
(1, 'APEDA Registered Exporter', 'APEDA', 'Ministry of Commerce & Industry, Govt. of India', 'Mandatory Export Apex', 'RCMC / APEDA / AGRO-2026', 'Authorized exporter of Basmati Rice, coarse grains, and agricultural produce.', 'Basmati Rice, Wheat, Millets, Pulses & Grains', '[\"Authorized RCMC Exporter\", \"Basmati Traceability Certified\"]', 1, 1),
(2, 'FSSAI Central Export License', 'FSSAI', 'Food Safety & Standards Authority of India', 'Food Safety Law', 'LIC. 1072600000XXXX', 'Central Food Safety licensing upholding hygienic processing and packaging.', 'Food Grade Storage, Sortex & Packing', '[\"Central Export License\", \"Periodic Hygiene Audits\"]', 1, 2),
(3, 'DGFT Import-Export Code (IEC)', 'DGFT IEC', 'Directorate General of Foreign Trade, India', 'Customs & Trade ID', 'IEC / AABCFXXXXK', 'Foundational international trade identification registered with Indian Customs.', 'All Global Export Consignments', '[\"ICEGATE Customs Registered\", \"LUT Compliant\"]', 1, 3),
(4, 'Spices Board India (CRES)', 'SPICES BOARD', 'Ministry of Commerce & Industry, India', 'Oilseeds & Spices', 'CRES / SB / GJ-2026', 'Accredited Certificate of Registration as Exporter of Spices and Oilseeds.', 'Sesame Seeds, Cumin, Mustard & Spices', '[\"EU & US Quality Standards\", \"MRL Audited\"]', 1, 4),
(5, 'ISO 22000:2018 FSMS', 'ISO 22000', 'International Organization for Standardization', 'Global Quality System', 'ISO-22000-FSMS-2026', 'International Food Safety Management System ensuring complete batch traceability.', 'End-to-End Processing & Supply Chain', '[\"Global FSMS Standard\", \"Batch Lot Traceability\"]', 1, 5),
(6, 'HACCP Certified Facility', 'HACCP', 'Codex Alimentarius / WHO-FAO Standard', 'Hazard Control', 'HACCP-CC-2026', 'Critical control point monitoring across optical Sortex and bagging lines.', 'Sortex Cleaning & Packaging Lines', '[\"Magnetic Separation\", \"Microbial Safety\"]', 1, 6),
(7, 'Phytosanitary & Plant Quarantine', 'PHYTO PQ', 'Directorate of Plant Protection, Govt. of India', 'Biosecurity Clearance', 'PQ-PHYTO-PER-SHIPMENT', 'Official consignment-wise biosecurity certification confirming zero live pests.', 'Issued Per Ocean Container Dispatch', '[\"Zero Live Infestation\", \"Certified Fumigation\"]', 1, 7),
(8, 'SGS / Bureau Veritas Audited', 'SGS COA', 'Independent Pre-Shipment Surveyors', '3rd Party Lab COA', 'SGS / BV / GEO-CHEM', 'Pre-shipment independent inspection for moisture, grain length, and lab COA.', 'Buyer-Nominated Container Inspection', '[\"Moisture & Purity COA\", \"Weight & Stuffing Audit\"]', 1, 8);

-- 9. Table structure for cta_banners
DROP TABLE IF EXISTS `cta_banners`;
CREATE TABLE `cta_banners` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `badge` VARCHAR(150) DEFAULT 'Immediate Proforma & CIF Rates',
  `title` VARCHAR(255) NOT NULL,
  `subtitle` TEXT,
  `primaryButtonText` VARCHAR(120) DEFAULT 'Send RFQ Inquiry Now',
  `primaryButtonLink` VARCHAR(255) DEFAULT '/contact',
  `secondaryButtonText` VARCHAR(120) DEFAULT 'Browse Full Catalog',
  `secondaryButtonLink` VARCHAR(255) DEFAULT '/products',
  `targetPage` VARCHAR(60) DEFAULT 'all',
  `themeVariant` ENUM('forest', 'sage', 'sand') DEFAULT 'forest',
  `isActive` TINYINT(1) DEFAULT 1,
  `order` INT DEFAULT 0,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `cta_banners` (`id`, `badge`, `title`, `subtitle`, `primaryButtonText`, `primaryButtonLink`, `secondaryButtonText`, `secondaryButtonLink`, `targetPage`, `themeVariant`, `isActive`, `order`) VALUES
(1, 'Immediate Proforma & CIF Rates', 'Ready to Source Premium Indian Grains for Your Market?', 'Connect directly with our export desk. Share your target discharge port, grade specification, and preferred packaging.', 'Send RFQ Inquiry Now', '/contact', 'Browse Full Catalog', '/products', 'all', 'forest', 1, 1),
(2, 'Direct Bulk Container Export', 'Need Samples, SGS Lab COA or Custom Packaging for This Commodity?', 'We supply 20ft & 40ft FCL shipments from Mundra, Kandla, and Nhava Sheva ports under FOB, CFR, and CIF terms.', 'Request Product Proforma Quote', '/contact', 'View All Export Products', '/products', 'single-product', 'forest', 1, 2);
