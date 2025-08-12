'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { transactions } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownLeft, ShoppingCart, Car, Home, Coffee, Gamepad2, Heart, Zap } from 'lucide-react';

const categoryIcons = {
  food: Coffee,
  transport: Car,
  shopping: ShoppingCart,
  entertainment: Gamepad2,
  utilities: Zap,
  healthcare: Heart,
  housing: Home,
  other: ArrowUpRight,
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

export default function TransactionList() {
  const recentTransactions = transactions.slice(0, 8);

  return (
    <Card className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
      <CardHeader className="border-b-4 border-black bg-gradient-to-r from-pink-400 to-purple-500 p-6">
        <CardTitle className="text-2xl font-black text-white drop-shadow-lg">
          Recent Transactions
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {recentTransactions.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-xl font-bold text-gray-600">No transactions</p>
          </div>
        ) : (
          <div className="divide-y-4 divide-black">
            {recentTransactions.map((transaction) => {
              const IconComponent = categoryIcons[transaction.category as keyof typeof categoryIcons] || ArrowUpRight;
              const isExpense = transaction.type === 'expense';
              
              return (
                <div
                  key={transaction.id}
                  className={cn(
                    "flex items-center justify-between p-4 hover:bg-gray-50 transition-colors",
                    "border-l-8",
                    isExpense ? "border-l-red-500" : "border-l-green-500"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-3 rounded-none border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
                      isExpense ? "bg-red-400" : "bg-green-400"
                    )}>
                      <IconComponent className="h-5 w-5 text-black" />
                    </div>
                    <div>
                      <p className="font-bold text-lg text-black leading-tight">
                        {transaction.description}
                      </p>
                      <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        {transaction.category} • {formatDate(transaction.date)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={cn(
                      "flex items-center gap-1 font-black text-lg",
                      isExpense ? "text-red-600" : "text-green-600"
                    )}>
                      {isExpense ? (
                        <ArrowDownLeft className="h-4 w-4" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                      <span>
                        {isExpense ? '-' : '+'}{formatCurrency(Math.abs(transaction.amount))}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {transaction.account}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}