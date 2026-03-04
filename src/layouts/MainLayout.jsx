import { Outlet, Link } from 'react-router-dom';
import { Sparkles, Calendar, User, UserPlus } from 'lucide-react';
import { cn } from '../lib/utils';

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-purple-500/30">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-slate-950/50 backdrop-blur-xl">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-600">
                            <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                            EventMarket
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/search" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                            Find Services
                        </Link>
                        <Link to="/about" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                            How it works
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link to="/provider/register" className="hidden sm:flex text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">
                            Become a Partner
                        </Link>
                        <div className="h-4 w-[1px] bg-slate-800 hidden sm:block"></div>
                        <Link to="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                            Log in
                        </Link>
                        <Link to="/register" className="bg-white text-slate-950 hover:bg-slate-200 px-4 py-2 rounded-full text-sm font-semibold transition-all">
                            Sign up
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main>
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 bg-slate-950 py-12">
                <div className="container mx-auto px-4 text-center text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Event Services Marketplace. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
