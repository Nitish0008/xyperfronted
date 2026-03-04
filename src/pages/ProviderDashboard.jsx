import { useState, useEffect } from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import api from '../lib/api';

export default function ProviderDashboard() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Ideally fetch profile from a dedicated 'me' endpoint
        // For now we might depend on login response or fetch specifically
        // Assuming backend has /api/service-provider/profile or similar
        // We'll mock it if it falls
        setLoading(false);
        setProfile({
            name: 'Alex Photographer',
            verification_status: 'pending', // or 'approved'
            total_bookings: 0,
            pending_enquiries: 2
        });
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            {/* Verification Status Banner */}
            {profile?.verification_status === 'pending' ? (
                <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl flex items-center gap-4 text-yellow-400">
                    <Clock className="h-6 w-6" />
                    <div>
                        <h3 className="font-semibold">Verification Pending</h3>
                        <p className="text-sm opacity-80">Your profile is currently under review. You can't accept bookings yet.</p>
                    </div>
                </div>
            ) : (
                <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl flex items-center gap-4 text-green-400">
                    <CheckCircle className="h-6 w-6" />
                    <div>
                        <h3 className="font-semibold">Verified Partner</h3>
                        <p className="text-sm opacity-80">Your profile is active and visible to clients.</p>
                    </div>
                </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-white/5 p-6 rounded-xl">
                    <div className="text-slate-400 text-sm mb-1">Total Earnings</div>
                    <div className="text-3xl font-bold text-white">₹0</div>
                </div>
                <div className="bg-slate-900 border border-white/5 p-6 rounded-xl">
                    <div className="text-slate-400 text-sm mb-1">Active Enquiries</div>
                    <div className="text-3xl font-bold text-white">{profile?.pending_enquiries}</div>
                </div>
                <div className="bg-slate-900 border border-white/5 p-6 rounded-xl">
                    <div className="text-slate-400 text-sm mb-1">Completed Jobs</div>
                    <div className="text-3xl font-bold text-white">{profile?.total_bookings}</div>
                </div>
            </div>

            {/* Recent Enquiries (Mock) */}
            <div className="bg-slate-900 border border-white/5 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/5">
                    <h3 className="font-semibold text-lg text-white">Recent Enquiries</h3>
                </div>
                <div className="p-6 text-center text-slate-500">
                    No recent enquiries found.
                </div>
            </div>
        </div>
    );
}
