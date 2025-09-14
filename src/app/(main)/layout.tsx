import AppSidebar from '@/components/layout/app-sidebar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 flex-col p-4 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
