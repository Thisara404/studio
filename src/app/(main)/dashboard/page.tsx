import PageHeader from '@/components/layout/page-header';
import OverviewCards from '@/components/dashboard/overview-cards';
import SpendingChart from '@/components/dashboard/spending-chart';
import RecentTransactions from '@/components/dashboard/recent-transactions';
import AddTransactionDialog from '@/components/transactions/add-transaction-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { transactions, budgets, categories } from '@/lib/data';

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4">
      <PageHeader
        title="Dashboard"
        actions={
          <AddTransactionDialog
            trigger={
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Transaction
              </Button>
            }
          />
        }
      />
      <div className="space-y-6">
        <OverviewCards transactions={transactions} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <SpendingChart
            transactions={transactions}
            className="lg:col-span-4"
          />
          <RecentTransactions
            transactions={transactions}
            className="lg:col-span-3"
          />
        </div>
      </div>
    </div>
  );
}
