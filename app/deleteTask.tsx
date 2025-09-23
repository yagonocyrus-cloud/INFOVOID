import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function DeleteTask() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗑️ Delete Task</Text>

      <TextInput style={styles.input} placeholder="Enter Task ID or Title" placeholderTextColor="#94a3b8" />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Delete Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", color: "#38bdf8", marginBottom: 20, textAlign: "center" },
  input: { backgroundColor: "#1e293b", color: "#fff", padding: 12, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: "#38bdf8" },
  button: { backgroundColor: "#1e293b", padding: 15, borderRadius: 10, alignItems: "center", borderWidth: 1, borderColor: "#38bdf8" },
  buttonText: { color: "#38bdf8", fontSize: 16, fontWeight: "600" },
});
