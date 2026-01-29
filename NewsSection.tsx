'use client';

import { Newspaper, Clock, ArrowRight } from 'lucide-react';

export default function NewsSection() {
  const news = [
    {
      category: 'Rehber',
      title: 'Çeyrek Altın mı Gram Altın mı? 2026 Yatırım Karşılaştırması',
      excerpt: 'Hangisi daha karlı? Çeyrek altın ve gram altın arasındaki farklar, avantajlar, dezavantajlar ve 2026 için en doğru yatırım stratejisi.',
      date: '21 Ocak 2026',
      readTime: '12 dk',
      image: '🪙',
      color: 'from-blue-500 to-blue-600'
    },
    {
      category: 'Strateji',
      title: 'Altın Ne Zaman Alınır? En Uygun Alım Zamanı ve Stratejileri',
      excerpt: 'Altın almak için en uygun zaman ne zaman? Mevsimsel trendler, ekonomik göstergeler ve uzman önerileriyle altın alım rehberi.',
      date: '20 Ocak 2026',
      readTime: '10 dk',
      image: '📈',
      color: 'from-green-500 to-green-600'
    },
    {
      category: 'Analiz',
      title: 'Altın Fiyatları Neden Yükseliyor? 2026 Piyasa Analizi',
      excerpt: 'Altın fiyatlarındaki yükselişin arkasındaki 7 temel faktör. Küresel ekonomi, enflasyon, merkez bankaları ve jeopolitik risklerin etkisi.',
      date: '19 Ocak 2026',
      readTime: '8 dk',
      image: '💹',
      color: 'from-purple-500 to-purple-600'
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Newspaper className="w-6 h-6 text-gold-600" />
          <h2 className="text-2xl font-bold text-gray-900">Haberler & Analizler</h2>
        </div>
        <a href="/blog" className="text-gold-600 hover:text-gold-700 font-semibold flex items-center space-x-1">
          <span>Tümünü Gör</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {news.map((item, index) => (
          <article key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition group cursor-pointer">
            <div className={`h-32 bg-gradient-to-br ${item.color} flex items-center justify-center text-6xl`}>
              {item.image}
            </div>
            
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <span className="px-3 py-1 bg-gold-100 text-gold-700 text-xs font-semibold rounded-full">
                  {item.category}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{item.readTime}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-gold-600 transition line-clamp-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {item.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{item.date}</span>
                <span className="text-gold-600 font-semibold text-sm group-hover:translate-x-1 transition">
                  Oku →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
