import { User, TrendingUp, Calendar, DollarSign, Sparkles, TrendingDown } from 'lucide-react';
import type { Stage } from '@/types';

export const STAGES: Stage[] = [
  { id: 'prospect', name: 'Prospect', color: 'from-blue-400 to-blue-600', icon: User },
  { id: 'qualified', name: 'Qualified', color: 'from-purple-400 to-purple-600', icon: TrendingUp },
  { id: 'proposal', name: 'Proposal', color: 'from-orange-400 to-orange-600', icon: Calendar },
  { id: 'negotiation', name: 'Negotiation', color: 'from-yellow-400 to-yellow-600', icon: DollarSign },
  { id: 'won', name: 'Won', color: 'from-green-400 to-green-600', icon: Sparkles },
  { id: 'lost', name: 'Lost', color: 'from-red-400 to-red-600', icon: TrendingDown }
];

export const CONFETTI_COLORS = [
  '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'
];

export const ANIMATION_DURATIONS = {
  CONFETTI: 5000,
  CARD_HOVER: 300,
  FORM_BOUNCE: 600,
} as const;