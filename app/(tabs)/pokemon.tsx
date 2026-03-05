import { useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet } from "react-native";

export default function Pokemon() {
  const [name, setName] = useState("");
  const [pokemon, setPokemon] = useState<any>(null);

  const fetchPokemon = async () => {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`,
    );
    const data = await response.json();
    setPokemon(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Pokémon</Text>

      <TextInput
        placeholder="Nombre del pokemon"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <Button title="Buscar" onPress={fetchPokemon} />

      {pokemon && (
        <>
          <Image
            source={{ uri: pokemon.sprites.front_default }}
            style={styles.image}
          />

          <Text>Experiencia Base: {pokemon.base_experience}</Text>

          <Text>Habilidades:</Text>
          {pokemon.abilities.map((ability: any, index: number) => (
            <Text key={index}>- {ability.ability.name}</Text>
          ))}

          {pokemon.cries?.latest && (
            <audio controls src={pokemon.cries.latest} />
          )}
        </>
      )}
    </View>
  );
}

//estilos
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    padding: 10,
    width: 250,
    marginBottom: 10,
    borderRadius: 5,
  },
  image: { width: 150, height: 150, marginVertical: 10 },
});
