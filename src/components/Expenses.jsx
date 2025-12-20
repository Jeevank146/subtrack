import React from 'react';
import { Trash2, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { getCurrencySymbol } from '../lib/constants';

export function Expenses() {
    const { expenses, removeExpense, currentMonthSpend, loading } = useExpenses();
    const { currency } = useSubscriptions(); // Get currency from shared hook
    const currencySymbol = getCurrencySymbol(currency);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short' }).format(date);
    };

    if (loading) {
        return <div className="text-center text-gray-400 py-10">Loading expenses...</div>;
    }

    return (
        <div className="space-y-6">
            {/* Summary Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-all duration-500" />

                <div className="relative z-10 flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2 text-emerald-400 mb-2">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-medium uppercase tracking-wider">Variable Spend (Month)</span>
                        </div>
                        <h3 className="text-4xl font-bold text-white mb-1">
                            {currencySymbol}{currentMonthSpend.toFixed(2)}
                        </h3>
                        <p className="text-sm text-gray-400">Total daily expenses this month</p>
                    </div>
                </div>
            </div>

            {/* Expenses List */}
            <h2 className="text-xl font-bold text-white px-1">Recent History</h2>

            <div className="space-y-3">
                {expenses.length === 0 ? (
                    <div className="text-center py-12 glass-panel rounded-2xl border border-white/5 border-dashed">
                        <DollarSign className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-400 text-lg">No expenses yet</p>
                        <p className="text-sm text-gray-500">Add your daily coffee, food, or fuel here!</p>
                    </div>
                ) : (
                    expenses.map((expense) => (
                        <div key={expense.id} className="glass-panel p-4 rounded-xl border border-white/5 flex items-center justify-between group hover:border-emerald-500/30 transition-all">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-lg">
                                    {expense.title.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-white font-medium">{expense.title}</h3>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                                        <span className="bg-white/5 px-2 py-0.5 rounded text-gray-300">{expense.category}</span>
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {formatDate(expense.date)}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-white font-bold text-lg">
                                    {currencySymbol}{parseFloat(expense.amount).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => removeExpense(expense.id)}
                                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
