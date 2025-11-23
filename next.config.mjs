/** @type {import('next').NextConfig} */
const nextConfig = {
  // Konfigurasi untuk mencegah masalah hidrasi
  reactStrictMode: true,
  
  // Konfigurasi gambar untuk external sources
  images: {
    unoptimized: true, // Karena menggunakan gambar lokal
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
