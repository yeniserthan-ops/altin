import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Kapalıçarşı API'den veri çek
    const response = await fetch('https://kapali-carsi-altin-api.vercel.app/api/altin');
    const data = await response.json();

    // Veriyi işle ve formatla
    const processedData = {
      gram: {
        alis: parseFloat(data.find((item: any) => item.code === 'ALTIN')?.alis || 0),
        satis: parseFloat(data.find((item: any) => item.code === 'ALTIN')?.satis || 0),
      },
      ceyrek: {
        alis: parseFloat(data.find((item: any) => item.code === 'CEYREK_YENI')?.alis || 0),
        satis: parseFloat(data.find((item: any) => item.code === 'CEYREK_YENI')?.satis || 0),
      },
      yarim: {
        alis: parseFloat(data.find((item: any) => item.code === 'YARIM')?.alis || 0),
        satis: parseFloat(data.find((item: any) => item.code === 'YARIM')?.satis || 0),
      },
      tam: {
        alis: parseFloat(data.find((item: any) => item.code === 'TEK')?.alis || 0),
        satis: parseFloat(data.find((item: any) => item.code === 'TEK')?.satis || 0),
      },
      cumhuriyet: {
        alis: parseFloat(data.find((item: any) => item.code === 'ATA')?.alis || 0),
        satis: parseFloat(data.find((item: any) => item.code === 'ATA')?.satis || 0),
      },
      bilezik: {
        alis: parseFloat(data.find((item: any) => item.code === '22AYAR')?.alis || 0),
        satis: parseFloat(data.find((item: any) => item.code === '22AYAR')?.satis || 0),
      },
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(processedData);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Fiyatlar alınamadı' },
      { status: 500 }
    );
  }
}
