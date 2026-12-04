# Freelax International - Grain & Agro Import Export Web Platform (SQL Edition)

A high-performance Full-Stack **PERN / MER(MySQL)N** platform specifically designed for **Freelax International**, an Indian agricultural commodity & grain exporter (Basmati Rice, Sharbati Wheat, Pearl Millet/Bajra, Maize, Pulses, and Sesame Seeds).

**Backend Database: SQL (MySQL / MariaDB / Sequelize ORM)**

---

## 🐬 SQL Database Integration (MySQL / phpMyAdmin / XAMPP)

The backend is fully powered by **SQL (MySQL)** using **Sequelize ORM** and **mysql2**.

### 1. Database Configuration in `.env`
In `server/.env`:
```env
PORT=5000

# SQL Database Configuration (MySQL / MariaDB / XAMPP / WAMP / Cloud MySQL)
DB_DIALECT=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=freelax_international
DB_USER=root
DB_PASSWORD=

JWT_SECRET=freelax_secret_key_agro_import_export_2026
CLIENT_URL=http://localhost:5173
ADMIN_DEFAULT_EMAIL=admin@freelax.com
ADMIN_DEFAULT_PASSWORD=Admin@123456
```

### 2. Ready-to-Import SQL Dump
A complete SQL script with table structures and seeded agricultural data is located at:
👉 **[server/data/freelax_international.sql](file:///c:/Users/PC4/OneDrive/Desktop/Import-Export/server/data/freelax_international.sql)**

To import into **phpMyAdmin (XAMPP / WAMP)**:
1. Open phpMyAdmin (`http://localhost/phpmyadmin`).
2. Click **New** -> Create database named `freelax_international`.
3. Click the **Import** tab.
4. Select `server/data/freelax_international.sql` and click **Go**.
5. All 7 SQL relational tables will be created instantly:
   - `categories` (Name, Slug, Description, Image, Featured, Order)
   - `products` (Title, Slug, Category, Specs, Packaging, MOQ, Origin, Slider Toggle)
   - `blogs` (Title, Content, Excerpt, Author, Tags)
   - `leads` (Commercial buyer inquiries, Company, Country, Product, Quantity, Port, Status)
   - `home_sections` (Hero banner, Features Grid, Export Process, FAQs, Meta SEO)
   - `schema_settings` (Organization, WebSite, and Custom JSON-LD live schemas)
   - `users` (Admin credentials with Bcrypt password hashing)

---

## 🎨 Theme Colors Implemented (Exact Specification)

| Element | Color Name | Hex Code | Role in Application |
|---|---|---|---|
| **Header / Navbar** | Primary Forest Green | `#123D2B` | Navigation bar, top header, primary branding |
| **Main background** | Warm Ivory | `#F7F5EC` | Default canvas background |
| **Alternate section** | Soft Sage | `#E5EDE5` | Why Choose Us, FAQs, Feature stripes |
| **Primary button bg** | Sand Beige | `#F3EBDD` | Action buttons, prominent RFQ calls |
| **Primary button text**| Forest Green | `#123D2B` | High contrast button typography |
| **Button hover bg** | Muted Sand | `#E5D8C4` | Subtle hover interaction |
| **Secondary button** | Secondary Green | `#1F6848` | Accents, links, secondary action buttons |
| **Secondary button text** | Pure White | `#FFFFFF` | Contrast text |
| **Headings** | Charcoal | `#26352C` | H1, H2, H3 headings |
| **Paragraph text** | Forest Gray | `#59645C` | Readable prose, specifications, descriptions |
| **Product cards** | Clean White | `#FFFFFF` | Commodity cards & spec tables |
| **Borders** | Sage Border | `#DCE5DC` | Card borders, dividers, inputs |
| **Footer** | Primary Forest Green | `#123D2B` | Full footer background with accents |

---

## 🚀 Key Features

1. **Hero Section Sub-Slider (Interactive Product Showcase)**
   - Displayed directly underneath the hero section on the homepage.
   - Shows thumbnail, grain category, sortex badge, and laboratory highlights.
   - Each card features a **"View Product"** button that navigates directly to the single product detail page (`/product/:slug`).
   - Admin can toggle which products appear in the Hero sub-slider with one click.

2. **Single Product Pages with Live Content Editing**
   - Full technical grain specs (Grain Length, Moisture %, Purity %, Foreign Matter %, Broken Grains, Protein, etc.).
   - Country of origin, HS Code, MOQ, loading ports.
   - Packaging options (25kg/50kg PP, BOPP, Non-Woven, Jute).
   - **"Request Proforma / CIF Quote"** button launching instant modal inquiry.
   - **"Edit This Product"** button directly available for logged-in administrators.

3. **Category Pages & Management**
   - Dedicated category pages (`/categories` and `/category/:slug`).
   - View all commodities belonging to that category.
   - Live category editing modal (name, slug, description, image).

4. **Commercial Leads / Inquiries CRM**
   - All contact forms and product inquiries instantly save into the SQL database (`leads` table).
   - View buyer's Name, Email, Phone/WhatsApp, Company, Country, Product Inquired, Volume, and Port of Discharge.
   - Lead status tracking: `New`, `In Progress`, `Quotation Sent`, `Closed`, `Archived`.

5. **Live Schema Engine (MonkeyLink & Sathya Infotech Style)**
   - Pre-configured dynamic **Organization**, **WebSite**, and **FAQPage** JSON-LD schemas.
   - **Custom Schema Injector**: Add custom raw JSON-LD schemas targeting specific pages (`all`, `home`, `products`, `single-product`, `blogs`, `contact`).
   - Injected live into `<head>` dynamically on the frontend.

6. **Blogs & Trade Articles (CMS)**
   - Full CRUD for agro export market articles.
   - Reading time, author, category, tags, and SEO meta tags.

7. **Homepage CMS & SEO**
   - Live editable Hero title, subtitle, CTA links, and stats.
   - Live editable FAQ questions & answers.
   - Live editable global Meta Title, Meta Description, and Meta Keywords.

---

## 🔐 Default Admin Credentials

- **Portal URL**: `/admin` or `/admin/login`
- **Email**: `admin@freelax.com`
- **Password**: `Admin@123456`

---

## 💻 How to Run

### Terminal 1: Start Backend (Port 5000)
```bash
cd server
npm run dev
```

### Terminal 2: Start Frontend (Port 5173)
```bash
cd client
npm run dev
```

Then open your browser at:
👉 **`http://localhost:5173`**
