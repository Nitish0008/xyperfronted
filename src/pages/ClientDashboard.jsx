import { useState } from 'react';
import { Calendar } from 'lucide-react';

export default function ClientDashboard() {
    return (
        <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white">My Bookings</h2>

            {/* Bookings List (Mock) */}
            <div className="bg-slate-900 border border-white/5 rounded-xl overflow-hidden">
                <div className="p-8 text-center">
                    <div className="h-16 w-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="h-8 w-8 text-slate-500" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">No bookings yet</h3>
                    <p className="text-slate-400 mb-6">Start exploring services to make your event memorable.</p>
                    <a href="/search" className="inline-flex h-10 items-center justify-center rounded-lg bg-purple-600 px-8 text-sm font-medium text-white hover:bg-purple-500 transition-colors">
                        Find Services
                    </a>
                </div>
            </div>
        </div>
    );
}
