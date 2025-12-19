import React from 'react';
import { TrendingUp, CreditCard, Calendar } from 'lucide-react';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

import { getCurrencySymbol } from '../lib/constants';

export function Dashboard() {
    const { totalMonthlyCost, subscriptions, currency } = useSubscriptions();
    const symbol = getCurrencySymbol(currency);

    const stats = [
        {
            label: 'Monthly Cost',
            value: `${symbol}${totalMonthlyCost.toFixed(2)}`,
            icon: CreditCard,
            color: 'text-accent',
            bg: 'bg-accent/10'
        },
        {
            label: 'Active Subs',
            value: subscriptions.length,
            icon: TrendingUp,
            color: 'text-secondary',
            bg: 'bg-secondary/10'
        },
        {
            label: 'Yearly Projection',
            value: `${symbol}${(totalMonthlyCost * 12).toFixed(2)}`,
            icon: Calendar,
            color: 'text-primary',
            bg: 'bg-primary/10'
        },
    ];

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-500">
            <header>
                <h1 className="text-3xl font-bold text-white mb-2">Overview</h1>
                <p className="text-gray-400">Welcome back! Here's your financial snapshot.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, idx) => (
                    <div key={idx} className="glass-panel p-6 rounded-2xl flex items-start justify-between hover:border-white/20 transition-colors">
                        <div>
                            <p className="text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-bold">{stat.value}</h3>
                        </div>
                        <div className={`p-3 rounded-xl ${stat.bg}`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-panel p-6 rounded-2xl h-[350px] flex flex-col">
                <h3 className="text-lg font-semibold mb-4 text-white">Expense Distribution</h3>
                <div className="flex-1 w-full min-h-0">
                    {subscriptions.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={subscriptions}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis dataKey="name" stroke="#ffffff50" tick={{ fill: '#ffffff50' }} />
                                <YAxis stroke="#ffffff50" tick={{ fill: '#ffffff50' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#121212', border: '1px solid #ffffff20', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                    cursor={{ fill: '#ffffff05' }}
                                />
                                <Bar dataKey="price" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-gray-500 flex-col gap-2">
                            <CreditCard className="w-10 h-10 opacity-20" />
                            <p>Add subscriptions to see analytics</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
