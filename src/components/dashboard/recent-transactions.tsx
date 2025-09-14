import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import type { Transaction } from '@/lib/types';
import { categories } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';

type RecentTransactionsProps = {
  transactions: Transaction[];
  className?: string;
};

export default function RecentTransactions({
  transactions,
  className,
}: RecentTransactionsProps) {
  const recentTransactions = [...transactions]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 5);

  const getCategoryIcon = (categoryValue: string) => {
    const category = categories.find((c) => c.value === categoryValue);
    return category ? <category.icon className="h-4 w-4" /> : null;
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
    <Card className={className}>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>
            Your 5 most recent financial activities.
          </CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/transactions">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTransactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                     <Badge variant="outline" className="p-2">
                        {getCategoryIcon(transaction.category)}
                     </Badge>
                    <div>
                        <div className="font-medium">{transaction.description}</div>
                        <div className="text-sm text-muted-foreground capitalize">
                            {transaction.category}
                        </div>
                    </div>
                  </div>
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
