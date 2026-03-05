import { useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet } from "react-native";

export default function Age() {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const predictAge = async () => {
    const response = await fetch(`https://api.agify.io/?name=${name}`);
    const data = await response.json();

    setAge(data.age);

    if (data.age < 30) setCategory("Joven");
    else if (data.age < 60) setCategory("Adulto");
    else setCategory("Anciano");
  };

  const getImage = () => {
    if (category === "Joven")
      return "https://cdn-icons-png.flaticon.com/512/2922/2922561.png";
    if (category === "Adulto")
      return "https://cdn-icons-png.flaticon.com/512/4140/4140048.png";
    if (category === "Anciano")
      return "https://cdn-icons-png.flaticon.com/512/4140/4140061.png";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Predicción de Edad</Text>

      <TextInput
        placeholder="Ingrese un nombre"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <Button title="Predecir" onPress={predictAge} />

      {age && (
        <>
          <Text style={styles.result}>Edad estimada: {age}</Text>
          <Text style={styles.result}>Categoría: {category}</Text>

          <Image source={{ uri: getImage() }} style={styles.image} />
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
    fontSize: 22,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    width: 250,
    marginBottom: 15,
    borderRadius: 5,
  },
  result: {
    marginTop: 10,
    fontSize: 18,
  },
  image: {
    width: 150,
    height: 150,
    marginTop: 15,
  },
});
