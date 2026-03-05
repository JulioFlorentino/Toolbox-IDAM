import {
  View,
  Text,
  Image,
  StyleSheet,
  Linking,
  TouchableOpacity,
} from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      {/* FOTO */}
      <Image
        source={require("../../assets/images/perfil.png")}
        style={styles.image}
      />

      {/* NOMBRE */}
      <Text style={styles.name}>Julio Florentino</Text>

      <Text style={styles.subtitle}>Desarrollador de Software</Text>

      {/* CONTACTOS */}
      <TouchableOpacity
        onPress={() => Linking.openURL("julioflorentino91@gmail.com")}
      >
        <Text style={styles.link}>julioflorentino91@gmail.com</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          Linking.openURL("www.linkedin.com/in/julio-florentino-886b76274")
        }
      >
        <Text style={styles.link}>LinkedIn</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => Linking.openURL("https://github.com/JulioFlorentino")}
      >
        <Text style={styles.link}> GitHub</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Disponible para proyectos y oportunidades laborales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderColor: "black",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: "gray",
  },
  link: {
    color: "blue",
    marginVertical: 5,
    fontSize: 16,
  },
  footer: {
    marginTop: 20,
    fontStyle: "italic",
    textAlign: "center",
  },
});
