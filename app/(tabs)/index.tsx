// Esta es la pagina principal, aqui es basicamente la presentacion principal.

// Esta app ha sido cosntruida con React Native desde VS Code el 04/03/2026 con proposito
// educativo.

// Se usaron las siguientes librerias para navegacion e iconos:

// debes instalarlas si quieres que este proyecto te funcione bien y no te lanze ningun error.

// npm install @react-navigation/native
// npm install @react-navigation/bottom-tabs
// npm install @react-navigation/native-stack
// npm install react-native-screens react-native-safe-area-context

import { View, Text, Image, StyleSheet } from "react-native";

export default function Home() {
  return (
    //view principal, aqui solo se manejara la portada, nada mas que eso.
    <View style={styles.container}>
      <Text style={styles.title}>Toolbox App</Text>

      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/2276/2276313.png",
        }}
        style={styles.image}
      />

      <Text>Aplicación de múltitarea</Text>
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
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
});
