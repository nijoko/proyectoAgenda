/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://server:4000/api/:path*', // Cambia el puerto si es necesario
      },
    ];
  },
};

export default nextConfig;