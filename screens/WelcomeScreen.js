import React from "react";
import { ScrollView, View, Text, StyleSheet, Image } from "react-native";

export default function WelcomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header / Hero section */}
      <View style={styles.headerWrapper}>
        {/* Optional logo (add image later if you want) */}
        {/* 
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
        /> 
        */}
        <Text style={styles.headerText}>AppName</Text>
        <Text style={styles.tagline}>Mediterranean Bistro</Text>
      </View>

      {/* Content card */}
      <View style={styles.card}>
        <Text style={styles.subtitle}>
          Welcome to our Mediterranean Bistro.
        </Text>
        <Text style={styles.description}>
          Discover fresh ingredients, traditional recipes, and a warm
          atmosphere inspired by Moroccan Snacks  flavors.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#EDEFEE",
  },

  /* Header */
  headerWrapper: {
    backgroundColor: "#EE9972",
    paddingVertical: 48,
    paddingHorizontal: 16,
    alignItems: "center",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  headerText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
  },
  tagline: {
    marginTop: 6,
    fontSize: 16,
    color: "#374151",
  },

  /* Card */
  card: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#4B5563",
    textAlign: "center",
    lineHeight: 22,
  },
});
