/** @type {import('next').NextConfig} */
const nextConfig = {
  // La antigua sección /education ahora vive dentro de /logbook
  async redirects() {
    return [
      { source: "/education", destination: "/logbook", permanent: true },
      { source: "/education/:id", destination: "/logbook/education/:id", permanent: true },
    ];
  },
};

export default nextConfig;
