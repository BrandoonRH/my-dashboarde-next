/**
 * 🧭 NEXT.CONFIG.JS
 * --------------------------------------------------
 * En Next.js, cuando utilizamos el componente <Image />
 * solo podemos cargar imágenes desde ciertos dominios
 * aprobados por seguridad y optimización.
 *
 * ❌ Si intentas usar imágenes de dominios externos
 * sin configurarlos aquí, Next te marcará error.
 *
 * ✅ Con esta configuración indicamos explícitamente
 * qué dominio externo está autorizado para servir imágenes.
 * En este caso: images.unsplash.com
 * --------------------------------------------------
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",              // 🌐 Protocolo permitido
        hostname: "images.unsplash.com" // 🖼️ Dominio permitido para cargar imágenes
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com"
      }
    ]
  }
};

module.exports = nextConfig;
