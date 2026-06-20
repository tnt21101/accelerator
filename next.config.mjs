/** @type {import('next').NextConfig} */

// When STATIC_EXPORT=true (used for the GitHub Pages preview build), the app is
// exported as a fully static site served from the "/accelerator" base path.
// In that mode there is no Node server, so the form API routes are excluded
// from the build and the forms confirm client-side (NEXT_PUBLIC_STATIC_FORMS).
// The default build keeps full SSR + API routes for a Node host (e.g. Vercel).
const isStaticExport = process.env.STATIC_EXPORT === "true";

const nextConfig = {
  reactStrictMode: true,
  ...(isStaticExport
    ? {
        output: "export",
        basePath: "/accelerator",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
