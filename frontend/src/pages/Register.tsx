import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../api/axios';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { FiTarget, FiDatabase, FiLock } from 'react-icons/fi';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/register', formData);
      login(response.data.data, response.data.data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white fade-in">
      {/* Right Side - Branding (Flipped for Register page) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-bl from-indigo-900 via-blue-800 to-blue-600 p-12 text-white flex-col justify-between order-2 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-white blur-3xl"></div>
        </div>

        <div className="relative z-10 text-right">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Join Smart Leads</h1>
          <p className="text-blue-100 text-lg">Your journey to better sales starts here.</p>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-end gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm text-right">
            <p className="font-medium text-blue-50">Advanced filtering and pagination mechanics.</p>
            <FiDatabase size={24} className="text-blue-200 shrink-0" />
          </div>
          <div className="flex items-center justify-end gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm text-right">
            <p className="font-medium text-blue-50">Targeted lead acquisition and tracking.</p>
            <FiTarget size={24} className="text-blue-200 shrink-0" />
          </div>
          <div className="flex items-center justify-end gap-4 bg-white/10 p-4 rounded-xl backdrop-blur-sm text-right">
            <p className="font-medium text-blue-50">Secure JWT authentication infrastructure.</p>
            <FiLock size={24} className="text-blue-200 shrink-0" />
          </div>
        </div>
      </div>

      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-gray-50 order-1">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Create an account</h2>
            <p className="mt-2 text-sm text-gray-600">Enter your details to get started.</p>
          </div>

          {error && <ErrorAlert message={error} />}

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <Input label="Full Name" required placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              <Input label="Email address" type="email" required placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              <Input label="Password" type="password" required placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
            </div>

            <Button type="submit" className="w-full py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all" isLoading={isLoading}>
              Register
            </Button>
          </form>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;