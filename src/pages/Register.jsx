import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, Lock, User, Loader2 } from 'lucide-react';
import api from '../lib/api';

export default function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post('/customer/register', formData);
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (error) {
            console.error('Registration failed', error);
            alert(error.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 pb-10 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-slate-900 border border-white/10 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
                <h2 className="text-3xl font-bold text-center mb-8">Create Account</h2>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            className="w-full bg-slate-800 border-none rounded-lg pl-10 h-11 text-slate-200 focus:ring-2 focus:ring-purple-500"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="w-full bg-slate-800 border-none rounded-lg pl-10 h-11 text-slate-200 focus:ring-2 focus:ring-purple-500"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div className="relative">
                        <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            required
                            className="w-full bg-slate-800 border-none rounded-lg pl-10 h-11 text-slate-200 focus:ring-2 focus:ring-purple-500"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full bg-slate-800 border-none rounded-lg pl-10 h-11 text-slate-200 focus:ring-2 focus:ring-purple-500"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full h-11 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/20"
                    >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign Up'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-slate-500">
                    Already have an account?{' '}
                    <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium hover:underline">
                        Log in
                    </Link>
                </div>
            </div>
        </div>
    );
}
