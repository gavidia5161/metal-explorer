import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // La raíz del proyecto es la carpeta desde la que se ejecuta Next.js
    // (donde está este archivo). Se calcula al ejecutar, así que funciona en
    // cualquier computadora y en Vercel. Evita el aviso de "multiple lockfiles"
    // cuando existe otro package-lock.json en una carpeta superior.
    root: process.cwd(),
  },
};

export default nextConfig;
