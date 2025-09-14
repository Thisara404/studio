import PageHeader from '@/components/layout/page-header';
import AddTransactionDialog from '@/components/transactions/add-transaction-dialog';
import TransactionsTable from '@/components/transactions/transactions-table';
import { Button } from '@/components/ui/button';
import { transactions } from '@/lib/data';
import { PlusCircle } from 'lucide-react';

export default function TransactionsPage() {
  return (
    <div className="flex-1 space-y-4">
      <PageHeader
        title="Transactions"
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
      <TransactionsTable transactions={transactions} />
    </div>
  );
}
