import { Link, useNavigate, Outlet } from 'react-router-dom';
import { LayoutDashboard, Calendar, Settings, LogOut, User } from 'lucide-react';
import { cn } from '../lib/utils';

export default function DashboardLayout() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const navItems = role === 'service_provider' ? [
        { label: 'Overview', href: '/provider/dashboard', icon: LayoutDashboard },
        { label: 'My Bookings', href: '/provider/bookings', icon: Calendar },
        { label: 'Profile Settings', href: '/provider/profile', icon: User },
    ] : [
        { label: 'My Bookings', href: '/dashboard', icon: Calendar },
        { label: 'Profile', href: '/profile', icon: User },
    ];

    return (
        <div className="min-h-screen bg-slate-950 flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 bg-slate-900/50 hidden md:flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                        EventMarket
                    </span>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            to={item.href}
                            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 hover:text-white rounded-lg transition-all"
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 w-full rounded-lg transition-all"
                    >
                        <LogOut className="h-5 w-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md">
                    <h1 className="text-lg font-semibold text-white">Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                            {role === 'service_provider' ? 'P' : 'C'}
                        </div>
                    </div>
                </header>
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
