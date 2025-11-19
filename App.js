import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Final from "./src/screens/Final";
import Map from "./src/screens/Map";
import Start from "./src/screens/Start";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Start" component={Start} options={{ 
            title: "Pantalla Inici",
            headerBackVisible: false, // oculta el botón back en iOS
            gestureEnabled: false,    // desactiva el gesto de swipe-back en iOS
          }} />
        <Stack.Screen name="Map" component={Map} options={{title: "Mapa"}}/>
        <Stack.Screen name="Final" component={Final} options={{ title: "Pantalla Final" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}