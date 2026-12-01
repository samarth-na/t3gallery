/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";
import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import("next").NextConfig} */
const coreConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "*.ufs.sh",
                pathname: "/**",
            },
        ],
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },

    async rewrites() {
        return [
            {
                source: "/ingest/static/:path*",
                destination: "https://us-assets.i.posthog.com/static/:path*",
            },
            {
                source: "/ingest/:path*",
                destination: "https://us.i.posthog.com/:path*",
            },
        ];
    },
};

export default withSentryConfig(coreConfig, {
    // For all available options, see:
    // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

    // Suppresses source map uploading logs during build
    silent: true,
    org: "t3gg",
    project: "t3-gallery-video",

    // Upload a larger set of source maps for prettier stack traces (increases build time)
    widenClientFileUpload: true,

    // Routes browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
    // Increases server load. Ensure this does not conflict with a route in your middleware.
    tunnelRoute: "/monitoring",

    // Tree-shake Sentry debug statements to reduce bundle size
    bundleSizeOptimizations: {
        excludeDebugStatements: true,
    },
});
