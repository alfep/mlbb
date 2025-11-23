# 🔧 Panduan Perbaikan Masalah Hidrasi React

## 📋 Ringkasan Masalah yang Ditemukan

### 1. ❌ Typo Fatal: `"use state"` → `"use client"`
**Lokasi:**
- `app/page.jsx`
- `components/Hero.jsx`

**Masalah:**
Typo ini menyebabkan Next.js tidak mengenali directive dan merender komponen sebagai Server Component, padahal komponen menggunakan fitur client-side seperti hooks atau event handlers.

**Dampak:**
- Perbedaan render antara server dan client
- Error hidrasi React
- Komponen tidak berfungsi dengan benar

**Solusi:**
```jsx
// ❌ SALAH
"use state"

// ✅ BENAR
"use client"
```

---

### 2. ⚠️ Penggunaan `<img>` Tag di Client Components
**Lokasi:**
- `components/DraftPanel.jsx`
- `components/SuggestionPanel.jsx`
- `components/HeroSearchModal.jsx`

**Masalah:**
Menggunakan tag `<img>` HTML biasa dapat menyebabkan inkonsistensi render antara server dan client, terutama saat gambar dimuat secara dinamis.

**Solusi:**
Gunakan `next/image` untuk semua gambar:
```jsx
// ❌ SALAH
<img src={hero.icons.round} alt={hero.name} />

// ✅ BENAR
<Image 
  src={hero.icons.round} 
  alt={hero.name}
  width={60}
  height={60}
  unoptimized
/>
```

---

### 3. 🔄 Data Fetching yang Menyebabkan Hidrasi Mismatch
**Lokasi:**
- `app/draft/page.jsx`

**Masalah:**
Data di-fetch di `useEffect` setelah komponen mount, menyebabkan:
- Server render dengan data kosong
- Client render dengan data yang sudah di-fetch
- Perbedaan struktur DOM antara server dan client

**Solusi:**
Tambahkan guard `isMounted` untuk memastikan komponen hanya render setelah mounted di client:
```jsx
const [isMounted, setIsMounted] = useState(false);

useEffect(() => {
  setIsMounted(true);
  // fetch data...
}, []);

if (!isMounted) {
  return null; // atau loading state
}
```

---

## 🎯 Best Practices untuk Menghindari Masalah Hidrasi

### 1. Hindari Kode Dinamis di JSX yang Berbeda antara Server dan Client
```jsx
// ❌ HINDARI
<div>{Math.random()}</div>
<div>{Date.now()}</div>
<div>{new Date().toLocaleString()}</div>

// ✅ GUNAKAN useEffect
const [randomValue, setRandomValue] = useState(null);

useEffect(() => {
  setRandomValue(Math.random());
}, []);

return <div>{randomValue}</div>;
```

### 2. Hindari API Browser Langsung di JSX
```jsx
// ❌ HINDARI
<div>{window.innerWidth}</div>
<div className={document.body.classList.contains('dark') ? 'dark' : 'light'}>

// ✅ GUNAKAN useEffect
const [width, setWidth] = useState(0);

useEffect(() => {
  setWidth(window.innerWidth);
}, []);
```

### 3. Konsisten dengan Format Tanggal
```jsx
// ❌ HINDARI (timezone bisa berbeda)
<div>{new Date().toLocaleString()}</div>

// ✅ GUNAKAN format konsisten
import { format } from 'date-fns';

const [formattedDate, setFormattedDate] = useState('');

useEffect(() => {
  setFormattedDate(format(new Date(), 'yyyy-MM-dd HH:mm:ss'));
}, []);
```

### 4. Gunakan Conditional Rendering dengan Hati-hati
```jsx
// ❌ HINDARI
{typeof window !== 'undefined' && <ClientOnlyComponent />}

// ✅ GUNAKAN isMounted pattern
const [isMounted, setIsMounted] = useState(false);

useEffect(() => {
  setIsMounted(true);
}, []);

if (!isMounted) return null;

return <ClientOnlyComponent />;
```

---

## 🔍 Cara Debugging Masalah Hidrasi

### 1. Periksa Console Browser
Cari pesan error seperti:
```
Warning: Text content did not match. Server: "..." Client: "..."
Warning: Expected server HTML to contain a matching <div> in <div>
```

### 2. Gunakan React DevTools
- Aktifkan "Highlight updates when components render"
- Perhatikan komponen yang re-render setelah hidrasi

### 3. Periksa Network Tab
- Pastikan data yang di-fetch konsisten
- Periksa timing request API

### 4. Gunakan Strict Mode
Next.js sudah mengaktifkan Strict Mode secara default, yang membantu mendeteksi masalah hidrasi.

---

## ✅ Checklist Verifikasi

- [x] Semua directive `"use client"` ditulis dengan benar
- [x] Tidak ada penggunaan `Math.random()`, `Date.now()` langsung di JSX
- [x] Tidak ada akses `window`, `document` langsung di JSX
- [x] Semua gambar menggunakan `next/image`
- [x] Data fetching menggunakan pattern `isMounted`
- [x] Format tanggal konsisten antara server dan client
- [x] Tidak ada atribut dinamis yang berbeda antara server dan client

---

## 🚀 Langkah Selanjutnya

1. **Test aplikasi:**
   ```bash
   npm run dev
   ```

2. **Build untuk production:**
   ```bash
   npm run build
   npm start
   ```

3. **Periksa console untuk error hidrasi**

4. **Jika masih ada masalah:**
   - Periksa komponen yang belum dianalisis
   - Gunakan React DevTools untuk debugging
   - Tambahkan logging di `useEffect` untuk tracking

---

## 📚 Referensi

- [Next.js Hydration Errors](https://nextjs.org/docs/messages/react-hydration-error)
- [React Hydration](https://react.dev/reference/react-dom/client/hydrateRoot)
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)
