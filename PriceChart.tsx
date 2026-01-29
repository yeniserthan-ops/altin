'use client';

import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { BarChart3 } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function PriceChart() {
  const [period, setPeriod] = useState('1d');

  // Örnek veri - gerçek uygulamada API'den gelir
  const generateData = () => {
    const labels = [];
    const data = [];
    const basePrice = 6500;
    
    const points = period === '1d' ? 24 : period === '1w' ? 7 : period === '1m' ? 30 : 365;
    
    for (let i = 0; i < points; i++) {
      if (period === '1d') {
        labels.push(`${i}:00`);
      } else if (period === '1w') {
        const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
        labels.push(days[i]);
      } else if (period === '1m') {
        labels.push(`${i + 1}`);
      } else {
        const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
        labels.push(months[i % 12]);
      }
      
      data.push(basePrice + Math.random() * 200 - 100);
    }
    
    return { labels, data };
  };

  const { labels, data } = generateData();

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Gram Altın (₺)',
        data,
        borderColor: 'rgb(234, 179, 8)',
        backgroundColor: 'rgba(234, 179, 8, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: period === '1d' ? 2 : 0,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        callbacks: {
          label: function(context: any) {
            return `₺${context.parsed.y.toFixed(2)}`;
          }
        }
      },
    },
    scales: {
      y: {
        ticks: {
          callback: function(value: any) {
            return '₺' + value;
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        }
      },
      x: {
        grid: {
          display: false,
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
  };

  const periods = [
    { value: '1d', label: '1 Gün' },
    { value: '1w', label: '1 Hafta' },
    { value: '1m', label: '1 Ay' },
    { value: '1y', label: '1 Yıl' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <BarChart3 className="w-6 h-6 text-gold-600" />
          <h2 className="text-2xl font-bold text-gray-900">Fiyat Grafiği</h2>
        </div>
        
        <div className="flex space-x-2">
          {periods.map((p) => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                period === p.value
                  ? 'bg-gold-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <Line data={chartData} options={options} />
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Açılış</p>
          <p className="text-lg font-bold text-gray-900">₺6,482.50</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Yüksek</p>
          <p className="text-lg font-bold text-green-600">₺6,598.20</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Düşük</p>
          <p className="text-lg font-bold text-red-600">₺6,445.10</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Kapanış</p>
          <p className="text-lg font-bold text-gray-900">₺6,520.75</p>
        </div>
      </div>
    </div>
  );
}
