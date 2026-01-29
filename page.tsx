'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, Calculator, Bell, BarChart3 } from 'lucide-react';
import PriceCard from './components/PriceCard';
import LivePrices from './components/LivePrices';
import GoldCalculator from './components/GoldCalculator';
import PriceChart from './components/PriceChart';
import PriceAlarm from './components/PriceAlarm';
import NewsSection from './components/NewsSection';

export default function Home() {
  const [goldPrices, setGoldPrices] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, 15000); // 15 saniyede bir güncelle
    return () => clearInterval(interval);
  }, []);

  const fetchPrices = async () => {
    try {
      const response = await fetch('/api/prices');
      const data = await response.json();
      setGoldPrices(data);
      setLastUpdate(new Date());
      setLoading(false);
    } catch (error) {
      console.error('Fiyat çekme hatası:', error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">₺</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gold-600 to-gold-800 bg-clip-text text-transparent">
                AltınBilgi
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#canli-fiyatlar" className="text-gray-700 hover:text-gold-600 font-medium">Canlı Fiyatlar</a>
              <a href="#grafik" className="text-gray-700 hover:text-gold-600 font-medium">Grafikler</a>
              <a href="#hesapla" className="text-gray-700 hover:text-gold-600 font-medium">Hesaplama</a>
              <a href="#haberler" className="text-gray-700 hover:text-gold-600 font-medium">Haberler</a>
              <a href="#alarm" className="text-gray-700 hover:text-gold-600 font-medium">Alarm Kur</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gold-500 to-gold-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold mb-2">Piyasalar Açık</h2>
              <p className="text-gold-100">Canlı Veriler • Son Güncelleme: {lastUpdate.toLocaleTimeString('tr-TR')}</p>
            </div>
            <button 
              onClick={fetchPrices}
              className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Piyasa Özeti */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Piyasa Özeti</h2>
          <p className="text-gray-600 mb-6">Anlık altın ve döviz fiyatları</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {loading ? (
              // Loading skeleton
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-lg animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                </div>
              ))
            ) : goldPrices ? (
              <>
                <PriceCard 
                  title="Gram Altın"
                  price={goldPrices.gram?.alis || 0}
                  change={2.47}
                  icon="gold"
                />
                <PriceCard 
                  title="Çeyrek Altın"
                  price={goldPrices.ceyrek?.alis || 0}
                  change={2.17}
                  icon="gold"
                />
                <PriceCard 
                  title="USD/TRY"
                  price={34.25}
                  change={0.15}
                  icon="dollar"
                />
                <PriceCard 
                  title="EUR/TRY"
                  price={37.82}
                  change={-0.23}
                  icon="euro"
                />
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* Canlı Fiyatlar */}
      <section id="canli-fiyatlar" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <LivePrices prices={goldPrices} loading={loading} />
      </section>

      {/* Grafik */}
      <section id="grafik" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <PriceChart />
      </section>

      {/* Hesaplama */}
      <section id="hesapla" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <GoldCalculator currentPrice={goldPrices?.gram?.alis || 0} />
      </section>

      {/* Haberler */}
      <section id="haberler" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <NewsSection />
      </section>

      {/* Fiyat Alarmı */}
      <section id="alarm" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <PriceAlarm />
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <span className="text-gold-400">₺</span>
                <span>AltınBilgi</span>
              </h3>
              <p className="text-gray-400">
                Türkiye'nin en güncel altın fiyatları ve döviz kurları platformu.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hızlı Erişim</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#canli-fiyatlar" className="hover:text-gold-400">Canlı Fiyatlar</a></li>
                <li><a href="#grafik" className="hover:text-gold-400">Grafikler</a></li>
                <li><a href="#hesapla" className="hover:text-gold-400">Hesaplama</a></li>
                <li><a href="/gram-altin" className="hover:text-gold-400">Gram Altın</a></li>
                <li><a href="/ceyrek-altin" className="hover:text-gold-400">Çeyrek Altın</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Yasal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/kullanim-kosullari" className="hover:text-gold-400">Kullanım Koşulları</a></li>
                <li><a href="/gizlilik-politikasi" className="hover:text-gold-400">Gizlilik Politikası</a></li>
                <li><a href="/kvkk" className="hover:text-gold-400">KVKK</a></li>
                <li><a href="/sss" className="hover:text-gold-400">S.S.S</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">İletişim</h4>
              <p className="text-gray-400">info@altinbilgi.com</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p className="mb-2">
              <strong>Yasal Uyarı:</strong> Bu sitede yayınlanan veriler yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi niteliği taşımaz.
            </p>
            <p>© 2026 AltınBilgi - Tüm hakları saklıdır</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
