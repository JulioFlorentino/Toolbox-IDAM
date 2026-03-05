// Este archivo llamado "_layout" es solo para fines de navegacion, viene por defecto
// al instalar react native con expo, lo que facilita muchas cosas

import { Tabs } from "expo-router"; //import de expo router, nuestro core para la navegacion
import { Ionicons } from "@expo/vector-icons"; //importamos un icono

export default function TabLayout() {
  return (
    //Las tabs son nuestras pestañas, es la etiqueta que nos ayuda a definirlas dentroi
    // de nuestro proyecto

    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: "#007AFF",
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="construct" size={size} color={color} />
          ),
        }}
      />

      {/* GENERO */}
      <Tabs.Screen
        name="gender"
        options={{
          title: "Género",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />

      {/* EDAD */}
      <Tabs.Screen
        name="age"
        options={{
          title: "Edad",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />

      {/* UNIVERSIDADES */}
      <Tabs.Screen
        name="universities"
        options={{
          title: "Universidades",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="school" size={size} color={color} />
          ),
        }}
      />

      {/* CLIMA */}
      <Tabs.Screen
        name="weather"
        options={{
          title: "Clima RD",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cloud" size={size} color={color} />
          ),
        }}
      />

      {/* POKEMON */}
      <Tabs.Screen
        name="pokemon"
        options={{
          title: "Pokémon",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="flash" size={size} color={color} />
          ),
        }}
      />

      {/* WORDPRESS */}
      <Tabs.Screen
        name="wordpress"
        options={{
          title: "WordPress",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="logo-wordpress" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="about"
        options={{
          title: "Acerca de",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
