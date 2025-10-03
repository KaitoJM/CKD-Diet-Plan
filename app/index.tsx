import { StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useFonts } from "expo-font";
import { SplashScreen } from "expo-router";
import { useEffect } from "react";
import { Image } from "react-native";

export default function LoadScreen() {
  const [fontsLoaded] = useFonts({
    "Jomhuria-Regular": require("../assets/fonts/Jomhuria-Regular.ttf"),
    "JustAnotherHand-Regular": require("../assets/fonts/JustAnotherHand-Regular.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync(); // hide splash when fonts are ready
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // or keep splash until loaded
  }
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={styles.title}>
          Chronic
        </ThemedText>
        <ThemedText type="title" style={styles.title}>
          Kidney
        </ThemedText>
        <ThemedText type="title" style={styles.title}>
          Disease
        </ThemedText>
        <ThemedText type="title" style={styles.subtitle}>
          Nutrition Manual
        </ThemedText>
      </ThemedView>
      <Image
        style={styles.bgImage}
        source={require("../assets/images/splash-bg.png")}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFBF3",
    flex: 1,
  },
  titleContainer: {
    flexDirection: "column",
    alignItems: "center",
    gap: 25,
    marginTop: 60,
    backgroundColor: "transparent",
  },
  title: { fontFamily: "Jomhuria-Regular", fontSize: 120, letterSpacing: 3 },
  subtitle: {
    fontFamily: "JustAnotherHand-Regular",
    fontSize: 30,
    color: "#FFAF1B",
    marginTop: -20,
    marginRight: -120,
  },

  bgImage: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
    height: 410,
  },
});
