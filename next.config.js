const nextConfig = {
  experimental: {
    turbo: {
      loaders: {
        ".svg": ["@svgr/webpack"],
        ".md": ["raw-loader"],
        ".txt": ["raw-loader"],
      },
      resolveAlias: {
        "@": "./src",
        "@components": "./src/components",
        "@hooks": "./src/hooks",
        "@utils": "./src/utils",
        "@types": "./src/types",
      },
      memoryLimit: 8192,
    },
    optimizeCss: true,
    optimizeServerReact: true,
    serverComponentsExternalPackages: [],
    // typedRoutes: true, // Not supported by Turbopack
    serverMinification: true,
    forceSwcTransforms: true,
  },
  reactStrictMode: true,
  swcMinify: true,
  // compiler options not supported by Turbopack
  // compiler: {
  //   removeConsole:
  //     process.env.NODE_ENV === "production"
  //       ? {
  //           exclude: ["error", "warn"],
  //         }
  //       : false,
  //   reactRemoveProperties: process.env.NODE_ENV === "production",
  // },
  images: {
    formats: ["image/avif", "image/webp"],
    domains: [],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: "./tsconfig.json",
  },
  eslint: {
    ignoreDuringBuilds: false,
    dirs: ["src"],
  },
  output: "standalone",
  distDir: ".next",
  generateEtags: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  env: {
    TURBOPACK: process.env.TURBOPACK || "1",
  },
};

module.exports = nextConfig;
