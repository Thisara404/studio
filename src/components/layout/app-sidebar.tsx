'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ArrowLeftRight,
  PiggyBank,
  FileText,
  Leaf,
  Menu,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { href: '/budgets', icon: PiggyBank, label: 'Budgets' },
  { href: '/reports', icon: FileText, label: 'Reports' },
];

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

export default function AppSidebar() {
  const pathname = usePathname();

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="text-lg font-headline">Verde Budget</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-2 px-4">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-secondary',
              pathname === item.href && 'bg-secondary text-primary'
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto p-4">
        <div className="flex items-center gap-4 rounded-lg bg-secondary p-3">
            {userAvatar && (
                 <Image
                    src={userAvatar.imageUrl}
                    alt={userAvatar.description}
                    width={40}
                    height={40}
                    className="rounded-full"
                    data-ai-hint={userAvatar.imageHint}
                />
            )}
          <div>
            <p className="font-semibold">Jane Doe</p>
            <p className="text-xs text-muted-foreground">jane.doe@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden border-r bg-card md:block md:w-64">
        {sidebarContent}
      </div>
      <header className="flex h-14 items-center gap-4 border-b bg-card px-4 md:hidden">
         <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
                {sidebarContent}
            </SheetContent>
        </Sheet>
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="sr-only">Verde Budget</span>
        </Link>
      </header>
    </>
  );
}
