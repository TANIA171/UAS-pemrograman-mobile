import axios from "axios";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products?limit=20");
      setProducts(response.data.products);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#D81B60" />
      </View>
    );
  }

  const featuredProduct = products.length > 0 ? products[0] : null;
  const otherProducts = products.length > 1 ? products.slice(1) : [];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {featuredProduct && (
        <Link
          href={{
            pathname: "/produk/[id]",
            params: { id: featuredProduct.id.toString() },
          }}
          asChild
        >
          <Pressable style={styles.featuredCard}>
            <Image
              source={{ uri: featuredProduct.thumbnail }}
              style={styles.featuredImage}
            />

            {/* Title & Badge Overlay */}
            <View style={styles.featuredOverlay}>
              <Text style={styles.featuredTitle}>{featuredProduct.title}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  Rp {featuredProduct.price}
                </Text>
                <Text style={styles.badgeText}>
                  Stok: {featuredProduct.stock}
                </Text>
              </View>
            </View>
          </Pressable>
        </Link>
      )}

      <Text style={styles.heading}>Produk Lainnya</Text>

      <View style={styles.horizontalListContainer}>
        <FlatList
          horizontal
          data={otherProducts}
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={true}
          renderItem={({ item }) => (
            <Link
              href={{
                pathname: "/produk/[id]",
                params: { id: item.id.toString() },
              }}
              asChild
            >
              <Pressable style={styles.horizontalCard}>
                <Image
                  source={{ uri: item.thumbnail }}
                  style={styles.horizontalImage}
                />
              </Pressable>
            </Link>
          )}
          contentContainerStyle={styles.horizontalListContent}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  contentContainer: {
    padding: 15,
    paddingTop: 10,
    paddingBottom: 25,
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  featuredCard: {
    width: "100%",
    height: 250,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#eaeaea",
    position: "relative",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  featuredImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  featuredOverlay: {
    position: "absolute",
    bottom: 15,
    left: 15,
    right: 15,
  },

  featuredTitle: {
    color: "#989407ff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  badge: {
    backgroundColor: "#c7c417ff",
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },

  badgeText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 18,
  },

  heading: {
    fontSize: 24,
    fontStyle: "italic",
    fontWeight: "bold",
    color: "#e1d120ff",
    marginVertical: 15,
    letterSpacing: 4,
    paddingLeft: 5,
  },

  horizontalListContainer: {
    height: 120,
    marginVertical: 5,
  },

  horizontalListContent: {
    paddingRight: 15,
    gap: 12,
  },

  horizontalCard: {
    width: 260,
    height: 100,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#eaeaea",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  horizontalImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});



