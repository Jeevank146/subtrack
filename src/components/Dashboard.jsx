import React from 'react';
import { DollarSign, CreditCard, TrendingUp, Calendar, Activity, PieChart } from 'lucide-react';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { useExpenses } from '../hooks/useExpenses';
import { getCurrencySymbol } from '../lib/constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

export function Dashboard() {
    const { totalMonthlyCost, subscriptions, currency } = useSubscriptions();
    const { currentMonthSpend, expenses } = useExpenses();
    const currencySymbol = getCurrencySymbol(currency);

    const totalSpend = totalMonthlyCost + currentMonthSpend;

    // Yearly projection now includes current trend of expenses
    const yearlyProjection = (totalMonthlyCost * 12) + (currentMonthSpend * 12);

    // Prepare Expenses Data by Category
    const expensesByCategory = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + parseFloat(expense.amount);
        return acc;
    }, {});

    const expenseGraphData = Object.entries(expensesByCategory).map(([name, amount]) => ({
        name,
        amount
    }));

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Total Monthly Spend */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-all duration-500" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-primary mb-2">
                            <DollarSign className="w-4 h-4" />
                            <span className="text-sm font-medium uppercase tracking-wider">Total Monthly Spend</span>
                        </div>
                        <h3 className="text-4xl font-bold text-white mb-1">
                            {currencySymbol}{totalSpend.toFixed(2)}
                        </h3>
                        <div className="flex gap-3 text-xs text-gray-400 mt-2">
                            <span className="text-emerald-400 font-medium">Fixed: {currencySymbol}{totalMonthlyCost.toFixed(0)}</span>
                            <span className="text-orange-400 font-medium">Var: {currencySymbol}{currentMonthSpend.toFixed(0)}</span>
                        </div>
                    </div>
                </div>

                {/* Subscriptions Count */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-secondary/20 transition-all duration-500" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-secondary mb-2">
                            <CreditCard className="w-4 h-4" />
                            <span className="text-sm font-medium uppercase tracking-wider">Active Subs</span>
                        </div>
                        <h3 className="text-4xl font-bold text-white mb-1">
                            {subscriptions.length}
                        </h3>
                        <p className="text-sm text-gray-400">Recurring payments</p>
                    </div>
                </div>

                {/* Yearly Projection */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-accent/20 transition-all duration-500" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-accent mb-2">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm font-medium uppercase tracking-wider">Yearly Projection</span>
                        </div>
                        <h3 className="text-4xl font-bold text-white mb-1">
                            {currencySymbol}{yearlyProjection.toFixed(0)}
                        </h3>
                        <p className="text-sm text-gray-400">Based on current month</p>
                    </div>
                </div>
            </div>

            {/* CHARTS CONTAINER */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* CHART 1: SUBSCRIPTIONS */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[350px]">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Activity className="w-5 h-5 text-secondary" />
                            Subscriptions Cost
                        </h3>
                    </div>

                    <div className="flex-1 w-full min-h-0">
                        {subscriptions.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={subscriptions} margin={{ bottom: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#ffffff50"
                                        tick={{ fill: '#ffffff50', fontSize: 10 }}
                                        tickLine={false}
                                        axisLine={false}
                                        interval={0}
                                        angle={-45}
                                        textAnchor="end"
                                    />
                                    <YAxis hide />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                        contentStyle={{
                                            backgroundColor: 'rgba(0,0,0,0.8)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '12px',
                                            color: '#fff'
                                        }}
                                    />
                                    <Bar dataKey="price" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-500">No subscriptions yet</div>
                        )}
                    </div>
                </div>

                {/* CHART 2: EXPENSES */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[350px]">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <PieChart className="w-5 h-5 text-orange-400" />
                            Expenses by Category
                        </h3>
                    </div>

                    <div className="flex-1 w-full min-h-0">
                        {expenseGraphData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={expenseGraphData} margin={{ bottom: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#ffffff50"
                                        tick={{ fill: '#ffffff50', fontSize: 10 }}
                                        tickLine={false}
                                        axisLine={false}
                                        interval={0}
                                        angle={-45}
                                        textAnchor="end"
                                    />
                                    <YAxis hide />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                        contentStyle={{
                                            backgroundColor: 'rgba(0,0,0,0.8)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '12px',
                                            color: '#fff'
                                        }}
                                    />
                                    <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                                        {expenseGraphData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill="#f97316" />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-gray-500">No expenses added yet</div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
