import { Remedy, User, UserRole } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Aarav Patel', email: 'aarav@example.com', role: UserRole.USER, status: 'Active', lastActivity: '2 mins ago' },
  { id: '2', name: 'Priya Sharma', email: 'priya@example.com', role: UserRole.USER, status: 'Active', lastActivity: '1 hour ago' },
  { id: '3', name: 'Rohan Gupta', email: 'rohan@example.com', role: UserRole.USER, status: 'Blocked', lastActivity: '2 days ago' },
];

export const MOCK_REMEDY: Remedy = {
  id: 'rem-001',
  title: 'Cooling Pitta Routine',
  condition: 'Heat Imbalance (Pitta)',
  description: 'Your skin indicates a slight accumulation of heat (Pitta). This routine focuses on cooling, hydrating, and calming inflammation using natural astringents.',
  ingredients: ['Aloe Vera Gel', 'Sandalwood Powder', 'Rose Water', 'Cucumber Slices'],
  timeline: [
    { time: '07:00 AM', action: 'Drink warm water with fennel seeds', duration: '5 mins' },
    { time: '07:30 AM', action: 'Gentle yoga (Moon Salutation)', duration: '20 mins' },
    { time: '08:00 PM', action: 'Apply Sandalwood paste to forehead', duration: '15 mins' },
    { time: '09:30 PM', action: 'Screen-free wind down with rose tea', duration: '30 mins' },
  ]
};

export const DASHBOARD_STATS = [
  { label: 'Total Users', value: '1,248', change: '+12%' },
  { label: 'Active Today', value: '432', change: '+5%' },
  { label: 'Scans Processed', value: '8,902', change: '+24%' },
  { label: 'Avg. Engagement', value: '14m', change: '+2%' },
];