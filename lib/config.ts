// Central place for external links + brand constants.
// Swap APP_STORE_URL the moment you have the live App Store listing — it's the
// one value the download CTAs read from across the whole site.

export const site = {
  name: "Horizn",
  domain: "horizn-app.com",
  baseUrl: "https://www.horizn-app.com",
  tagline: "Open-World Driving. In Real Life.",
  description:
    "Earn points for every mile. Discover new places. Compete with friends and clubs. Horizn turns every drive into an adventure — now on iOS.",
  email: "hello@horizn.app",
} as const;

// Live App Store listing: "Horizn Drive: Meets & Cruise".
export const APP_STORE_URL = "https://apps.apple.com/gb/app/horizn-drive-meets-cruise/id6764173460";

// Is the iOS build a full App Store release or still TestFlight?
// Flip to "testflight" to relabel the primary CTA automatically.
export const IOS_AVAILABILITY: "appstore" | "testflight" = "appstore";

export const links = {
  appStore: APP_STORE_URL,
  invitation: "https://horizn-app.com/invitation",
  gettingStarted: "/getting-started",
  features: "/features",
  howItWorks: "/how-it-works",
  privacy: "/privacy",
  terms: "/terms",
  deleteData: "/delete-data",
  requestData: "/request-data",
  contact: "mailto:hello@horizn.app",
} as const;

export const social = {
  tiktok: "https://www.tiktok.com/@horizn",
  instagram: "https://www.instagram.com/horizn",
  x: "https://x.com/horizn",
} as const;
