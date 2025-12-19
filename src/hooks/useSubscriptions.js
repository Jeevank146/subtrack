import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useSubscriptions() {
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);

    // Keep currency preference local for now
    const [currency, setCurrency] = useState(() => {
        return localStorage.getItem('subtrack_currency') || 'USD';
    });

    useEffect(() => {
        fetchSubscriptions();

        // Subscribe to realtime changes
        const channel = supabase
            .channel('subscriptions_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'subscriptions' }, () => {
                fetchSubscriptions();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    useEffect(() => {
        localStorage.setItem('subtrack_currency', currency);
    }, [currency]);

    const fetchSubscriptions = async () => {
        try {
            const { data, error } = await supabase
                .from('subscriptions')
                .select('*')
                .order('created_at', { ascending: true });

            if (error) throw error;
            setSubscriptions(data || []);
        } catch (error) {
            console.error('Error fetching subscriptions:', error);
        } finally {
            setLoading(false);
        }
    };

    const addSubscription = async (sub) => {
        try {
            // Check for user session first
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase.from('subscriptions').insert([{
                name: sub.name,
                price: sub.price,
                cycle: sub.cycle,
                category: sub.category,
                next_payment: sub.nextPayment,
                user_id: user.id
            }]);

            if (error) throw error;
            // fetchSubscriptions will be triggered by realtime subscription
        } catch (error) {
            console.error('Error adding subscription:', error);
        }
    };

    const removeSubscription = async (id) => {
        try {
            const { error } = await supabase.from('subscriptions').delete().eq('id', id);
            if (error) throw error;
        } catch (error) {
            console.error('Error removing subscription:', error);
        }
    };

    const updateSubscription = async (id, updates) => {
        try {
            // Map frontend camelCase to DB snake_case if needed, 
            // but for now we only edit what's in the DB which handles most.
            // Ideally we'd map 'nextPayment' -> 'next_payment'
            const dbUpdates = { ...updates };
            if (dbUpdates.nextPayment) {
                dbUpdates.next_payment = dbUpdates.nextPayment;
                delete dbUpdates.nextPayment;
            }

            const { error } = await supabase.from('subscriptions').update(dbUpdates).eq('id', id);
            if (error) throw error;
        } catch (error) {
            console.error('Error updating subscription:', error);
        }
    };

    const totalMonthlyCost = subscriptions.reduce((acc, sub) => {
        let price = parseFloat(sub.price);
        // Basic normalization
        if (sub.cycle === 'Yearly') price = price / 12;
        if (sub.cycle === 'Weekly') price = price * 4;
        return acc + price;
    }, 0);

    return {
        subscriptions,
        loading,
        addSubscription,
        removeSubscription,
        updateSubscription,
        totalMonthlyCost,
        currency,
        setCurrency
    };
}
