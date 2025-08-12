'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { expenseCategories } from '@/lib/data';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

// Brutalist color palette for expense categories
const categoryColors = [
  '#00ff41', // neon green
  '#ff0080', // hot pink
  '#00d4ff', // electric blue
  '#ffff00', // bright yellow
  '#ff4500', // orange red
  '#8a2be2', // blue violet
  '#ff1493', // deep pink
  '#00ffff', // cyan
];

export default function ExpenseBreakdown() {
  // Use seed data if no categories available
  const categories = expenseCategories.length > 0 ? expenseCategories : [
    { name: 'Food', amount: 1200, percentage: 30 },
    { name: 'Transport', amount: 800, percentage: 20 },
    { name: 'Entertainment', amount: 600, percentage: 15 },
    { name: 'Shopping', amount: 500, percentage: 12.5 },
    { name: 'Bills', amount: 450, percentage: 11.25 },
    { name: 'Health', amount: 300, percentage: 7.5 },
    { name: 'Other', amount: 150, percentage: 3.75 },
  ];

  const totalExpenses = categories.reduce((sum, cat) => sum + cat.amount, 0);

  return (
    <Card className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
      <CardHeader className="border-b-4 border-black bg-gradient-to-r from-purple-400 to-pink-400">
        <CardTitle className="text-2xl font-black text-black uppercase tracking-wider">
          EXPENSE BREAKDOWN
        </CardTitle>
        <div className="text-black font-bold text-lg">
          Total: ${totalExpenses.toLocaleString()}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {/* Bar Chart */}
        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={categories}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <XAxis 
                dataKey="name" 
                axisLine={{ stroke: '#000', strokeWidth: 3 }}
                tickLine={{ stroke: '#000', strokeWidth: 2 }}
                tick={{ fontSize: 12, fontWeight: 'bold', fill: '#000' }}
              />
              <YAxis 
                axisLine={{ stroke: '#000', strokeWidth: 3 }}
                tickLine={{ stroke: '#000', strokeWidth: 2 }}
                tick={{ fontSize: 12, fontWeight: 'bold', fill: '#000' }}
              />
              <Bar 
                dataKey="amount" 
                stroke="#000" 
                strokeWidth={3}
                radius={0}
              >
                {categories.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={categoryColors[index % categoryColors.length]} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category List */}
        <div className="space-y-3">
          {categories.map((category, index) => (
            <div 
              key={category.name}
              className="flex items-center justify-between p-3 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              style={{ backgroundColor: categoryColors[index % categoryColors.length] }}
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 border-2 border-black"
                  style={{ backgroundColor: categoryColors[index % categoryColors.length] }}
                />
                <span className="font-black text-black uppercase tracking-wide">
                  {category.name}
                </span>
              </div>
              <div className="text-right">
                <div className="font-black text-black text-lg">
                  ${category.amount.toLocaleString()}
                </div>
                <div className="font-bold text-black text-sm">
                  {category.percentage}%
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="p-4 border-3 border-black bg-yellow-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-black font-black text-sm uppercase tracking-wide">
              Categories
            </div>
            <div className="text-black font-black text-2xl">
              {categories.length}
            </div>
          </div>
          <div className="p-4 border-3 border-black bg-cyan-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-black font-black text-sm uppercase tracking-wide">
              Avg per Category
            </div>
            <div className="text-black font-black text-2xl">
              ${Math.round(totalExpenses / categories.length).toLocaleString()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}