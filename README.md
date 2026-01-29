# 🪙 AltınBilgi - Canlı Altın Fiyatları Platformu

Modern, hızlı ve kullanıcı dostu altın fiyatları takip platformu.

## ✨ Özellikler

- ✅ **Canlı Fiyatlar**: 15 saniyede bir otomatik güncelleme
- ✅ **Altın Hesaplayıcı**: Farklı ayar seçenekleriyle hesaplama
- ✅ **Fiyat Grafikleri**: Günlük, haftalık, aylık, yıllık grafikler
- ✅ **Email Alarmları**: Hedef fiyata ulaşınca bildirim
- ✅ **Responsive Tasarım**: Mobil, tablet, desktop uyumlu
- ✅ **SEO Optimized**: Google'da üst sıralarda görünme
- ✅ **Hızlı ve Güvenli**: Next.js 14 + Vercel hosting

## 🚀 Kurulum

### Gereksinimler

- Node.js 18+ 
- npm veya yarn

### Adım 1: Projeyi İndir

```bash
git clone https://github.com/kullanici-adin/altin-site.git
cd altin-site
```

### Adım 2: Bağımlılıkları Yükle

```bash
npm install
# veya
yarn install
```

### Adım 3: Geliştirme Sunucusunu Başlat

```bash
npm run dev
# veya
yarn dev
```

Tarayıcıda açın: [http://localhost:3000](http://localhost:3000)

## 📦 Vercel'e Deploy

### Yöntem 1: GitHub ile (Önerilen)

1. GitHub'da yeni repo oluştur
2. Kodu push et:

```bash
git remote add origin https://github.com/kullanici-adin/altin-site.git
git add .
git commit -m "Initial commit"
git push -u origin main
```

3. [vercel.com](https://vercel.com) → "Import Project"
4. GitHub repo seç
5. Deploy! 🎉

### Yöntem 2: Vercel CLI ile

```bash
npm i -g vercel
vercel
```

## 🔧 Yapılandırma

### Environment Variables

`.env.local` dosyası oluştur:

```env
# Email servisi (opsiyonel - alarm için)
RESEND_API_KEY=your_resend_api_key

# Analytics (opsiyonel)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### API Endpoints

- `GET /api/prices` - Canlı altın fiyatları
- `POST /api/alarm` - Fiyat alarmı oluştur
- `GET /api/alarm` - Kullanıcı alarmlarını listele

## 📁 Proje Yapısı

```
altin-site/
├── app/
│   ├── api/
│   │   ├── prices/route.ts      # Fiyat API'si
│   │   └── alarm/route.ts       # Alarm API'si
│   ├── components/
│   │   ├── PriceCard.tsx        # Fiyat kartı
│   │   ├── LivePrices.tsx       # Canlı fiyat tablosu
│   │   ├── GoldCalculator.tsx   # Hesaplayıcı
│   │   ├── PriceChart.tsx       # Grafikler
│   │   ├── PriceAlarm.tsx       # Alarm formu
│   │   └── NewsSection.tsx      # Haberler
│   ├── globals.css              # Global stiller
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Ana sayfa
├── public/                      # Statik dosyalar
├── tailwind.config.js           # Tailwind CSS
├── next.config.js               # Next.js config
└── package.json                 # Dependencies
```

## 🎨 Özelleştirme

### Renk Teması Değiştir

`tailwind.config.js` içinde:

```js
colors: {
  gold: {
    500: '#eab308', // Ana altın rengi
    600: '#ca8a04', // Koyu ton
  },
}
```

### Fiyat Güncelleme Sıklığı

`app/page.tsx` içinde:

```js
const interval = setInterval(fetchPrices, 15000); // 15 saniye
```

### Logo Değiştir

`app/page.tsx` header bölümünde:

```jsx
<div className="w-10 h-10">
  <img src="/logo.png" alt="Logo" />
</div>
```

## 🔌 API Kaynakları

Proje şu API'leri kullanıyor:

- **Kapalıçarşı API**: https://kapali-carsi-altin-api.vercel.app
- **TCMB EVDS** (opsiyonel): https://evds2.tcmb.gov.tr

## 📊 Performans

- **Lighthouse Score**: 95+
- **First Contentful Paint**: <1.5s
- **Time to Interactive**: <2.5s
- **Core Web Vitals**: ✅ Tüm metrikler yeşil

## 🛡️ Güvenlik

- HTTPS zorunlu
- CORS yapılandırması
- Rate limiting (API)
- Input validation
- XSS koruması

## 🐛 Sorun Giderme

### Fiyatlar yüklenmiyor

1. API'nin çalıştığını kontrol et: https://kapali-carsi-altin-api.vercel.app/api/altin
2. Network sekmesini kontrol et
3. Console'da hata var mı bak

### Build hatası alıyorum

```bash
# Cache'i temizle
rm -rf .next
npm install
npm run build
```

### Vercel deploy hatası

1. Node.js versiyonunu kontrol et (18+)
2. Build logs'u oku
3. Environment variables ayarlı mı?

## 📝 Lisans

MIT License - İstediğiniz gibi kullanabilirsiniz!

## 🤝 Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır!

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing`)
5. Pull Request açın

## 📧 İletişim

Sorularınız için: info@altinbilgi.com

## 🙏 Teşekkürler

- Next.js ekibine
- Tailwind CSS ekibine
- Chart.js ekibine
- Kapalıçarşı API geliştiricisine

---

⭐ **Beğendiyseniz yıldız atmayı unutmayın!**

Yapımcı: [Kripto Hayat](https://kriptohayat.com)
