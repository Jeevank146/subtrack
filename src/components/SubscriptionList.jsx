import React from 'react';
import { getCurrencySymbol } from '../lib/constants';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { Trash2, Edit2, CalendarClock } from 'lucide-react';
import { CATEGORY_COLORS } from '../lib/ui-helpers';

export function SubscriptionList() {
    const { subscriptions, removeSubscription, currency } = useSubscriptions();
    const symbol = getCurrencySymbol(currency);

    if (subscriptions.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-10 text-center space-y-4">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
                    <CalendarClock className="w-10 h-10 text-gray-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">No subscriptions yet</h3>
                <p className="text-gray-400 max-w-sm">Start tracking your recurring expenses by adding your first subscription.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Subscriptions</h1>
                    <p className="text-gray-400">Manage your recurring payments.</p>
                </div>
                <span className="text-sm text-gray-500">{subscriptions.length} items</span>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {subscriptions.map((sub) => {
                    const glowClass = CATEGORY_COLORS[sub.category] || CATEGORY_COLORS['Other'];

                    return (
                        <div key={sub.id} className={`glass-panel p-5 rounded-xl group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${glowClass}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    {/* Placeholder Icon based on name first letter */}
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-lg font-bold">
                                        {sub.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white">{sub.name}</h3>
                                        <span className="text-xs text-gray-400 px-2 py-0.5 bg-white/5 rounded-full">{sub.category}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg">{symbol}{sub.price}</p>
                                    <p className="text-xs text-gray-500">per {sub.cycle.toLowerCase()}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <div className="text-xs text-gray-400 flex items-center gap-1">
                                    <CalendarClock className="w-3 h-3" />
                                    Next: {new Date(sub.nextPayment).toLocaleDateString()}
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => removeSubscription(sub.id)} className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

