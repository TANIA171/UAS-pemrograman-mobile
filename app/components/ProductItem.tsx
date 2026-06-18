import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text } from "react-native";

export default function ProductItem({ item }: any) {
  return (
    <Link
      href={{
        pathname: "/produk/[id]",
        params: {
          id: item.id.toString(),
        },
      }}
      asChild
    >
      <Pressable style={styles.card}>
        <Image
          source={{ uri: item.thumbnail }}
          style={styles.image}
        />

        <Text style={styles.title}>
          {item.title}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
  },

  title: {
    backgroundColor: "#d8b47d",
    textAlign: "center",
    paddingVertical: 15,
    fontSize: 16,
    fontWeight: "bold",
    color: "#4e342e",
  },
});