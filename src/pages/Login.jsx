import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, Lock, ArrowRight, Loader2 } from 'lucide-react';
import api from '../lib/api';

export default function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Creds, 2: OTP
    const [role, setRole] = useState('customer'); // customer | service_provider
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        otp: ''
    });

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // For MVP, we simulated OTP. In real app, first request sends OTP.
            // Here we just "pretend" to send OTP and move to step 2.
            if (step === 1) {
                setTimeout(() => {
                    setLoading(false);
                    setStep(2);
                }, 1000);
                return;
            }

            // Step 2: Verify OTP (Simulated) & Login
            if (step === 2) {
                if (formData.otp !== '1234') {
                    alert('Invalid OTP (Use 1234)');
                    setLoading(false);
                    return;
                }

                // Actual Login API Call
                const endpoint = role === 'service_provider' ? '/service-provider/login' : '/customer/login';
                const response = await api.post(endpoint, {
                    email: formData.email,
                    password: formData.password // In a real OTP flow, backend might accept OTP instead or along with
                });

                localStorage.setItem('token', response.data.token);
                localStorage.setItem('role', role);

                // Redirect based on role
                if (role === 'service_provider') {
                    navigate('/provider/dashboard');
                } else {
                    navigate('/dashboard');
                }
            }

        } catch (error) {
            console.error('Login failed', error);
            alert(error.response?.data?.message || 'Login failed');
        } finally {
            if (step === 2) setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 pb-10 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-slate-900 border border-white/10 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
                <h2 className="text-3xl font-bold text-center mb-8">Welcome Back</h2>

                {/* Role Toggles */}
                <div className="flex bg-slate-800 p-1 rounded-lg mb-8">
                    <button
                        onClick={() => setRole('customer')}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'customer' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        Client
                    </button>
                    <button
                        onClick={() => setRole('service_provider')}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'service_provider' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                    >
                        Partner
                    </button>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    {step === 1 && (
                        <>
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
                        </>
                    )}

                    {step === 2 && (
                        <div className="relative animate-in fade-in slide-in-from-bottom-4">
                            <div className="text-center mb-4 text-slate-400 text-sm">
                                Enter OTP sent to your phone (Simulated: 1234)
                            </div>
                            <input
                                type="text"
                                placeholder="OTP Code"
                                className="w-full bg-slate-800 border border-purple-500/50 rounded-lg text-center h-12 text-2xl tracking-widest text-white focus:ring-2 focus:ring-purple-500"
                                maxLength={4}
                                value={formData.otp}
                                onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full h-11 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${loading ? 'bg-slate-700 cursor-not-allowed' : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/20'}`}
                    >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                            <>
                                {step === 1 ? 'Continue' : 'Verify & Login'}
                                {step === 1 && <ArrowRight className="h-4 w-4" />}
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-slate-500">
                    Don't have an account?{' '}
                    <Link to={role === 'service_provider' ? '/provider/register' : '/register'} className="text-purple-400 hover:text-purple-300 font-medium hover:underline">
                        Sign up as {role === 'customer' ? 'Client' : 'Partner'}
                    </Link>
                </div>
            </div>
        </div>
    );
}
