import { Image, StyleSheet, Text, View } from "react-native";

export default function Page() {
  return (
    <View style={styles.container}>
      <Image source={require('./celular.jpg')}
        style={styles.image}
      />
      <View style={styles.main}>
        <Text style={styles.title}>Olá Mundo!</Text>
        <Text style={styles.subtitle}>This is the first page of your app.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
    backgroundColor: "red",
  },
  main: {
    flex: 1,
    maxWidth: 960,
    marginHorizontal: 0,
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#6628c9",
  },
  subtitle: {
    fontSize: 36,
    color: "white",
  },
}); 