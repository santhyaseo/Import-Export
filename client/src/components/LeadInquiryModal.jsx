import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Ship, Package } from 'lucide-react';
import { api } from '../services/api';

export const LeadInquiryModal = ({ isOpen, onClose, defaultProduct = 'General Inquiry' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    productInquired: defaultProduct,
    quantityNeeded: '1x20ft FCL Container',
    targetPort: '',
    message: `Hello, we are interested in importing ${defaultProduct}. Please provide your latest FOB Mundra and CIF quote along with packaging details and lab specifications.`,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.submitInquiry(formData);
      if (res.success) {
        setSuccess(true);
      } else {
        setError(res.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl max-w-xl w-full border border-[#DCE5DC] shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#E5EDE5] text-[#1F6848] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-[#26352C]">Inquiry Received!</h3>
            <p className="text-sm text-[#59645C] max-w-md mx-auto">
              Thank you for contacting Freelax International. Our export officer has received your inquiry for{' '}
              <strong className="text-[#123D2B]">{formData.productInquired}</strong> and will contact you with proforma / CIF rates shortly.
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                onClose();
              }}
              className="btn-primary mt-4"
            >
              Done & Return
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1F6848] block mb-1">
                Commercial Inquiry / RFQ
              </span>
              <h3 className="text-2xl font-black text-[#26352C]">Request Commercial Quotation</h3>
              <p className="text-xs text-[#59645C] mt-1">
                Direct export inquiry for <strong className="text-[#123D2B]">{defaultProduct}</strong>. We reply within 24 business hours.
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#26352C] mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-lg focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                    placeholder="e.g. John Smith"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#26352C] mb-1">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-lg focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                    placeholder="procurement@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#26352C] mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-lg focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                    placeholder="+971 50 xxx xxxx"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#26352C] mb-1">Company & Country *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-lg focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                    placeholder="Acme Foods LLC, UAE"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#26352C] mb-1">Order Volume / Quantity</label>
                  <input
                    type="text"
                    value={formData.quantityNeeded}
                    onChange={(e) => setFormData({ ...formData, quantityNeeded: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-lg focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                    placeholder="e.g. 2x20ft FCL (50 MT)"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#26352C] mb-1">Destination Port (Discharge)</label>
                  <input
                    type="text"
                    value={formData.targetPort}
                    onChange={(e) => setFormData({ ...formData, targetPort: e.target.value })}
                    className="w-full px-3 py-2 border border-[#DCE5DC] rounded-lg focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                    placeholder="e.g. Jebel Ali, Rotterdam, Felixstowe"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#26352C] mb-1">Specifications / Packaging Requirements *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DCE5DC] rounded-lg focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                  placeholder="Specify grain specifications, packaging type (25kg PP, Jute, private branding), payment terms..."
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="text-[11px] text-[#59645C] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1F6848]" /> Safe & direct encrypted dispatch
                </span>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-secondary text-xs sm:text-sm py-2 px-5"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Sending Lead...' : 'Submit Inquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
