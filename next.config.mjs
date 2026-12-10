/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Routes from the previous version of the site, kept alive for old links.
    return [
      { source: "/experiencia", destination: "/proyectos", permanent: true },
      { source: "/certificaciones", destination: "/formacion", permanent: true },
    ];
  },
};

export default nextConfig;
