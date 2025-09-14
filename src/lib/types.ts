import type { LucideIcon } from 'lucide-react';

export type Transaction = {
  id: string;
  date: Date;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
};

export type Category = {
  value: string;
  label: string;
  icon: LucideIcon;
};

export type Budget = {
  id: string;
  category: string;
  amount: number;
};
