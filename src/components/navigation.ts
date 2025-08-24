import { User } from '../types';

export const getDashboardPath = (user: User | null): string => {
  if (!user) return '/login';
  if (user.role === 'donor') return '/donor-dashboard';
  if (user.role === 'hospital') return '/analytics';
  return '/dashboard';
};