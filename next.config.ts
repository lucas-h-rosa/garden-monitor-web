import type { NextConfig } from 'next';

// Configuração padrão do Next.js - build otimizado para deploy na Vercel.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Plantas de exemplo já gravadas no banco ainda apontam para os .png antigos,
  // trocados por ilustrações .svg; o redirecionamento evita migrar os dados.
  async redirects() {
    return ['lettuce', 'tomato', 'dashboard-header'].map((name) => ({
      source: `/images/${name}.png`,
      destination: `/images/${name}.svg`,
      permanent: true,
    }));
  },
};

export default nextConfig;
