import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, Lock, User, Upload, MapPin, DollarSign, Briefcase, Loader2 } from 'lucide-react';
import api from '../lib/api';

export default function ProviderRegister() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Personal, 2: Professional, 3: Docs
    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        service_category_id: '',
        min_price: '',
        max_price: '',
        city: 'Guwahati',
        pincode: '',
        document_proof: null
    });

    useEffect(() => {
        // Basic mock categories for dropdown since api might be protected or empty
        setCategories([
            { id: 1, name: 'Photography', code: 'PH' },
            { id: 2, name: 'Videography', code: 'VD' },
            { id: 3, name: 'Makeup Artist', code: 'MU' },
            { id: 4, name: 'Decoration', code: 'DC' },
            { id: 5, name: 'Catering', code: 'CA' },
        ]);
    }, []);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });

            // Special handling for hardcoded values mandated by requirements or defaults
            data.append('price_type', 'daily');
            data.append('state', 'Assam');
            data.append('country', 'India');

            await api.post('/service-provider/register', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            alert('Registration successful! Please login once verified.');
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
            <div className="w-full max-w-2xl bg-slate-900 border border-white/10 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white">Join as a Partner</h2>
                    <p className="text-slate-400 mt-2">Step {step} of 3</p>

                    {/* Progress Bar */}
                    <div className="flex gap-2 mt-4 max-w-xs mx-auto">
                        {[1, 2, 3].map(s => (
                            <div key={s} className={`h-1 flex-1 rounded-full ${s <= step ? 'bg-cyan-500' : 'bg-slate-800'}`}></div>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                    {step === 1 && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-right-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="relative">
                                    <User className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                    <input type="text" placeholder="Full Name" required className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                </div>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                    <input type="tel" placeholder="Phone" required className="input-field" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                                </div>
                            </div>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                <input type="email" placeholder="Email" required className="input-field" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                <input type="password" placeholder="Password" required className="input-field" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                            </div>

                            <div className="flex justify-end pt-4">
                                <button type="button" onClick={() => setStep(2)} className="btn-primary bg-cyan-600 hover:bg-cyan-500">Next Step</button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-right-8">
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                <select required className="input-field pl-10" value={formData.service_category_id} onChange={e => setFormData({ ...formData, service_category_id: e.target.value })}>
                                    <option value="">Select Service Category</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                    <input type="number" placeholder="Min Price (₹)" required className="input-field" value={formData.min_price} onChange={e => setFormData({ ...formData, min_price: e.target.value })} />
                                </div>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                    <input type="number" placeholder="Max Price (₹)" required className="input-field" value={formData.max_price} onChange={e => setFormData({ ...formData, max_price: e.target.value })} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                                    <input type="text" placeholder="City" required className="input-field" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} />
                                </div>
                                <input type="text" placeholder="Pincode" required className="input-field pl-4" value={formData.pincode} onChange={e => setFormData({ ...formData, pincode: e.target.value })} />
                            </div>

                            <div className="flex justify-between pt-4">
                                <button type="button" onClick={() => setStep(1)} className="text-slate-400 hover:text-white">Back</button>
                                <button type="button" onClick={() => setStep(3)} className="btn-primary bg-cyan-600 hover:bg-cyan-500">Next Step</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
                            <div className="bg-slate-800/50 p-6 rounded-xl border border-dashed border-slate-600 text-center">
                                <Upload className="h-10 w-10 text-cyan-500 mx-auto mb-4" />
                                <h3 className="text-white font-medium mb-2">Upload ID Proof</h3>
                                <p className="text-slate-400 text-sm mb-4">Aadhaar, Passport, or Voter ID (PDF/Image)</p>
                                <input
                                    type="file"
                                    required
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    onChange={e => setFormData({ ...formData, document_proof: e.target.files[0] })}
                                    className="block w-full text-sm text-slate-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-full file:border-0
                      file:text-sm file:font-semibold
                      file:bg-cyan-600 file:text-white
                      hover:file:bg-cyan-700"
                                />
                            </div>

                            <div className="flex justify-between pt-4">
                                <button type="button" onClick={() => setStep(2)} className="text-slate-400 hover:text-white">Back</button>
                                <button type="submit" disabled={loading} className="btn-primary bg-gradient-to-r from-cyan-600 to-blue-600">
                                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Submit Application'}
                                </button>
                            </div>
                        </div>
                    )}
                </form>

                <style>{`
            .input-field {
                width: 100%;
                background-color: rgb(30 41 59); /* slate-800 */
                border: none;
                border-radius: 0.5rem;
                padding-left: 2.5rem;
                height: 2.75rem;
                color: rgb(226 232 240); /* slate-200 */
            }
            .input-field:focus {
                outline: 2px solid rgb(8 145 178); /* cyan-600 */
            }
            .btn-primary {
                padding: 0.5rem 1.5rem;
                border-radius: 0.5rem;
                color: white;
                font-weight: 600;
                transition: all 0.2s;
            }
        `}</style>
            </div>
        </div>
    );
}
