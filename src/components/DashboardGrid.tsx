'use client';

import AccountBalance from '@/components/AccountBalance';
import SpendingChart from '@/components/SpendingChart';
import TransactionList from '@/components/TransactionList';
import BudgetTracker from '@/components/BudgetTracker';
import InvestmentOverview from '@/components/InvestmentOverview';
import ExpenseBreakdown from '@/components/ExpenseBreakdown';

export default function DashboardGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {/* Account Balance - Large widget spanning 2 columns on larger screens */}
      <div className="lg:col-span-2 xl:col-span-2">
        <AccountBalance />
      </div>

      {/* Spending Chart - Single column */}
      <div className="md:col-span-1 lg:col-span-1 xl:col-span-1">
        <SpendingChart />
      </div>

      {/* Investment Overview - Single column */}
      <div className="md:col-span-1 lg:col-span-1 xl:col-span-1">
        <InvestmentOverview />
      </div>

      {/* Budget Tracker - Spans 2 columns on medium screens, 1 on large */}
      <div className="md:col-span-2 lg:col-span-1 xl:col-span-1">
        <BudgetTracker />
      </div>

      {/* Expense Breakdown - Single column */}
      <div className="md:col-span-1 lg:col-span-1 xl:col-span-1">
        <ExpenseBreakdown />
      </div>

      {/* Transaction List - Spans remaining space, asymmetrical positioning */}
      <div className="md:col-span-2 lg:col-span-2 xl:col-span-2">
        <TransactionList />
      </div>
    </div>
  );
}