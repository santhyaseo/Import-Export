import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Wheat, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { SeoHelmet } from '../../components/SeoHelmet';

export const AdminLogin = () => {
  const [email, setEmail] = useState('admin@freelax.com');
  const [password, setPassword] = useState('Admin@123456');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await login(email, password);
      if (res.success) {
        navigate('/admin');
      } else {
        setError(res.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Server connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F5EC] min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <SeoHelmet title="Admin CMS Login | Freelax International" />

      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-[#DCE5DC] shadow-elevated">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#123D2B] text-[#F3EBDD] mx-auto flex items-center justify-center mb-3 shadow-md">
            <Wheat className="w-8 h-8 text-[#F3EBDD]" />
          </div>
          <h2 className="text-2xl font-black text-[#26352C] font-serif">Freelax Exim Admin</h2>
          <p className="text-xs text-[#59645C] mt-1">
            Access CMS to manage commodities, blogs, leads & live schemas.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-bold text-[#26352C] mb-1">Admin Email</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                placeholder="admin@freelax.com"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#26352C] mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[#DCE5DC] rounded-xl focus:outline-none focus:border-[#1F6848] text-[#26352C]"
                placeholder="••••••••"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#E5EDE5]/70 border border-[#DCE5DC] text-[11px] text-[#26352C]">
            <span className="font-bold block text-[#123D2B]">Default Credentials:</span>
            Email: <code>admin@freelax.com</code> <br />
            Password: <code>Admin@123456</code>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-secondary py-3 text-sm font-bold shadow-md flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-[#59645C] flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#1F6848]" />
          <span>Encrypted Session with JWT Token</span>
        </div>
      </div>
    </div>
  );
};
