'use client';

import { useState } from 'react';
import { Calculator } from 'lucide-react';

export default function GoldCalculator({ currentPrice }: { currentPrice: number }) {
  const [gram, setGram] = useState(1);
  const [ayar, setAyar] = useState(24);

  const ayarOptions = [
    { value: 24, label: '24 Ayar', purity: 0.999, desc: 'Saf Altın' },
    { value: 22, label: '22 Ayar', purity: 0.916, desc: 'Bilezik' },
    { value: 18, label: '18 Ayar', purity: 0.750, desc: 'Mücevher' },
    { value: 14, label: '14 Ayar', purity: 0.583, desc: 'Takı' },
    { value: 8, label: '8 Ayar', purity: 0.333, desc: 'Aksesuar' },
  ];

  const selectedAyar = ayarOptions.find(a => a.value === ayar);
  const totalValue = currentPrice * gram * (selectedAyar?.purity || 1);

  const quickAmounts = [1, 5, 10, 25, 50, 100];

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <Calculator className="w-6 h-6 text-gold-600" />
          <h2 className="text-2xl font-bold text-gray-900">Altın Hesaplama</h2>
        </div>
        <p className="text-gray-600">Canlı fiyatlarla hesapla</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Sol Taraf - Hesaplama Formu */}
        <div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Gram Miktarı
            </label>
            <div className="relative">
              <input
                type="number"
                value={gram}
                onChange={(e) => setGram(Number(e.target.value))}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gold-500 focus:outline-none text-lg font-semibold"
                min="0"
                step="0.01"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                gram
              </span>
            </div>
            
            {/* Hızlı Seçim Butonları */}
            <div className="grid grid-cols-6 gap-2 mt-3">
              {quickAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setGram(amount)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition ${
                    gram === amount
                      ? 'bg-gold-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {amount}g
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Ayar (Saflık)
            </label>
            <select
              value={ayar}
              onChange={(e) => setAyar(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-gold-500 focus:outline-none text-lg font-semibold appearance-none cursor-pointer"
            >
              {ayarOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} ({option.purity * 100}%)
                </option>
              ))}
            </select>
          </div>

          <div className="bg-gradient-to-r from-gold-500 to-gold-600 rounded-xl p-6 text-white">
            <p className="text-sm opacity-90 mb-1">Toplam Değer</p>
            <p className="text-4xl font-bold">
              ₺{totalValue.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-sm opacity-75 mt-2">
              {gram}g × {selectedAyar?.label} × ₺{currentPrice.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Sağ Taraf - Ayar Bilgileri */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Altın Ayarları</h3>
          <div className="space-y-3">
            {ayarOptions.map((option) => (
              <div
                key={option.value}
                className={`p-4 rounded-lg border-2 transition cursor-pointer ${
                  ayar === option.value
                    ? 'border-gold-500 bg-gold-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setAyar(option.value)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      ayar === option.value ? 'bg-gold-500 text-white' : 'bg-gray-200 text-gray-700'
                    }`}>
                      {option.value}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{option.label}</p>
                      <p className="text-sm text-gray-600">{option.desc}</p>
                    </div>
                  </div>
                  <div className={`font-bold ${
                    ayar === option.value ? 'text-gold-600' : 'text-gray-600'
                  }`}>
                    {(option.purity * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Not:</strong> Hesaplamalar canlı gram altın fiyatı baz alınarak yapılır. 
              İşçilik ve kuyumcu kar marjı dahil değildir.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
