# ⚡ Quick Reference - Mencegah Masalah Hidrasi React

## 🚫 JANGAN LAKUKAN INI

### ❌ Kode Dinamis Langsung di JSX
```jsx
// SALAH
<div>{Math.random()}</div>
<div>{Date.now()}</div>
<div>{new Date().toLocaleString()}</div>
```

### ❌ API Browser Langsung di JSX
```jsx
// SALAH
<div>{window.innerWidth}</div>
<div>{localStorage.getItem('theme')}</div>
<div>{document.cookie}</div>
```

### ❌ Conditional Rendering dengan typeof
```jsx
// SALAH
{typeof window !== 'undefined' && <Component />}
```

### ❌ Typo di Directive
```jsx
// SALAH
"use state"
"use clint"
```

### ❌ Menggunakan <img> di Client Component
```jsx
// SALAH
<img src="/path/to/image.png" alt="..." />
```

---

## ✅ LAKUKAN INI

### ✅ Gunakan useEffect untuk Kode Dinamis
```jsx
// BENAR
const [randomValue, setRandomValue] = useState(null);

useEffect(() => {
  setRandomValue(Math.random());
}, []);

return <div>{randomValue}</div>;
```

### ✅ Gunakan Custom Hook useClientOnly
```jsx
// BENAR
import { useClientOnly } from '@/lib/useClientOnly';

const isMounted = useClientOnly();

if (!isMounted) return null;

return <div>{window.innerWidth}</div>;
```

### ✅ Gunakan isMounted Pattern
```jsx
// BENAR
const [isMounted, setIsMounted] = useState(false);

useEffect(() => {
  setIsMounted(true);
}, []);

if (!isMounted) return null;
```

### ✅ Directive yang Benar
```jsx
// BENAR
"use client"
"use server"
```

### ✅ Gunakan Next.js Image
```jsx
// BENAR
import Image from 'next/image';

<Image 
  src="/path/to/image.png" 
  alt="..."
  width={100}
  height={100}
/>
```

---

## 🎯 Pattern yang Sering Digunakan

### Pattern 1: Data Fetching
```jsx
"use client"
import { useState, useEffect } from 'react';

export default function Component() {
  const [data, setData] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!isMounted) return null;

  return <div>{/* render data */}</div>;
}
```

### Pattern 2: Window API
```jsx
"use client"
import { useWindowSize } from '@/lib/useClientOnly';

export default function Component() {
  const { width, height } = useWindowSize();

  return <div>{width} x {height}</div>;
}
```

### Pattern 3: LocalStorage
```jsx
"use client"
import { useClientValue } from '@/lib/useClientOnly';

export default function Component() {
  const theme = useClientValue(
    () => localStorage.getItem('theme'),
    'light'
  );

  return <div className={theme}>Content</div>;
}
```

### Pattern 4: Conditional Client-Only Component
```jsx
"use client"
import { useClientOnly } from '@/lib/useClientOnly';

export default function Component() {
  const isMounted = useClientOnly();

  return (
    <div>
      <ServerContent />
      {isMounted && <ClientOnlyContent />}
    </div>
  );
}
```

---

## 🔍 Debugging Checklist

Jika ada error hidrasi, periksa:

- [ ] Apakah ada typo di `"use client"`?
- [ ] Apakah ada `Math.random()` atau `Date.now()` di JSX?
- [ ] Apakah ada akses `window` atau `document` di JSX?
- [ ] Apakah menggunakan `<img>` bukan `<Image>`?
- [ ] Apakah data fetching tanpa guard `isMounted`?
- [ ] Apakah ada format tanggal yang berbeda server/client?
- [ ] Apakah ada conditional rendering yang berbeda?

---

## 📦 Custom Hooks yang Tersedia

```jsx
import { 
  useClientOnly,      // Deteksi mounted state
  useClientValue,     // Nilai client-side aman
  useWindowSize,      // Window dimensions
  useClientTimestamp  // Timestamp konsisten
} from '@/lib/useClientOnly';
```

---

## 🚀 Quick Commands

```bash
# Development
npm run dev

# Build & Test Production
npm run build
npm start

# Clear Cache
rm -rf .next

# Reinstall Dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Dokumentasi Lengkap

- `HYDRATION_FIX_GUIDE.md` - Panduan lengkap masalah hidrasi
- `USAGE_EXAMPLES.md` - Contoh penggunaan hooks
- `TESTING_CHECKLIST.md` - Checklist testing
- `PERBAIKAN_SUMMARY.md` - Ringkasan perbaikan

---

## 💡 Tips Cepat

1. **Selalu gunakan `"use client"` untuk komponen interaktif**
2. **Hindari kode dinamis langsung di JSX**
3. **Gunakan `useEffect` untuk side effects**
4. **Gunakan `<Image>` bukan `<img>`**
5. **Tambahkan guard `isMounted` untuk data fetching**
6. **Test di development DAN production**
7. **Periksa console browser untuk warning**

---

## ⚠️ Red Flags

Waspadai kode seperti ini:
- `Math.random()` di JSX
- `Date.now()` di JSX
- `window.*` di JSX
- `document.*` di JSX
- `localStorage.*` di JSX
- `<img>` di Client Component
- Data fetching tanpa guard
- Typo di directive

---

## ✨ Best Practices

1. ✅ Gunakan TypeScript untuk type safety
2. ✅ Tambahkan Error Boundary
3. ✅ Implementasi loading states
4. ✅ Gunakan Suspense untuk data fetching
5. ✅ Test di berbagai browser
6. ✅ Monitor performance dengan Lighthouse
7. ✅ Dokumentasikan kode Anda

---

**Simpan file ini sebagai referensi cepat! 📌**
