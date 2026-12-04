const API_BASE = '/api';

const getHeaders = (isFormData = false) => {
  const token = localStorage.getItem('freelax_token');
  const headers = {};
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const api = {
  // Auth
  async login(email, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },
  async getMe() {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  // Products
  async getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/products${query ? `?${query}` : ''}`);
    return res.json();
  },
  async getProduct(slug) {
    const res = await fetch(`${API_BASE}/products/${slug}`);
    return res.json();
  },
  async createProduct(data) {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateProduct(id, data) {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteProduct(id) {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Categories
  async getCategories() {
    const res = await fetch(`${API_BASE}/categories`);
    return res.json();
  },
  async getCategory(slug) {
    const res = await fetch(`${API_BASE}/categories/${slug}`);
    return res.json();
  },
  async createCategory(data) {
    const res = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateCategory(id, data) {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteCategory(id) {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Blogs
  async getBlogs() {
    const res = await fetch(`${API_BASE}/blogs`);
    return res.json();
  },
  async getBlog(slug) {
    const res = await fetch(`${API_BASE}/blogs/${slug}`);
    return res.json();
  },
  async createBlog(data) {
    const res = await fetch(`${API_BASE}/blogs`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateBlog(id, data) {
    const res = await fetch(`${API_BASE}/blogs/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteBlog(id) {
    const res = await fetch(`${API_BASE}/blogs/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Leads
  async submitInquiry(data) {
    const res = await fetch(`${API_BASE}/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async getLeads() {
    const res = await fetch(`${API_BASE}/leads`, {
      headers: getHeaders(),
    });
    return res.json();
  },
  async updateLeadStatus(id, data) {
    const res = await fetch(`${API_BASE}/leads/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteLead(id) {
    const res = await fetch(`${API_BASE}/leads/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Home Section & SEO
  async getHomeData() {
    const res = await fetch(`${API_BASE}/home`);
    return res.json();
  },
  async updateHomeData(data) {
    const res = await fetch(`${API_BASE}/home`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Certifications
  async getCertifications(all = false) {
    const res = await fetch(`${API_BASE}/certifications${all ? '?all=true' : ''}`);
    return res.json();
  },
  async createCertification(data) {
    const res = await fetch(`${API_BASE}/certifications`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateCertification(id, data) {
    const res = await fetch(`${API_BASE}/certifications/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteCertification(id) {
    const res = await fetch(`${API_BASE}/certifications/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // CTA Banners (Global & Page-specific)
  async getCtaBanners(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/ctas${query ? `?${query}` : ''}`);
    return res.json();
  },
  async createCtaBanner(data) {
    const res = await fetch(`${API_BASE}/ctas`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateCtaBanner(id, data) {
    const res = await fetch(`${API_BASE}/ctas/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteCtaBanner(id) {
    const res = await fetch(`${API_BASE}/ctas/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Schemas (Live & CMS)
  async getActiveSchemas(page = 'all') {
    const res = await fetch(`${API_BASE}/schemas/active?page=${page}`);
    return res.json();
  },
  async getAllSchemaSettings() {
    const res = await fetch(`${API_BASE}/schemas/all`, {
      headers: getHeaders(),
    });
    return res.json();
  },
  async updateBaseSchemaSettings(data) {
    const res = await fetch(`${API_BASE}/schemas/base`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async addCustomSchema(data) {
    const res = await fetch(`${API_BASE}/schemas/custom`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async updateCustomSchema(id, data) {
    const res = await fetch(`${API_BASE}/schemas/custom/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },
  async deleteCustomSchema(id) {
    const res = await fetch(`${API_BASE}/schemas/custom/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Upload image
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      headers: getHeaders(true),
      body: formData,
    });
    return res.json();
  },
};
