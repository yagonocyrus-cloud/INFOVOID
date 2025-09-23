import { Link } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to INFOVOID</Text>
      <Text style={styles.subtitle}>Choose an option to Continue</Text>

      <View style={styles.buttonContainer}>
        <Link href="/login" asChild>
          <Button title="Login" />
        </Link>
      </View>

      <View style={styles.buttonContainer}>
        <Link href="/signup" asChild>
          <Button title="Sign Up" />
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#8368ddff",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "gray",
    marginBottom: 30,
  },
  buttonContainer: {
    marginVertical: 10,
    width: "60%",
  },
});
