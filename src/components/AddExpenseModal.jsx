import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useExpenses } from '../hooks/useExpenses';

export function AddExpenseModal({ isOpen, onClose }) {
    const { addExpense } = useExpenses();
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0]
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        addExpense(formData);
        onClose();
        // Reset form
        setFormData({
            title: '',
            amount: '',
            category: 'Food',
            date: new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="glass-panel w-full max-w-md rounded-2xl p-6 relative border border-white/10 shadow-2xl">
                <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X className="w-5 h-5 text-gray-400" />
                </button>

                <h2 className="text-2xl font-bold mb-6 text-white text-center">Add Daily Expense</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Description</label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. Starbucks, Uber, Groceries"
                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Amount ($)</label>
                            <input
                                required
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors"
                                value={formData.amount}
                                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Date</label>
                            <input
                                required
                                type="date"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors"
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Category</label>
                        <select
                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors appearance-none"
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option className="bg-zinc-900 text-gray-300">Food</option>
                            <option className="bg-zinc-900 text-gray-300">Transport</option>
                            <option className="bg-zinc-900 text-gray-300">Shopping</option>
                            <option className="bg-zinc-900 text-gray-300">Health</option>
                            <option className="bg-zinc-900 text-gray-300">Utilities</option>
                            <option className="bg-zinc-900 text-gray-300">Entertainment</option>
                            <option className="bg-zinc-900 text-gray-300">Other</option>
                        </select>
                    </div>

                    <button type="submit" className="w-full mt-6 bg-gradient-to-r from-teal-500 to-emerald-500 p-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity">
                        Save Expense
                    </button>
                </form>
            </div>
        </div>
    );
}
