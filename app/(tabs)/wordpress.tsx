import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Linking,
  TouchableOpacity,
} from "react-native";

interface Post {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string;
}

export default function WordPressScreen() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch("https://www.rollingstone.com/wp-json/wp/v2/posts?per_page=3")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* LOGO */}
      <Image
        source={require("../../assets/images/logo.jpg")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Últimas Noticias</Text>

      {posts.map((post) => (
        <View key={post.id} style={styles.card}>
          <Text style={styles.postTitle}>
            {post.title.rendered.replace(/<[^>]+>/g, "")}
          </Text>

          <Text style={styles.excerpt}>
            {post.excerpt.rendered.replace(/<[^>]+>/g, "")}
          </Text>

          <TouchableOpacity onPress={() => Linking.openURL(post.link)}>
            <Text style={styles.link}>Visitar noticia</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  logo: {
    width: 250,
    height: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    width: "100%",
    padding: 15,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 15,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  excerpt: {
    fontSize: 14,
    marginBottom: 10,
  },
  link: {
    color: "blue",
    fontWeight: "bold",
  },
});
