# ✅ Checklist Testing Setelah Perbaikan Hidrasi

## 🔍 Pre-Testing Checklist

- [x] Semua typo `"use state"` sudah diperbaiki menjadi `"use client"`
- [x] Semua `<img>` tag sudah diganti dengan `<Image>` dari next/image
- [x] Guard `isMounted` sudah ditambahkan di DraftPage
- [x] Konfigurasi Next.js sudah dioptimasi
- [x] Custom hooks sudah dibuat untuk mencegah masalah di masa depan

---

## 🧪 Testing Steps

### 1. Development Mode Testing

```bash
# Jalankan development server
npm run dev
```

**Yang harus diperiksa:**
- [ ] Tidak ada error hidrasi di console browser
- [ ] Tidak ada warning "Text content did not match"
- [ ] Tidak ada warning "Expected server HTML to contain"
- [ ] Semua gambar hero muncul dengan benar
- [ ] Modal search hero berfungsi normal
- [ ] State management berjalan lancar

### 2. Production Build Testing

```bash
# Build untuk production
npm run build

# Jalankan production server
npm start
```

**Yang harus diperiksa:**
- [ ] Build berhasil tanpa error
- [ ] Tidak ada warning saat build
- [ ] Aplikasi berjalan normal di production mode
- [ ] Performance tidak menurun

### 3. Browser Testing

**Test di berbagai browser:**
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (jika tersedia)

**Yang harus diperiksa di setiap browser:**
- [ ] Tidak ada error di console
- [ ] Rendering konsisten
- [ ] Interaksi berjalan normal

### 4. Network Testing

**Simulasi kondisi jaringan:**
- [ ] Fast 3G
- [ ] Slow 3G
- [ ] Offline (untuk testing error handling)

**Yang harus diperiksa:**
- [ ] Loading state muncul dengan benar
- [ ] Data fetching berjalan normal
- [ ] Error handling bekerja

---

## 🐛 Common Issues & Solutions

### Issue 1: Gambar tidak muncul
**Solusi:**
- Periksa path gambar di `/public/data/heroes_draft_data.json`
- Pastikan `unoptimized={true}` ada di Image component
- Periksa console untuk error 404

### Issue 2: Modal tidak muncul
**Solusi:**
- Periksa state `isModalOpen`
- Periksa z-index di CSS
- Periksa event handler onClick

### Issue 3: Data tidak ter-load
**Solusi:**
- Periksa path `/data/heroes_draft_data.json`
- Periksa network tab untuk request
- Periksa console untuk error fetch

### Issue 4: Masih ada warning hidrasi
**Solusi:**
- Identifikasi komponen yang menyebabkan warning
- Tambahkan guard `isMounted` jika perlu
- Periksa apakah ada kode dinamis di JSX

---

## 📊 Performance Checklist

### Lighthouse Audit
```bash
# Jalankan Lighthouse audit
# Buka Chrome DevTools > Lighthouse > Generate report
```

**Target metrics:**
- [ ] Performance: > 80
- [ ] Accessibility: > 90
- [ ] Best Practices: > 90
- [ ] SEO: > 90

### Bundle Size Analysis
```bash
# Install analyzer
npm install --save-dev @next/bundle-analyzer

# Tambahkan ke next.config.mjs:
# const withBundleAnalyzer = require('@next/bundle-analyzer')({
#   enabled: process.env.ANALYZE === 'true',
# })

# Run analysis
ANALYZE=true npm run build
```

---

## 🔧 Debugging Tools

### 1. React DevTools
- Install: [React Developer Tools](https://react.dev/learn/react-developer-tools)
- Gunakan untuk inspect component tree
- Periksa props dan state

### 2. Next.js DevTools
- Sudah built-in di development mode
- Periksa routing dan data fetching

### 3. Console Logging
```jsx
// Tambahkan logging untuk debugging
useEffect(() => {
  console.log('Component mounted');
  console.log('Heroes data:', heroes);
}, [heroes]);
```

---

## 📝 Testing Scenarios

### Scenario 1: Draft Flow
1. [ ] Buka halaman `/draft`
2. [ ] Pilih lane dari dropdown
3. [ ] Klik slot untuk memilih hero
4. [ ] Search hero di modal
5. [ ] Pilih hero
6. [ ] Verifikasi hero muncul di slot
7. [ ] Periksa suggestion panel update
8. [ ] Klik reset draft
9. [ ] Verifikasi semua slot kosong

### Scenario 2: Navigation
1. [ ] Buka homepage
2. [ ] Klik "Draft Assistance"
3. [ ] Klik "About" di navbar
4. [ ] Klik "Home" di navbar
5. [ ] Verifikasi tidak ada error saat navigasi

### Scenario 3: Error Handling
1. [ ] Pilih hero yang sudah dipilih
2. [ ] Verifikasi error message muncul
3. [ ] Verifikasi error message hilang setelah 3 detik

### Scenario 4: Responsive Design
1. [ ] Buka di desktop (> 1024px)
2. [ ] Buka di tablet (768px - 1024px)
3. [ ] Buka di mobile (< 768px)
4. [ ] Verifikasi layout responsive
5. [ ] Verifikasi hamburger menu di mobile

---

## 🎯 Success Criteria

Aplikasi dianggap berhasil jika:
- ✅ Tidak ada error hidrasi di console
- ✅ Semua fitur berfungsi normal
- ✅ Performance metrics memenuhi target
- ✅ Responsive di semua device
- ✅ Build production berhasil tanpa warning

---

## 📞 Jika Masih Ada Masalah

1. **Periksa versi dependencies:**
   ```bash
   npm list next react react-dom
   ```

2. **Clear cache:**
   ```bash
   rm -rf .next
   npm run dev
   ```

3. **Reinstall dependencies:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Periksa log detail:**
   ```bash
   # Development dengan verbose logging
   NODE_OPTIONS='--inspect' npm run dev
   ```

---

## 📚 Resources

- [Next.js Hydration Errors](https://nextjs.org/docs/messages/react-hydration-error)
- [React Hydration](https://react.dev/reference/react-dom/client/hydrateRoot)
- [Next.js Debugging](https://nextjs.org/docs/app/building-your-application/configuring/debugging)
