import React from 'react';
import { LayoutDashboard, List, Plus, Activity, LogOut } from 'lucide-react';
import { CURRENCIES } from '../lib/constants';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { supabase } from '../lib/supabase';

export function Layout({ children, activeTab, onTabChange, onAddClick }) {
    const { currency, setCurrency } = useSubscriptions();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        // AuthLayout will automatically redirect to Login due to session change
    };

    const tabs = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'list', icon: List, label: 'Subscriptions' },
        { id: 'expenses', icon: Activity, label: 'Expenses' },
    ];

    return (
        <div className="flex h-screen bg-background text-white overflow-hidden font-sans relative">
            {/* Ambient Background Blobs */}
            <div className="blob bg-primary/30 w-96 h-96 top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
            <div className="blob bg-secondary/30 w-96 h-96 bottom-0 right-0 translate-x-1/3 translate-y-1/3 animation-delay-2000" />
            <div className="blob bg-accent/20 w-80 h-80 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animation-delay-4000" />

            {/* Sidebar - Desktop */}
            <aside className="w-64 glass-panel m-4 rounded-2xl hidden md:flex flex-col p-6 z-10">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="p-2 bg-primary/20 rounded-lg">
                        <Activity className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xl font-bold gradient-text">SubTrack</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${activeTab === tab.id
                                ? 'bg-white/10 text-white shadow-lg border border-white/5'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-accent' : 'group-hover:text-accent transition-colors'}`} />
                            <span className="font-medium">{tab.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="mb-4 space-y-4">
                    <div>
                        <p className="text-xs text-gray-500 mb-2 px-2 uppercase tracking-wider">Currency</p>
                        <select
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-accent/50 appearance-none max-h-40 overflow-y-auto"
                        >
                            {CURRENCIES.map(c => (
                                <option key={c.code} value={c.code} className="bg-zinc-900 text-gray-300">{c.symbol} {c.code}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>

                <button
                    onClick={onAddClick}
                    className="w-full bg-gradient-to-r from-primary to-secondary p-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    <span>{activeTab === 'expenses' ? 'New Expense' : 'New Sub'}</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-4 md:p-8 relative">
                {/* Mobile Header Logout */}
                <div className="md:hidden absolute top-4 right-4 z-50">
                    <button
                        onClick={handleLogout}
                        className="p-2 bg-black/40 backdrop-blur-md rounded-lg text-red-400 border border-white/10"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>

                <div className="max-w-5xl mx-auto space-y-8 pb-24 md:pb-0">
                    {children}
                </div>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel p-4 flex justify-around items-center border-t border-white/10 z-50">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`flex flex-col items-center gap-1 ${activeTab === tab.id ? 'text-accent' : 'text-gray-500'
                            }`}
                    >
                        <tab.icon className="w-6 h-6" />
                        <span className="text-[10px] font-medium">{tab.label}</span>
                    </button>
                ))}
                <button onClick={onAddClick} className="bg-primary p-3 rounded-full -mt-8 shadow-xl border-4 border-background">
                    <Plus className="w-6 h-6 text-white" />
                </button>
            </nav>
        </div>
    );
}
