import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen({ userId }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🏠 Bienvenue dans l'accueil 🎉</Text>
      <Text style={styles.userId}>ID Utilisateur : {userId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#e3f2fd" },
  text: { fontSize: 22, fontWeight: "bold", color: "#007bff" },
});
