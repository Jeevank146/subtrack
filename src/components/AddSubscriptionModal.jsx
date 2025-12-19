import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useSubscriptions } from '../hooks/useSubscriptions';

export function AddSubscriptionModal({ isOpen, onClose }) {
    const { addSubscription } = useSubscriptions();
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        cycle: 'Monthly',
        category: 'Entertainment',
        nextPayment: new Date().toISOString().split('T')[0]
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        addSubscription(formData);
        onClose();
        // Reset form
        setFormData({
            name: '',
            price: '',
            cycle: 'Monthly',
            category: 'Entertainment',
            nextPayment: new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="glass-panel w-full max-w-md rounded-2xl p-6 relative border border-white/10 shadow-2xl">
                <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X className="w-5 h-5 text-gray-400" />
                </button>

                <h2 className="text-2xl font-bold mb-6 text-white text-center">Add Subscription</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Service Name</label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. Netflix, Spotify"
                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Price ($)</label>
                            <input
                                required
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors"
                                value={formData.price}
                                onChange={e => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Cycle</label>
                            <select
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors appearance-none"
                                value={formData.cycle}
                                onChange={e => setFormData({ ...formData, cycle: e.target.value })}
                            >
                                <option className="bg-zinc-900 text-gray-300">Monthly</option>
                                <option className="bg-zinc-900 text-gray-300">Yearly</option>
                                <option className="bg-zinc-900 text-gray-300">Weekly</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Category</label>
                            <select
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors appearance-none"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option className="bg-zinc-900 text-gray-300">Entertainment</option>
                                <option className="bg-zinc-900 text-gray-300">Utilities</option>
                                <option className="bg-zinc-900 text-gray-300">Software</option>
                                <option className="bg-zinc-900 text-gray-300">Food</option>
                                <option className="bg-zinc-900 text-gray-300">Health</option>
                                <option className="bg-zinc-900 text-gray-300">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">First Payment</label>
                            <input
                                required
                                type="date"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors"
                                value={formData.nextPayment}
                                onChange={e => setFormData({ ...formData, nextPayment: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full mt-6 bg-gradient-to-r from-primary to-secondary p-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity">
                        Save Subscription
                    </button>
                </form>
            </div>
        </div>
    );
}
