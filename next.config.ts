// cafesaas/next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure trailing slash handling is consistent
  trailingSlash: false,
  
  // Image configuration for Supabase Storage
  images: {
    // Modern approach: remotePatterns (more secure, Next.js 12.3+)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'abcdefghijklmnop.supabase.co', // ✅ Replace with YOUR project subdomain
        pathname: '/storage/v1/object/public/**', // More specific, more secure
      },
      // For local development if you run Supabase locally (optional)
      // {
      //   protocol: 'http',
      //   hostname: 'localhost',
      //   port: '54321',
      //   pathname: '/storage/v1/object/public/**',
      // },
    ],
    
    // Legacy approach: domains array (still works, but less secure)
    // domains: [
    //   'abcdefghijklmnop.supabase.co', // ✅ Your project subdomain ONLY
    // ],
  },
  
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  
  // TypeScript checking during build (recommended)
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;