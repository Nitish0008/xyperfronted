import { useState, useEffect } from 'react';
import { Search as SearchIcon, MapPin, Filter, Star, Calendar } from 'lucide-react';
import api from '../lib/api';

export default function Search() {
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        city: '',
        date: '',
    });

    // Mock categories for now as the backend endpoint is protected
    const categories = ['Photography', 'Videography', 'Makeup Artist', 'Decoration', 'Catering', 'Event Management'];

    useEffect(() => {
        fetchProviders();
    }, []);

    const fetchProviders = async () => {
        setLoading(true);
        try {
            // For now, fetching all public providers. 
            // Real implementation would pass query params to the backend.
            const response = await api.get('/customer/service-providers');
            setProviders(response.data.data || []); // Assuming JSON Resource format
        } catch (error) {
            console.error('Failed to fetch providers', error);
            // Fallback mock data for demo if backend is empty
            setProviders([
                { id: 1, name: 'John Doe', category: 'Photography', city: 'Guwahati', price: 5000, rating: 4.8, image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop' },
                { id: 2, name: 'Jane Smith', category: 'Makeup Artist', city: 'Mumbai', price: 8000, rating: 4.9, image: 'https://images.unsplash.com/photo-1596704017235-d9a61fcd6b55?w=400&h=400&fit=crop' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 pt-20 pb-10">
            <div className="container mx-auto px-4">

                {/* Search Header */}
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-bold text-white mb-4">Find the Perfect Professional</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">Browse through our verified network of event creative professionals.</p>
                </div>

                {/* Filters Bar */}
                <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 p-4 rounded-xl flex flex-col md:flex-row gap-4 mb-8">
                    <div className="flex-1 relative">
                        <Filter className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                        <select
                            className="w-full bg-slate-800 border-none rounded-lg pl-10 h-11 text-slate-200 focus:ring-2 focus:ring-purple-500"
                            value={filters.category}
                            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                        >
                            <option value="">All Categories</option>
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className="flex-1 relative">
                        <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                        <input
                            type="text"
                            placeholder="City (e.g., Guwahati)"
                            className="w-full bg-slate-800 border-none rounded-lg pl-10 h-11 text-slate-200 focus:ring-2 focus:ring-purple-500 placeholder:text-slate-500"
                            value={filters.city}
                            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                        />
                    </div>

                    <div className="flex-1 relative">
                        <Calendar className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                        <input
                            type="date"
                            className="w-full bg-slate-800 border-none rounded-lg pl-10 h-11 text-slate-200 focus:ring-2 focus:ring-purple-500"
                            value={filters.date}
                            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                        />
                    </div>

                    <button className="bg-purple-600 hover:bg-purple-500 text-white px-8 rounded-lg h-11 font-medium transition-colors">
                        Search
                    </button>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {providers.map((provider) => (
                        <div key={provider.id} className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all group">
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={provider.image}
                                    alt={provider.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-xs text-yellow-400 border border-white/10">
                                    <Star className="h-3 w-3 fill-current" />
                                    <span>{provider.rating}</span>
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="text-xs font-medium text-purple-400 mb-1">{provider.category}</div>
                                <h3 className="text-xl font-bold text-white mb-2">{provider.name}</h3>
                                <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                                    <MapPin className="h-4 w-4" />
                                    <span>{provider.city}</span>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                    <div>
                                        <span className="text-slate-400 text-xs">Starting from</span>
                                        <div className="text-white font-bold">₹{provider.price}</div>
                                    </div>
                                    <button className="px-4 py-2 bg-white text-slate-950 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">
                                        View Profile
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
