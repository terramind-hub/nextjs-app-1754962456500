'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { accounts } from '@/lib/data';
import { cn } from '@/lib/utils';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

export default function AccountBalance() {
  // Calculate total balance from all accounts
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  
  // Calculate change from previous period (mock data for demo)
  const previousBalance = totalBalance * 0.95; // Simulate 5% growth
  const change = totalBalance - previousBalance;
  const changePercent = ((change / previousBalance) * 100);
  const isPositive = change >= 0;

  // Format currency safely
  const formatCurrency = (amount: number): string => {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(amount);
    } catch {
      return `$${amount.toFixed(2)}`;
    }
  };

  return (
    <Card className={cn(
      "border-4 border-black shadow-[8px_8px_0px_0px_#000]",
      "bg-gradient-to-br from-green-400 to-green-500",
      "hover:shadow-[12px_12px_0px_0px_#000] transition-all duration-200",
      "transform hover:-translate-x-1 hover:-translate-y-1"
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-3 text-black font-black text-xl">
          <div className="p-2 bg-black rounded-lg">
            <DollarSign className="h-6 w-6 text-green-400" />
          </div>
          Total Balance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="text-4xl font-black text-black">
            {formatCurrency(totalBalance)}
          </div>
          <div className={cn(
            "flex items-center gap-2 text-sm font-bold",
            isPositive ? "text-green-800" : "text-red-800"
          )}>
            {isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>
              {isPositive ? '+' : ''}{formatCurrency(change)} ({changePercent.toFixed(1)}%)
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="text-black font-bold text-sm">ACCOUNTS</div>
          <div className="space-y-2">
            {accounts.length > 0 ? (
              accounts.map((account) => (
                <div
                  key={account.id}
                  className={cn(
                    "flex justify-between items-center p-3",
                    "bg-black/10 border-2 border-black rounded-lg",
                    "font-bold text-black"
                  )}
                >
                  <span className="text-sm">{account.name}</span>
                  <span className="text-sm">{formatCurrency(account.balance)}</span>
                </div>
              ))
            ) : (
              <div className={cn(
                "flex justify-between items-center p-3",
                "bg-black/10 border-2 border-black rounded-lg",
                "font-bold text-black"
              )}>
                <span className="text-sm">No accounts found</span>
                <span className="text-sm">$0.00</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}