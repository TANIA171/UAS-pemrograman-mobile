import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tentang Kami</Text>

      <Text style={styles.text}>
        Aplikasi Toko Online yang menyediakan berbagai produk
        berkualitas dengan harga terjangkau dan pelayanan terbaik
        untuk pelanggan.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#F5F5F5",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },

  text: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
});