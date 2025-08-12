import Header from '@/components/Header';
import DashboardGrid from '@/components/DashboardGrid';

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-black mb-2 tracking-tight">
            FINANCE DASHBOARD
          </h1>
          <p className="text-lg text-gray-700 font-bold">
            Your financial overview at a glance
          </p>
        </div>
        <DashboardGrid />
      </main>
    </div>
  );
}