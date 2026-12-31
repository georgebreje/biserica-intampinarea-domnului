/** @type {import('next').NextConfig} */
const nextConfig = {
  // Șablonul ANAF și fontul sunt citite de pe disc la generarea PDF-urilor.
  outputFileTracingIncludes: {
    "/api/admin/pdf": ["./assets/**/*"],
  },
};
export default nextConfig;
