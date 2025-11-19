import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Button, Alert } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import haversine from "haversine-distance";

// Constant per fer el "shuffle" de les preguntes
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Per treure els noms visibles del mapa
const mapStyle = [
  {
    elementType: "labels",
    stylers: [{ visibility: "off" }]
  }
];

// Llista de tots els useStates de les constants
export default function PreguntaMapa({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [usedQuestions, setUsedQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [correctCoord, setCorrectCoord] = useState(null);
  const [selectedCoord, setSelectedCoord] = useState(null);
  const [distanceKm, setDistanceKm] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [totalDistance, setTotalDistance] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        // Busquem les preguntes en la base de dades en la taula "questions"
        const querySnapshot = await getDocs(collection(db, "questions"));
        const questionList = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.punt?.latitude && data.punt?.longitude) {
            questionList.push({
              id: doc.id,
              text: data.text,
              punt: data.punt,
            });
          }
        });

        // Per si no troba rés
        if (questionList.length > 0) {
          const shuffled = shuffleArray(questionList);
          setQuestions(shuffled);
          setQuestion(shuffled[0]);
          setUsedQuestions([shuffled[0].id]);
          setCorrectCoord({
            latitude: shuffled[0].punt.latitude,
            longitude: shuffled[0].punt.longitude,
          });
        } else {
          Alert.alert("Sin preguntas", "No hay preguntas disponibles en Firestore.");
        }
        // O té un error
      } catch (error) {
        console.error("Error al cargar preguntas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // Constant que guarda el valor de latitud i longitud quan li donem "click" al mapa
  const handleMapPress = (event) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setSelectedCoord({ latitude, longitude });
  };

  // Comprova el "score" i dona un resultat a partir de la distancia entre els dos punts
  const handleShowResult = () => {
    if (selectedCoord && correctCoord) {
      const distMeters = haversine(selectedCoord, correctCoord);
      const distKm = distMeters / 1000;
      setDistanceKm(distKm);

      const score = Math.max(0, 5000 - distKm * 100);
      setTotalDistance((prev) => prev + distKm);
      setTotalQuestions((prev) => prev + 1);
      setTotalScore((prev) => prev + score);
    }
    setShowResult(true);
  };

  // Constant que mira si tenim una pregunta següent
  const handleNextQuestion = () => {
    const remainingQuestions = questions.filter(
      (q) => !usedQuestions.includes(q.id)
    );

    if (remainingQuestions.length === 0) {
      navigation.replace("Final", {
        totalDistance,
        totalQuestions,
        totalScore,
      });
      return;
    }

    // Constant que mira si ja no hi ha més preguntes reinicia.
    const nextQuestion = remainingQuestions[0];
    setQuestion(nextQuestion);
    setUsedQuestions((prev) => [...prev, nextQuestion.id]);
    setCorrectCoord({
      latitude: nextQuestion.punt.latitude,
      longitude: nextQuestion.punt.longitude,
    });

    setSelectedCoord(null);
    setShowResult(false);
    setDistanceKm(null);
  };

  if (loading || !question || !correctCoord) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Cargando preguntas...</Text>
      </View>
    );
  }

  // Zoom del mapa
  const initialRegion = {
    latitude: correctCoord.latitude + (Math.random() * 10 - 5),
    longitude: correctCoord.longitude + (Math.random() * 10 - 5),
    latitudeDelta: 120,
    longitudeDelta: 120,
  };

  return (
    <View style={styles.container}>
      <Text style={styles.questionText}>🧭 {question.text}</Text>

      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        onPress={handleMapPress}
        provider={MapView.PROVIDER_GOOGLE}   // 🔵 Necesario para customMapStyle
        customMapStyle={mapStyle}            // 🔵 Oculta labels
      >
        {selectedCoord && (
          <Marker coordinate={selectedCoord} pinColor="blue" title="Tu selección" />
        )}

        {showResult && (
          <>
            <Marker coordinate={correctCoord} pinColor="red" title="Lugar correcto" />
            <Polyline
              coordinates={[selectedCoord, correctCoord]}
              strokeColor="purple"
              strokeWidth={3}
            />
          </>
        )}
      </MapView>

      <View style={styles.buttonContainer}>
        {!showResult && (
          <View style={styles.buttonWrapper}>
            <Button
              title="Mostrar resultado"
              onPress={handleShowResult}
              disabled={!selectedCoord}
            />
          </View>
        )}

        {showResult && (
          <View style={styles.buttonWrapper}>
            <Button
              title={
                usedQuestions.length === questions.length
                  ? "Ver resultados finales"
                  : "Siguiente pregunta"
              }
              onPress={handleNextQuestion}
            />
          </View>
        )}
      </View>

      {showResult && distanceKm !== null && (
        <>
          <Text style={styles.distanceText}>📏 Distancia: {distanceKm.toFixed(2)} km</Text>
          <Text style={styles.scoreText}>
            🎯 Puntuación: {Math.max(0, (5000 - distanceKm * 50).toFixed(0))} pts
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  questionText: {
    fontSize: 18,
    fontWeight: "600",
    padding: 12,
    textAlign: "center",
  },
  map: { flex: 1 },
  distanceText: {
    fontSize: 16,
    fontWeight: "500",
    paddingTop: 10,
    textAlign: "center",
  },
  scoreText: {
    fontSize: 16,
    fontWeight: "700",
    paddingBottom: 20,
    textAlign: "center",
    color: "#007AFF",
  },
  buttonContainer: {
    padding: 16,
  },
  buttonWrapper: {
    marginBottom: 25,
  },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
});