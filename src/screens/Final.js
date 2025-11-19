import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Final({ navigation, route }) {
  const { totalDistance = 0, totalQuestions = 1, totalScore = 0 } = route.params || {};
  const average = (totalDistance / totalQuestions).toFixed(2);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 Resultats del Joc</Text>
      <Text style={styles.text}>Preguntes jugades: {totalQuestions}</Text>
      <Text style={styles.text}>Distància total: {totalDistance.toFixed(2)} km</Text>
      <Text style={styles.text}>Mitjana per pregunta: {average} km</Text>
      <Text style={styles.score}>Puntuació total: {Math.round(totalScore)} punts</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Start")}
      >
        <Text style={styles.buttonText}>Tornar a l'inici</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 20 },
  text: { fontSize: 18, marginBottom: 8 },
  score: { fontSize: 20, fontWeight: "700", color: "#007AFF", marginTop: 10 },
  button: {
    backgroundColor: "#007AFF",
    marginTop: 30,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});