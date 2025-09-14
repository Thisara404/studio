import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Transaction } from '@/lib/types';
import { categories } from '@/lib/data';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

type TransactionsTableProps = {
  transactions: Transaction[];
};

export default function TransactionsTable({
  transactions,
}: TransactionsTableProps) {
  const sortedTransactions = [...transactions].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  );

  const getCategoryIcon = (categoryValue: string) => {
    const category = categories.find((c) => c.value === categoryValue);
    return category ? <category.icon className="h-4 w-4 text-muted-foreground" /> : null;
  };
  
  const formatCurrency = (amount: number, type: 'income' | 'expense') => {
    const sign = type === 'income' ? '+' : '-';
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
    return `${sign} ${formatted}`;
  };


  return (
    <Card>
        <CardHeader>
            <CardTitle>All Transactions</CardTitle>
            <CardDescription>A complete record of your financial activities.</CardDescription>
        </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedTransactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="hidden md:table-cell">
                  {format(transaction.date, 'MMM d, yyyy')}
                </TableCell>
                <TableCell>
                  <div className='flex flex-col'>
                    <span className="font-medium">{transaction.description}</span>
                    <span className="text-muted-foreground md:hidden text-sm">{format(transaction.date, 'MMM d, yyyy')}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize flex items-center gap-2 w-fit">
                    {getCategoryIcon(transaction.category)}
                    {transaction.category}
                  </Badge>
                </TableCell>
                <TableCell
                  className={cn(
                    'text-right font-mono',
                    transaction.type === 'income'
                      ? 'text-green-600'
                      : 'text-red-600'
                  )}
                >
                  {formatCurrency(transaction.amount, transaction.type)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
