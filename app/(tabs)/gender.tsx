import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function Gender() {
  const [name, setName] = useState(""); //variable de estado para el nombre que utilizaremos
  const [gender, setGender] = useState<string | null>(null); //Variable de estado pque almacenara el genero

  const predictGender = async () => {
    const response = await fetch(`https://api.genderize.io/?name=${name}`); //Hacemos Fetch a la api
    const data = await response.json();
    setGender(data.gender);
  };

  const backgroundColor =
    gender === "male" ? "#add8e6" : gender === "female" ? "#ffc0cb" : "#fff";

  //estructura html
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.title}>Predicción de Género</Text>

      <TextInput
        placeholder="Ingrese un nombre"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <Button title="Predecir" onPress={predictGender} />

      {gender && (
        <Text style={styles.result}>
          Género: {gender === "male" ? "Masculino" : "Femenino"}
        </Text>
      )}
    </View>
  );
}

//estilos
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
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
});
