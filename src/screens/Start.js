import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Start({ navigation }) {
  const handleStart = () => {
    navigation.navigate("Map"); // lleva a PageA (nombre de la ruta en Navigation.js)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Apreta el botó start per començar!</Text>
      <TouchableOpacity style={styles.button} onPress={handleStart}>
        <Text style={styles.buttonText}>Start</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
  },
  title: {
    fontSize: 28,
    marginLeft: 30,
    alignItems: "center",
    fontWeight: "600",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "500",
  },
});