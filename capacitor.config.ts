import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "de.azubiconnect.buddy",
  appName: "Azubi Connect",
  webDir: "dist",
  android: {
    backgroundColor: "#ffffff",
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: "#FF6B4C",
      showSpinner: false,
      androidSplashResourceName: "splash",
    },
    StatusBar: {
      style: "Light",
      backgroundColor: "#FF6B4C",
    },
  },
};

export default config;
