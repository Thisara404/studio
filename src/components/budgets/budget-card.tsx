'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Budget } from '@/lib/types';
import { categories } from '@/lib/data';
import { Button } from '../ui/button';

type BudgetCardProps = {
  budget: Budget;
  spent: number;
};

export default function BudgetCard({ budget, spent }: BudgetCardProps) {
  const [budgetAmount, setBudgetAmount] = useState(budget.amount);
  const progress = (spent / budgetAmount) * 100;

  const remaining = budgetAmount - spent;
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };
  
  const CategoryIcon = categories.find(c => c.value === budget.category)?.icon;


  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
            {CategoryIcon && <CategoryIcon className="h-5 w-5 text-muted-foreground" />}
            <span className="capitalize">{budget.category}</span>
        </CardTitle>
        <CardDescription>
            {formatCurrency(spent)} spent of {formatCurrency(budgetAmount)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={progress} aria-label={`${Math.round(progress)}% spent`} />
        <p className={`mt-2 text-sm ${remaining >= 0 ? 'text-muted-foreground' : 'text-destructive'}`}>
          {remaining >= 0 ? `${formatCurrency(remaining)} remaining` : `${formatCurrency(Math.abs(remaining))} over budget`}
        </p>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-center gap-2">
            <Label htmlFor={`budget-${budget.id}`} className="sr-only">Set Budget</Label>
            <Input id={`budget-${budget.id}`} type="number" value={budgetAmount} onChange={(e) => setBudgetAmount(Number(e.target.value))} className="h-9"/>
            <Button variant="outline" size="sm" className="h-9">Set</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
