'use client';

import { useState } from 'react';
import { Bell, Check } from 'lucide-react';

export default function PriceAlarm() {
  const [email, setEmail] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [alarmType, setAlarmType] = useState('up');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // API'ye gönder
    try {
      await fetch('/api/alarm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, targetPrice, alarmType })
      });
      
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
        setTargetPrice('');
      }, 3000);
    } catch (error) {
      console.error('Alarm kurma hatası:', error);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl shadow-lg p-8 text-white">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="w-8 h-8" />
          <h2 className="text-3xl font-bold">Fiyat Alarmı</h2>
        </div>

        {submitted ? (
          <div className="bg-white/20 backdrop-blur rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Alarm Kuruldu!</h3>
            <p className="text-blue-100">Hedef fiyata ulaşıldığında size email göndereceğiz.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Alarm Türü */}
              <div>
                <label className="block text-sm font-semibold mb-3">Alarm Türü</label>
                <div className="space-y-3">
                  <label className={`flex items-center p-4 rounded-lg cursor-pointer transition ${
                    alarmType === 'up' ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
                  }`}>
                    <input
                      type="radio"
                      name="alarmType"
                      value="up"
                      checked={alarmType === 'up'}
                      onChange={(e) => setAlarmType(e.target.value)}
                      className="w-4 h-4 text-gold-500"
                    />
                    <div className="ml-3">
                      <p className="font-semibold">Fiyat Yükselince</p>
                      <p className="text-sm text-blue-100">Üzerine çıkınca bildir</p>
                    </div>
                  </label>

                  <label className={`flex items-center p-4 rounded-lg cursor-pointer transition ${
                    alarmType === 'down' ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
                  }`}>
                    <input
                      type="radio"
                      name="alarmType"
                      value="down"
                      checked={alarmType === 'down'}
                      onChange={(e) => setAlarmType(e.target.value)}
                      className="w-4 h-4 text-gold-500"
                    />
                    <div className="ml-3">
                      <p className="font-semibold">Fiyat Düşünce</p>
                      <p className="text-sm text-blue-100">Altına inince bildir</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Email ve Fiyat */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">E-posta Adresi</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@email.com"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border-2 border-white/30 placeholder-white/50 focus:bg-white/30 focus:outline-none focus:border-white/50 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Hedef Fiyat</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 font-bold">₺</span>
                    <input
                      type="number"
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                      placeholder="6500.00"
                      step="0.01"
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/20 border-2 border-white/30 placeholder-white/50 focus:bg-white/30 focus:outline-none focus:border-white/50 transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-blue-600 font-bold py-3 px-6 rounded-lg hover:bg-blue-50 transition shadow-lg"
                >
                  Alarm Kur
                </button>

                <p className="text-xs text-blue-100 text-center">
                  Spam göndermiyoruz. İstediğiniz zaman alarmı iptal edebilirsiniz.
                </p>
              </div>
            </div>
          </form>
        )}

        {/* Nasıl Çalışır */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold">1</span>
            </div>
            <h4 className="font-semibold mb-1">Hedef Belirle</h4>
            <p className="text-sm text-blue-100">İstediğiniz fiyatı girin</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold">2</span>
            </div>
            <h4 className="font-semibold mb-1">Alarm Türü Seç</h4>
            <p className="text-sm text-blue-100">Yükseliş veya düşüş</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold">3</span>
            </div>
            <h4 className="font-semibold mb-1">Bildirim Al</h4>
            <p className="text-sm text-blue-100">E-posta ile anında haber</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white/10 rounded-lg border border-white/20">
          <p className="text-sm">
            <strong>İpucu:</strong> Birden fazla alarm oluşturarak farklı fiyat seviyelerini takip edebilirsiniz.
          </p>
        </div>
      </div>
    </div>
  );
}
