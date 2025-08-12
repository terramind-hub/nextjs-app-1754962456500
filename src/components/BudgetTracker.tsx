'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { budgets } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function BudgetTracker() {
  // Handle empty budgets array
  if (!budgets || budgets.length === 0) {
    return (
      <Card className="p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
        <h3 className="text-2xl font-black mb-4 text-black">BUDGET TRACKER</h3>
        <div className="text-center py-8">
          <p className="text-lg font-bold text-gray-600 mb-2">NO BUDGETS SET</p>
          <p className="text-sm font-medium text-gray-500">Create your first budget to start tracking!</p>
        </div>
      </Card>
    );
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-red-500';
    if (percentage >= 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getProgressBgColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-red-100';
    if (percentage >= 80) return 'bg-yellow-100';
    return 'bg-green-100';
  };

  const calculatePercentage = (spent: number, budget: number) => {
    if (budget <= 0) return 0;
    return Math.min((spent / budget) * 100, 100);
  };

  return (
    <Card className="p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
      <h3 className="text-2xl font-black mb-6 text-black">BUDGET TRACKER</h3>
      
      <div className="space-y-6">
        {budgets.map((budget) => {
          // Add null checks for budget properties
          const spent = budget.spent || 0;
          const amount = budget.allocated || budget.amount || 0;
          const percentage = calculatePercentage(spent, amount);
          const isOverBudget = percentage >= 100;
          
          return (
            <div key={budget.id} className="space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-lg font-black text-black uppercase">
                    {budget.category}
                  </h4>
                  <p className="text-sm font-bold text-gray-600">
                    ${spent.toFixed(2)} / ${amount.toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <div className={cn(
                    "text-2xl font-black",
                    isOverBudget ? "text-red-500" : "text-black"
                  )}>
                    {percentage.toFixed(0)}%
                  </div>
                  {isOverBudget && (
                    <div className="text-xs font-bold text-red-500 uppercase">
                      OVER BUDGET
                    </div>
                  )}
                </div>
              </div>
              
              <div className={cn(
                "relative h-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
                getProgressBgColor(percentage)
              )}>
                <div
                  className={cn(
                    "h-full transition-all duration-300 border-r-4 border-black",
                    getProgressColor(percentage)
                  )}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
                {isOverBudget && (
                  <div className="absolute inset-0 bg-red-500 opacity-20 animate-pulse" />
                )}
              </div>
              
              <div className="flex justify-between text-xs font-bold text-gray-500 uppercase">
                <span>Remaining: ${Math.max(0, amount - spent).toFixed(2)}</span>
                <span>{budget.period}</span>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 pt-4 border-t-4 border-black">
        <div className="flex justify-between items-center">
          <span className="text-lg font-black text-black uppercase">
            Total Budget
          </span>
          <span className="text-xl font-black text-black">
            ${budgets.reduce((sum, budget) => sum + (budget.allocated || budget.amount || 0), 0).toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-sm font-bold text-gray-600 uppercase">
            Total Spent
          </span>
          <span className="text-lg font-bold text-gray-600">
            ${budgets.reduce((sum, budget) => sum + (budget.spent || 0), 0).toFixed(2)}
          </span>
        </div>
      </div>
    </Card>
  );
}