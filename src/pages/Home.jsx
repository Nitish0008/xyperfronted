import { ArrowRight, Star, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-24 pb-32 flex items-center justify-center text-center px-4">
                {/* Background Gradients */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
                <div className="absolute top-20 right-0 w-[800px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full -z-10 pointer-events-none"></div>

                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-purple-300 backdrop-blur-sm">
                        <Star className="h-3 w-3 fill-current" />
                        <span>Trusted by 10,000+ happy clients</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
                        Make your event <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">unforgettable</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
                        Connect with top-rated photographers, decorators, makeup artists, and event planners. Verified professionals, transparent pricing.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link to="/search" className="h-12 px-8 rounded-full bg-white text-slate-950 font-semibold flex items-center gap-2 hover:bg-slate-200 transition-all active:scale-95">
                            <Search className="h-4 w-4" />
                            Find Services
                        </Link>
                        <Link to="/provider/register" className="h-12 px-8 rounded-full bg-white/5 border border-white/10 text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition-all active:scale-95">
                            List Your Services
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories Preview */}
            <section className="py-24 bg-slate-900/50 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Popular Services</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {['Photography', 'Makeup Artist', 'Decoration', 'Catering'].map((cat) => (
                            <div key={cat} className="group p-6 rounded-2xl bg-slate-950 border border-white/5 hover:border-purple-500/50 transition-all cursor-pointer">
                                <div className="h-12 w-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                                    <Star className="h-6 w-6" />
                                </div>
                                <h3 className="font-semibold text-lg">{cat}</h3>
                                <p className="text-sm text-slate-500 mt-2">Check availability</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
