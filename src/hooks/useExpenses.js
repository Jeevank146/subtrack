import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useExpenses() {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchExpenses();

        // Subscribe to realtime changes
        const channel = supabase
            .channel('expenses_changes')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'expenses' }, () => {
                fetchExpenses();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const fetchExpenses = async () => {
        try {
            const { data, error } = await supabase
                .from('expenses')
                .select('*')
                .order('date', { ascending: false }); // Newest first

            if (error) throw error;
            setExpenses(data || []);
        } catch (error) {
            console.error('Error fetching expenses:', error);
        } finally {
            setLoading(false);
        }
    };

    const addExpense = async (expense) => {
        try {
            // Check for user session first
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase.from('expenses').insert([{
                title: expense.title,
                amount: expense.amount,
                category: expense.category,
                date: expense.date,
                user_id: user.id
            }]);

            if (error) throw error;
        } catch (error) {
            console.error('Error adding expense:', error);
        }
    };

    const removeExpense = async (id) => {
        try {
            const { error } = await supabase.from('expenses').delete().eq('id', id);
            if (error) throw error;
        } catch (error) {
            console.error('Error removing expense:', error);
        }
    };

    // Calculate total spend for the current month
    const currentMonthSpend = expenses.reduce((acc, expense) => {
        const expenseDate = new Date(expense.date);
        const now = new Date();
        if (expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()) {
            return acc + parseFloat(expense.amount);
        }
        return acc;
    }, 0);

    return {
        expenses,
        loading,
        addExpense,
        removeExpense,
        currentMonthSpend
    };
}
