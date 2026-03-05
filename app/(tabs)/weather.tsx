import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Weather() {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=18.4861&longitude=-69.9312&current_weather=true",
    )
      .then((res) => res.json())
      .then((data) => setWeather(data.current_weather));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clima Actual en RD 🇩🇴</Text>

      {weather && (
        <>
          <Text>Temperatura: {weather.temperature}°C</Text>
          <Text>Velocidad del viento: {weather.windspeed} km/h</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
});
