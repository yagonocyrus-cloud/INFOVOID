import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>INFOVOID Dashboard</Text>
      <Text style={styles.subtitle}>Manage your tasks with CRUD</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/addTask")}>
        <Text style={styles.buttonText}>➕ Add Task</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/viewTasks")}>
        <Text style={styles.buttonText}>📋 View Tasks</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/updateTask")}>
        <Text style={styles.buttonText}>✏️ Update Task</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/deleteTask")}>
        <Text style={styles.buttonText}>🗑️ Delete Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a", // dark navy
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#38bdf8", // cyan accent
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#cbd5e1",
    marginBottom: 30,
  },
  button: {
    width: "100%",
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#38bdf8", // cyan outline
  },
  buttonText: {
    color: "#38bdf8",
    fontSize: 16,
    fontWeight: "600",
  },
});
