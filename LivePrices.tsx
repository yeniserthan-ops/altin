'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function LivePrices({ prices, loading }: any) {
  const [activeTab, setActiveTab] = useState('altin');

  const altinData = prices ? [
    { name: 'Gram Altın', alis: prices.gram?.alis, satis: prices.gram?.satis, change: 2.47 },
    { name: 'Çeyrek Altın', alis: prices.ceyrek?.alis, satis: prices.ceyrek?.satis, change: 2.17 },
    { name: 'Yarım Altın', alis: prices.yarim?.alis, satis: prices.yarim?.satis, change: 2.15 },
    { name: 'Tam Altın', alis: prices.tam?.alis, satis: prices.tam?.satis, change: 2.12 },
    { name: 'Cumhuriyet Altını', alis: prices.cumhuriyet?.alis, satis: prices.cumhuriyet?.satis, change: 2.05 },
    { name: '22 Ayar Bilezik', alis: prices.bilezik?.alis, satis: prices.bilezik?.satis, change: 2.38 },
    { name: 'Ons Altın ($)', alis: 2847.50, satis: 2849.20, change: 1.85 },
  ] : [];

  const dovizData = [
    { name: 'Dolar', alis: 34.2345, satis: 34.2567, change: 0.15 },
    { name: 'Euro', alis: 37.8123, satis: 37.8456, change: -0.23 },
    { name: 'Sterlin', alis: 43.1234, satis: 43.1678, change: 0.08 },
    { name: 'İsviçre Frangı', alis: 38.5432, satis: 38.5876, change: 0.12 },
  ];

  const data = activeTab === 'altin' ? altinData : dovizData;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Canlı Fiyatlar</h2>
          <p className="text-gray-600">Anlık piyasa verileri • Otomatik güncelleme</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-sm text-green-600 font-medium">Canlı</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6 border-b">
        <button
          onClick={() => setActiveTab('altin')}
          className={`pb-3 px-4 font-semibold transition ${
            activeTab === 'altin'
              ? 'text-gold-600 border-b-2 border-gold-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Altın Fiyatları
        </button>
        <button
          onClick={() => setActiveTab('doviz')}
          className={`pb-3 px-4 font-semibold transition ${
            activeTab === 'doviz'
              ? 'text-gold-600 border-b-2 border-gold-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Döviz Kurları
        </button>
      </div>

      {/* Tablo */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Sembol</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Alış</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Satış</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Değişim</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array(7).fill(0).map((_, i) => (
                <tr key={i} className="border-b">
                  <td className="py-4 px-4"><div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div></td>
                  <td className="py-4 px-4"><div className="h-4 bg-gray-200 rounded w-20 ml-auto animate-pulse"></div></td>
                  <td className="py-4 px-4"><div className="h-4 bg-gray-200 rounded w-20 ml-auto animate-pulse"></div></td>
                  <td className="py-4 px-4"><div className="h-4 bg-gray-200 rounded w-16 ml-auto animate-pulse"></div></td>
                </tr>
              ))
            ) : (
              data.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50 transition">
                  <td className="py-4 px-4 font-medium text-gray-900">{item.name}</td>
                  <td className="text-right py-4 px-4 text-gray-900">
                    ₺{item.alis?.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="text-right py-4 px-4 text-gray-900">
                    ₺{item.satis?.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className={`text-right py-4 px-4 font-semibold ${
                    item.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <div className="flex items-center justify-end space-x-1">
                      {item.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span>{Math.abs(item.change)}%</span>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-center">
        <span className="text-sm text-gray-500">• {data.length} sembol</span>
      </div>
    </div>
  );
}
