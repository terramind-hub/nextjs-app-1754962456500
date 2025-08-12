'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { spendingData } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function SpendingChart() {
  // Fallback data if spendingData is empty
  const chartData = spendingData && spendingData.length > 0 ? spendingData : [
    { month: 'Jan', amount: 2400 },
    { month: 'Feb', amount: 1398 },
    { month: 'Mar', amount: 9800 },
    { month: 'Apr', amount: 3908 },
    { month: 'May', amount: 4800 },
    { month: 'Jun', amount: 3800 },
  ];

  return (
    <Card className={cn(
      "border-4 border-black shadow-[8px_8px_0px_0px_#000]",
      "bg-white hover:shadow-[12px_12px_0px_0px_#000]",
      "transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1"
    )}>
      <CardHeader className="border-b-4 border-black bg-gradient-to-r from-pink-400 to-purple-500">
        <CardTitle className="text-2xl font-black text-white drop-shadow-[2px_2px_0px_#000]">
          SPENDING TRENDS
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 bg-gray-50">
        {chartData.length === 0 ? (
          <div className="flex items-center justify-center h-64 border-4 border-dashed border-black bg-yellow-200">
            <p className="text-xl font-black text-black">NO DATA AVAILABLE</p>
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 20,
                }}
              >
                <CartesianGrid 
                  strokeWidth={3} 
                  stroke="#000" 
                  strokeDasharray="none"
                />
                <XAxis 
                  dataKey="month" 
                  axisLine={{ stroke: '#000', strokeWidth: 4 }}
                  tickLine={{ stroke: '#000', strokeWidth: 3 }}
                  tick={{ 
                    fontSize: 14, 
                    fontWeight: 'bold', 
                    fill: '#000' 
                  }}
                />
                <YAxis 
                  axisLine={{ stroke: '#000', strokeWidth: 4 }}
                  tickLine={{ stroke: '#000', strokeWidth: 3 }}
                  tick={{ 
                    fontSize: 14, 
                    fontWeight: 'bold', 
                    fill: '#000' 
                  }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#00ff00" 
                  strokeWidth={6}
                  dot={{ 
                    fill: '#00ff00', 
                    stroke: '#000', 
                    strokeWidth: 3, 
                    r: 8 
                  }}
                  activeDot={{ 
                    r: 12, 
                    fill: '#ff0080', 
                    stroke: '#000', 
                    strokeWidth: 4 
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}