import { TrendingUp, TrendingDown } from 'lucide-react';

interface PriceCardProps {
  title: string;
  price: number;
  change: number;
  icon: 'gold' | 'dollar' | 'euro';
}

export default function PriceCard({ title, price, change, icon }: PriceCardProps) {
  const isPositive = change >= 0;
  
  const iconEmoji = {
    gold: '🪙',
    dollar: '💵',
    euro: '💶'
  }[icon];

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-600 font-medium">{title}</span>
        <span className="text-2xl">{iconEmoji}</span>
      </div>
      
      <div className="mb-2">
        <span className="text-3xl font-bold text-gray-900">
          ₺{price.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>
      
      <div className={`flex items-center space-x-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        <span className="font-semibold">{Math.abs(change)}%</span>
      </div>
    </div>
  );
}
