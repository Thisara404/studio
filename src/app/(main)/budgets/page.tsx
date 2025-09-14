import PageHeader from '@/components/layout/page-header';
import BudgetCard from '@/components/budgets/budget-card';
import { budgets, transactions } from '@/lib/data';

export default function BudgetsPage() {
  const spendingByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  return (
    <div className="flex-1 space-y-4">
      <PageHeader title="Budgets" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {budgets.map((budget) => (
          <BudgetCard
            key={budget.id}
            budget={budget}
            spent={spendingByCategory[budget.category] || 0}
          />
        ))}
      </div>
    </div>
  );
}
