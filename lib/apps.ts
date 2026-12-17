export type AppStatus = "available" | "coming-soon";

export type AppRecord = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  versionLabel: string;
  status: AppStatus;
  iconText: string;
  iconClass: string;
  accentClass: string;
  platform: string;
  updatedLabel: string;
  features: string[];
};

export const apps: AppRecord[] = [
  {
    slug: "yabo-da-murna",
    name: "Yabo da Murna",
    category: "Music & Worship",
    summary: "A dedicated space for hymns, worship and uplifting music.",
    description:
      "Yabo da Murna is an app focused on making worship and uplifting music easier to explore. Its listing is being prepared for this new download platform; release details and the verified APK will appear here once publishing is configured.",
    versionLabel: "Release details coming soon",
    status: "coming-soon",
    iconText: "Y",
    iconClass: "bg-gradient-to-br from-rose-500 to-orange-400",
    accentClass: "from-rose-50 to-orange-50",
    platform: "Android",
    updatedLabel: "Listing being prepared",
    features: [
      "A focused space for worship music",
      "Simple, easy-to-navigate experience",
      "Release information in one place",
    ],
  },
];

export const categories = ["All apps", ...Array.from(new Set(apps.map((app) => app.category)))];

export function getAppBySlug(slug: string) {
  return apps.find((app) => app.slug === slug);
}
