import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  Linking,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

interface University {
  name: string;
  domains: string[];
  web_pages: string[];
}

export default function Universities() {
  const [country, setCountry] = useState("");
  const [universities, setUniversities] = useState<University[]>([]);

  const fetchUniversities = async () => {
    const response = await fetch(
      `https://adamix.net/proxy.php?country=${country}`,
    );
    const data = await response.json();
    setUniversities(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Universidades por País</Text>

      <TextInput
        placeholder="Country in English"
        value={country}
        onChangeText={setCountry}
        style={styles.input}
      />

      <Button title="Buscar" onPress={fetchUniversities} />

      <FlatList
        data={universities}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Dominio: {item.domains[0]}</Text>

            <TouchableOpacity
              onPress={() => Linking.openURL(item.web_pages[0])}
            >
              <Text style={styles.link}>Ir a la página web</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  card: {
    marginVertical: 10,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
  },
  name: { fontWeight: "bold" },
  link: { color: "blue", marginTop: 5 },
});
