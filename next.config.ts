import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin file tracing to /web so Turbopack doesn't scan upward and pick up the
  // parent app's proxy.ts when the Vercel "Include files outside the root
  // directory" toggle is on.
  outputFileTracingRoot: process.cwd(),
  turbopack: {
    root: process.cwd(),
  },
  // Blog posts moved from truncated title slugs to keyword slugs (2026-10-19).
  async redirects() {
    return [
      { source: "/blog/best-road-trip-apps-for-2026-and-why-passive-tracking-isn-t-", destination: "/blog/best-road-trip-apps-2026", permanent: true },
      { source: "/blog/drive-challenges-with-friends-how-gamified-road-trips-actual", destination: "/blog/drive-challenges-with-friends-app", permanent: true },
      { source: "/blog/is-there-a-strava-for-driving-meet-the-apps-gamifying-your-c", destination: "/blog/is-there-a-strava-for-driving", permanent: true },
      { source: "/blog/is-there-an-app-that-rewards-you-for-driving-yes-here-s-how-", destination: "/blog/app-that-rewards-you-for-driving", permanent: true },
      { source: "/blog/what-makes-a-good-driving-leaderboard-app-and-why-points-alo", destination: "/blog/driving-leaderboard-app", permanent: true },
    ];
  },
};

export default nextConfig;
