/**
 * Custom hook untuk memastikan kode hanya dijalankan di client-side
 * Mencegah masalah hidrasi React
 */

import { useState, useEffect } from 'react';

/**
 * Hook untuk mendeteksi apakah komponen sudah mounted di client
 * @returns {boolean} true jika sudah mounted di client, false jika masih di server
 */
export function useClientOnly() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return isMounted;
}

/**
 * Hook untuk mendapatkan nilai yang hanya tersedia di client
 * @param {Function} getValue - Fungsi yang mengembalikan nilai client-side
 * @param {*} defaultValue - Nilai default saat di server
 * @returns {*} Nilai dari getValue() atau defaultValue
 */
export function useClientValue(getValue, defaultValue = null) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(getValue());
  }, [getValue]);

  return value;
}

/**
 * Hook untuk mendapatkan window dimensions dengan aman
 * @returns {{ width: number, height: number }}
 */
export function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

/**
 * Hook untuk mendapatkan timestamp yang konsisten
 * @returns {number} Timestamp saat komponen mounted
 */
export function useClientTimestamp() {
  const [timestamp, setTimestamp] = useState(null);

  useEffect(() => {
    setTimestamp(Date.now());
  }, []);

  return timestamp;
}
