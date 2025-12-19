export const CATEGORY_COLORS = {
    'Entertainment': 'group-hover:shadow-red-500/20 group-hover:border-red-500/30',
    'Utilities': 'group-hover:shadow-yellow-500/20 group-hover:border-yellow-500/30',
    'Software': 'group-hover:shadow-blue-500/20 group-hover:border-blue-500/30',
    'Food': 'group-hover:shadow-orange-500/20 group-hover:border-orange-500/30',
    'Health': 'group-hover:shadow-green-500/20 group-hover:border-green-500/30',
    'Other': 'group-hover:shadow-gray-500/20 group-hover:border-gray-500/30',
};

export const getCategoryEmoji = (cat) => {
    switch (cat) {
        case 'Entertainment': return '🍿';
        case 'Utilities': return '⚡';
        case 'Software': return '💻';
        case 'Food': return '🍔';
        case 'Health': return '💪';
        case 'Other': return '📦';
        default: return '📄';
    }
}
