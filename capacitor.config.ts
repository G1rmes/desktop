import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.hkamori.liner.ios",
  appName: "Liner",
  webDir: "dist",
  backgroundColor: "#000000",
  server: {
    androidScheme: "https",
    iosScheme: "capacitor",
    allowNavigation: [
      "*.tryliner.fun",
      "*.liner.wtf",
      "*.youtube.com",
      "*.googlevideo.com",
      "*.ytimg.com",
      "*.googleusercontent.com",
      "*.soundcloud.com",
      "*.sndcdn.com",
    ],
  },
  ios: {
    contentInset: "automatic",
    allowsLinkPreview: false,
    scrollEnabled: true,
    preferredContentMode: "mobile",
    backgroundColor: "#000000",
    limitsNavigationsToAppBoundDomains: false,
  },
};

export default config;
