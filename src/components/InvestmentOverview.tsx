'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { investments } from '@/lib/data';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#00ff00', '#ff00ff', '#00ffff', '#ffff00', '#ff6600', '#9900ff'];

export default function InvestmentOverview() {
  const totalValue = investments.reduce((sum, inv) => sum + inv.value, 0);
  const totalReturn = investments.reduce((sum, inv) => sum + (inv.value - inv.cost), 0);
  const returnPercentage = totalValue > 0 ? ((totalReturn / (totalValue - totalReturn)) * 100) : 0;

  const chartData = investments.length > 0 ? investments.map(inv => ({
    name: inv.symbol,
    value: inv.value,
    percentage: ((inv.value / totalValue) * 100).toFixed(1)
  })) : [
    { name: 'AAPL', value: 15000, percentage: '40.0' },
    { name: 'GOOGL', value: 12000, percentage: '32.0' },
    { name: 'TSLA', value: 8000, percentage: '21.3' },
    { name: 'MSFT', value: 2500, percentage: '6.7' }
  ];

  const displayTotalValue = investments.length > 0 ? totalValue : 37500;
  const displayReturn = investments.length > 0 ? totalReturn : 5250;
  const displayReturnPercentage = investments.length > 0 ? returnPercentage : 16.3;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-black border-4 border-white p-3 shadow-[8px_8px_0px_0px_#00ff00]">
          <p className="text-white font-bold text-lg">{data.name}</p>
          <p className="text-[#00ff00] font-bold">
            {formatCurrency(data.value)} ({data.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#ff00ff] h-full">
      <CardHeader className="border-b-4 border-black bg-[#00ff00] p-6">
        <CardTitle className="text-2xl font-black text-black flex items-center gap-3">
          <DollarSign className="w-8 h-8" />
          INVESTMENT PORTFOLIO
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-black border-4 border-white p-4 shadow-[4px_4px_0px_0px_#00ffff]">
            <div className="text-[#00ff00] text-sm font-bold uppercase tracking-wider">
              Total Value
            </div>
            <div className="text-white text-2xl font-black">
              {formatCurrency(displayTotalValue)}
            </div>
          </div>
          
          <div className="bg-black border-4 border-white p-4 shadow-[4px_4px_0px_0px_#ffff00]">
            <div className="text-[#00ff00] text-sm font-bold uppercase tracking-wider">
              Total Return
            </div>
            <div className={cn(
              "text-2xl font-black flex items-center gap-2",
              displayReturn >= 0 ? "text-[#00ff00]" : "text-[#ff00ff]"
            )}>
              {displayReturn >= 0 ? (
                <TrendingUp className="w-6 h-6" />
              ) : (
                <TrendingDown className="w-6 h-6" />
              )}
              {formatCurrency(Math.abs(displayReturn))}
            </div>
          </div>
          
          <div className="bg-black border-4 border-white p-4 shadow-[4px_4px_0px_0px_#ff6600]">
            <div className="text-[#00ff00] text-sm font-bold uppercase tracking-wider">
              Return %
            </div>
            <div className={cn(
              "text-2xl font-black flex items-center gap-2",
              displayReturnPercentage >= 0 ? "text-[#00ff00]" : "text-[#ff00ff]"
            )}>
              {displayReturnPercentage >= 0 ? (
                <TrendingUp className="w-6 h-6" />
              ) : (
                <TrendingDown className="w-6 h-6" />
              )}
              {Math.abs(displayReturnPercentage).toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Portfolio Allocation Chart */}
        <div className="bg-black border-4 border-white p-6 shadow-[6px_6px_0px_0px_#9900ff]">
          <h3 className="text-[#00ff00] text-xl font-black mb-4 uppercase tracking-wider">
            Portfolio Allocation
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    stroke="#000"
                    strokeWidth={3}
                  >
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend */}
            <div className="space-y-3">
              {chartData.map((item, index) => (
                <div 
                  key={item.name}
                  className="flex items-center justify-between bg-white border-2 border-black p-3 shadow-[3px_3px_0px_0px_#000]"
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-6 h-6 border-2 border-black"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="font-black text-black text-lg">
                      {item.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-black text-lg">
                      {formatCurrency(item.value)}
                    </div>
                    <div className="font-bold text-gray-600 text-sm">
                      {item.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}