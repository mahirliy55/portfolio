# 🚀 Vercel Deploy Rehberi

Bu portfolio sitesini Vercel'e deploy etmek için adım adım rehber.

## 📋 Ön Gereksinimler

- GitHub hesabı
- Vercel hesabı (ücretsiz)
- Proje GitHub'a push edilmiş olmalı

## 🔧 Deploy Adımları

### 1. GitHub'a Push

```bash
# Tüm değişiklikleri commit edin
git add .
git commit -m "Portfolio ready for deployment"

# GitHub'a push edin
git push origin main
```

### 2. Vercel'e Deploy

#### A) Otomatik Deploy (Önerilen)

1. **Vercel'e Giriş Yapın**: [vercel.com](https://vercel.com) adresine gidin
2. **Import Project**: "Add New" → "Project" seçin
3. **GitHub Repository Seçin**: Portfolio reponuzu seçin
4. **Framework Detection**: Next.js otomatik algılanacak
5. **Deploy**: "Deploy" butonuna tıklayın

Vercel otomatik olarak:
- ✅ Next.js 16'yı algılar
- ✅ Build komutlarını çalıştırır
- ✅ Production URL'i oluşturur
- ✅ Her push'ta otomatik deploy yapar

#### B) CLI ile Deploy

```bash
# Vercel CLI'yi kurun (global)
npm i -g vercel

# Portfolio klasöründe
cd /Users/mahirliy/Desktop/portfolio

# Deploy edin
vercel

# Production deploy
vercel --prod
```

## ⚙️ Vercel Ayarları

### Build & Development Settings

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

### Environment Variables

Eğer environment variable'larınız varsa:

1. Vercel Dashboard → Project Settings → Environment Variables
2. `.env.example` dosyasındaki değişkenleri ekleyin

## 🎨 Özelleştirilmiş Domain

1. Vercel Dashboard → Project → Settings → Domains
2. Custom domain ekleyin
3. DNS ayarlarını güncelleyin

## 🔄 Otomatik Deployments

Her `git push` işleminde:
- ✅ **main branch**: Production'a deploy
- ✅ **diğer branchler**: Preview URL oluşturur

## 📊 Performance

Vercel otomatik olarak optimize eder:
- ✅ CDN
- ✅ Image optimization
- ✅ Automatic caching
- ✅ Edge functions

## 🐛 Troubleshooting

### Build Hatası

```bash
# Local'de build test edin
npm run build

# Hata varsa düzeltin ve tekrar push edin
```

### Node Version

Vercel otomatik olarak Node.js 20+ kullanır (Next.js 16 için gerekli).

## 📝 Deploy Checklist

- [ ] Tüm görseller `public/` klasöründe
- [ ] Environment variables ayarlandı
- [ ] Build local'de başarılı
- [ ] GitHub'a push edildi
- [ ] Vercel'e import edildi
- [ ] Custom domain ayarlandı (opsiyonel)

## 🎉 Deploy Başarılı!

Deploy edildikten sonra:
- Production URL: `https://your-portfolio.vercel.app`
- Her commit otomatik deploy edilir
- Analytics otomatik aktif

## 🔗 Faydalı Linkler

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

**Önemli Notlar:**
- İlk deploy 2-3 dakika sürebilir
- Sonraki deploylar daha hızlı (30-60 saniye)
- Preview URL'ler her PR için otomatik oluşturulur

