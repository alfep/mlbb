# 📖 Contoh Penggunaan Custom Hooks untuk Mencegah Hidrasi Error

## 🎯 useClientOnly Hook

### Contoh 1: Conditional Rendering
```jsx
"use client"
import { useClientOnly } from '@/lib/useClientOnly';

export default function MyComponent() {
  const isMounted = useClientOnly();

  if (!isMounted) {
    return <div>Loading...</div>; // atau null
  }

  return (
    <div>
      {/* Konten yang aman untuk di-render di client */}
      <p>Window width: {window.innerWidth}</p>
    </div>
  );
}
```

### Contoh 2: Dengan Data Fetching
```jsx
"use client"
import { useState, useEffect } from 'react';
import { useClientOnly } from '@/lib/useClientOnly';

export default function DataComponent() {
  const isMounted = useClientOnly();
  const [data, setData] = useState([]);

  useEffect(() => {
    if (isMounted) {
      fetch('/api/data')
        .then(res => res.json())
        .then(setData);
    }
  }, [isMounted]);

  if (!isMounted) {
    return null;
  }

  return (
    <div>
      {data.map(item => <div key={item.id}>{item.name}</div>)}
    </div>
  );
}
```

---

## 🎯 useClientValue Hook

### Contoh 1: Random Value
```jsx
"use client"
import { useClientValue } from '@/lib/useClientOnly';

export default function RandomComponent() {
  const randomValue = useClientValue(() => Math.random(), 0);

  return (
    <div>
      Random: {randomValue}
    </div>
  );
}
```

### Contoh 2: LocalStorage
```jsx
"use client"
import { useClientValue } from '@/lib/useClientOnly';

export default function ThemeComponent() {
  const theme = useClientValue(
    () => localStorage.getItem('theme'),
    'light' // default value
  );

  return (
    <div className={theme}>
      Current theme: {theme}
    </div>
  );
}
```

---

## 🎯 useWindowSize Hook

### Contoh: Responsive Component
```jsx
"use client"
import { useWindowSize } from '@/lib/useClientOnly';

export default function ResponsiveComponent() {
  const { width, height } = useWindowSize();

  return (
    <div>
      <p>Window size: {width} x {height}</p>
      {width < 768 ? (
        <MobileView />
      ) : (
        <DesktopView />
      )}
    </div>
  );
}
```

---

## 🎯 useClientTimestamp Hook

### Contoh: Timestamp Konsisten
```jsx
"use client"
import { useClientTimestamp } from '@/lib/useClientOnly';

export default function TimestampComponent() {
  const timestamp = useClientTimestamp();

  if (!timestamp) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      Component mounted at: {new Date(timestamp).toLocaleString()}
    </div>
  );
}
```

---

## 🔧 Refactoring DraftPage dengan useClientOnly

### Before (Masalah Hidrasi):
```jsx
"use client"
import { useState, useEffect } from "react";

export default function DraftPage() {
  const [heroes, setHeroes] = useState([]);

  useEffect(() => {
    fetch("/data/heroes_draft_data.json")
      .then(res => res.json())
      .then(data => setHeroes(data));
  }, []);

  // Render langsung tanpa guard
  return <div>{/* ... */}</div>;
}
```

### After (Aman dari Hidrasi):
```jsx
"use client"
import { useState, useEffect } from "react";
import { useClientOnly } from "@/lib/useClientOnly";

export default function DraftPage() {
  const isMounted = useClientOnly();
  const [heroes, setHeroes] = useState([]);

  useEffect(() => {
    if (isMounted) {
      fetch("/data/heroes_draft_data.json")
        .then(res => res.json())
        .then(data => setHeroes(data));
    }
  }, [isMounted]);

  if (!isMounted) {
    return null; // atau loading state
  }

  return <div>{/* ... */}</div>;
}
```

---

## 💡 Tips Tambahan

### 1. Kombinasi dengan Suspense (Next.js 14+)
```jsx
import { Suspense } from 'react';

export default function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <ClientComponent />
    </Suspense>
  );
}
```

### 2. Error Boundary untuk Handling Error
```jsx
"use client"
import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

### 3. Loading State yang Baik
```jsx
"use client"
import { useClientOnly } from '@/lib/useClientOnly';

export default function Component() {
  const isMounted = useClientOnly();

  if (!isMounted) {
    return (
      <div className="skeleton">
        {/* Skeleton loader yang mirip dengan konten asli */}
        <div className="skeleton-item" />
        <div className="skeleton-item" />
      </div>
    );
  }

  return <ActualContent />;
}
```
