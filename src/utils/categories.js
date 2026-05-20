export const categories = [
  { key: 'music', label: 'Music & Nightlife', emoji: '🎵', color: '#8B5CF6', bg: '#EDE9FE' },
  { key: 'food', label: 'Food & Drinks', emoji: '🍜', color: '#F59E0B', bg: '#FEF3C7' },
  { key: 'sports', label: 'Sports & Fitness', emoji: '⚽', color: '#10B981', bg: '#D1FAE5' },
  { key: 'education', label: 'Education & Workshops', emoji: '📚', color: '#0EA5E9', bg: '#E0F2FE' },
  { key: 'arts', label: 'Arts & Culture', emoji: '🎨', color: '#EC4899', bg: '#FCE7F3' },
  { key: 'community', label: 'Community & Networking', emoji: '🤝', color: '#F97316', bg: '#FFF7ED' },
];

export const getCategoryByKey = (key) => categories.find(c => c.key === key) || categories[0];
