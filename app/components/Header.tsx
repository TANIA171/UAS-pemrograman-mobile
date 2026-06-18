import { StyleSheet, Text, View } from "react-native";
import COLOR from "../constants/color";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Katalog Produk</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR.primary,
    padding: 20,
  },

  text: {
    color: COLOR.white,
    fontSize: 24,
    fontWeight: "bold",
  },
});
