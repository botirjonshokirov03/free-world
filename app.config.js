import "dotenv/config";

export default {
  expo: {
    name: "Free World",
    slug: "FreeWorld",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./src/assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    splash: {
      image: "./src/assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.damirjon.WeatherWorld",
      icon: {
        dark: "./src/assets/images/ios-dark.png",
        light: "./src/assets/images/ios-light.png",
        tinted: "./src/assets/images/ios-tinted.png",
      },
      infoPlist: {
        NSLocationWhenInUseUsageDescription:
          "Allow Free World to use your location to show local weather.",
        NSLocationAlwaysUsageDescription:
          "Allow Free World to always access your location for accurate forecasts.",
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./src/assets/images/adaptive-icon.png",
        monochromeImage: "./src/assets/images/adaptive-icon.png",
        backgroundColor: "#ffffff",
      },
      package: "com.damirjon.WeatherWorld",
      permissions: ["ACCESS_COARSE_LOCATION", "ACCESS_FINE_LOCATION"],
    },
    plugins: [
      "expo-font",
      [
        "expo-splash-screen",
        {
          backgroundColor: "#ffffff",
          image: "./src/assets/images/splash-icon-dark.png",
          resizeMode: "contain",
          dark: {
            image: "./src/assets/images/splash-icon-light.png",
            backgroundColor: "#000000",
          },
          imageWidth: 200,
        },
      ],
      [
        "expo-location",
        {
          locationAlwaysAndWhenInUsePermission:
            "Allow Free World to use your location.",
        },
      ],
    ],
    extra: {
      weatherApiKey: process.env.WEATHER_API_KEY,
      eas: {
        projectId: process.env.EAS_PROJECT_ID,
      },
      owner: process.env.EXPO_OWNER,
      runtimeVersion: {
        policy: "appVersion",
      },
    },
  },
};
