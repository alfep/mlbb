# 🚀 Panduan Deployment - MLBB Draft Assistant

## 📋 Pre-Deployment Checklist

Sebelum deploy, pastikan:

- [x] Semua masalah hidrasi sudah diperbaiki
- [x] Aplikasi berjalan normal di development mode
- [x] Build production berhasil tanpa error
- [x] Semua test scenario sudah dijalankan
- [x] Dependencies sudah up-to-date
- [x] Environment variables sudah dikonfigurasi (jika ada)

---

## 🏗️ Build Production

### 1. Test Build Lokal
```bash
# Build aplikasi
npm run build

# Test production build
npm start
```

### 2. Periksa Output Build
```bash
# Setelah build, periksa folder .next
# Pastikan tidak ada error atau warning
```

### 3. Verifikasi Fungsionalitas
- [ ] Homepage load dengan benar
- [ ] Draft page berfungsi normal
- [ ] About page accessible
- [ ] Semua gambar muncul
- [ ] Navigation bekerja
- [ ] Tidak ada error di console

---

## 🌐 Platform Deployment

### Option 1: Vercel (Recommended untuk Next.js)

#### Setup Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Login ke Vercel
vercel login

# Deploy
vercel
```

#### Atau Deploy via Git
1. Push code ke GitHub
2. Import project di [vercel.com](https://vercel.com)
3. Connect repository
4. Deploy otomatis

#### Konfigurasi Vercel
File: `vercel.json` (opsional)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["sin1"]
}
```

---

### Option 2: Netlify

#### Deploy via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

#### Konfigurasi Netlify
File: `netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

### Option 3: AWS Amplify

#### Setup AWS Amplify
1. Install Amplify CLI
```bash
npm install -g @aws-amplify/cli
amplify configure
```

2. Initialize Amplify
```bash
amplify init
```

3. Deploy
```bash
amplify publish
```

---

### Option 4: Docker + VPS

#### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### Build & Run Docker
```bash
# Build image
docker build -t mlbb-draft-assistant .

# Run container
docker run -p 3000:3000 mlbb-draft-assistant
```

#### Docker Compose
File: `docker-compose.yml`
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

---

## 🔧 Environment Variables

Jika aplikasi menggunakan environment variables:

### Development (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Production
Set di platform deployment:
- Vercel: Project Settings > Environment Variables
- Netlify: Site Settings > Build & Deploy > Environment
- AWS: Amplify Console > Environment Variables

---

## 🎯 Optimasi Production

### 1. Optimasi Gambar
```javascript
// next.config.mjs
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
};
```

### 2. Compression
```bash
npm install compression
```

### 3. Caching Headers
```javascript
// next.config.mjs
const nextConfig = {
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

---

## 📊 Monitoring & Analytics

### 1. Vercel Analytics
```bash
npm install @vercel/analytics
```

```jsx
// app/layout.jsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 2. Google Analytics
```jsx
// app/layout.jsx
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
      </body>
    </html>
  );
}
```

---

## 🔒 Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] No sensitive data in client-side code
- [ ] API routes protected (jika ada)
- [ ] CORS configured properly
- [ ] Rate limiting implemented (jika perlu)

### Security Headers
```javascript
// next.config.mjs
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      }
    ];
  }
};
```

---

## 🧪 Post-Deployment Testing

### 1. Functional Testing
- [ ] Homepage loads
- [ ] All pages accessible
- [ ] Navigation works
- [ ] Forms submit correctly
- [ ] Images load properly

### 2. Performance Testing
```bash
# Lighthouse audit
npm install -g lighthouse

lighthouse https://your-domain.com --view
```

Target scores:
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

### 3. Cross-Browser Testing
Test di:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers

### 4. Mobile Testing
- [ ] iOS Safari
- [ ] Android Chrome
- [ ] Responsive design
- [ ] Touch interactions

---

## 🔄 CI/CD Setup

### GitHub Actions
File: `.github/workflows/deploy.yml`
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 📈 Performance Optimization

### 1. Code Splitting
Next.js sudah otomatis melakukan code splitting.

### 2. Dynamic Imports
```jsx
import dynamic from 'next/dynamic';

const DynamicComponent = dynamic(() => import('@/components/Heavy'), {
  loading: () => <p>Loading...</p>,
  ssr: false
});
```

### 3. Image Optimization
Sudah menggunakan `next/image` ✅

### 4. Font Optimization
```jsx
// app/layout.jsx
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

---

## 🐛 Troubleshooting Deployment

### Issue: Build Failed
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Issue: Images Not Loading
- Periksa path gambar
- Pastikan gambar ada di folder `/public`
- Periksa konfigurasi `next.config.mjs`

### Issue: 404 on Refresh
- Pastikan platform mendukung SPA routing
- Configure rewrites di platform

### Issue: Slow Performance
- Enable compression
- Optimize images
- Use CDN
- Enable caching

---

## 📞 Support & Maintenance

### Regular Maintenance
- [ ] Update dependencies monthly
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Backup data regularly
- [ ] Review security updates

### Monitoring Tools
- Vercel Analytics
- Google Analytics
- Sentry (error tracking)
- LogRocket (session replay)

---

## ✅ Deployment Success Criteria

Deployment dianggap berhasil jika:
- ✅ Aplikasi accessible via URL
- ✅ Semua pages load dengan benar
- ✅ Tidak ada error di console
- ✅ Performance metrics memenuhi target
- ✅ Mobile responsive
- ✅ HTTPS enabled
- ✅ Analytics tracking

---

## 🎉 Selamat!

Aplikasi MLBB Draft Assistant Anda sekarang sudah live! 🚀

**Next Steps:**
1. Share URL dengan users
2. Monitor performance
3. Collect feedback
4. Plan future updates

**Useful Links:**
- Production URL: [your-domain.com]
- Analytics Dashboard: [analytics-url]
- Error Tracking: [sentry-url]
- Documentation: [docs-url]
