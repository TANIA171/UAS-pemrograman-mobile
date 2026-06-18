import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Product = {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
};

export default function ProdukScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(
                    "https://dummyjson.com/products"
                );

                setProducts(response.data.products);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#00C853" />
            </View>
        );
    }

    return (
        <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.container}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => router.push(`/produk/${item.id}`)}
                >
                    <Image source={{ uri: item.thumbnail }} style={styles.image} />

                    <View style={styles.footer}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.price}>
                            Rp {Math.round(item.price * 1000)}
                        </Text>
                    </View>

                    <Ionicons
                        name="arrow-forward-circle"
                        size={28}
                        color="#00C853"
                        style={styles.icon}
                    />
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 12,
        backgroundColor: "#f5f5f5",
    },

    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    row: {
        justifyContent: "space-between",
    },

    card: {
        width: "48%",
        backgroundColor: "#fff",
        borderRadius: 18,
        overflow: "hidden",
        marginBottom: 20,
    },

    image: {
        width: "100%",
        height: 150,
    },

    footer: {
        backgroundColor: "#d8b47d",
        padding: 12,
        alignItems: "center",
    },

    title: {
        fontWeight: "bold",
        textAlign: "center",
    },

    price: {
        color: "#2e7d32",
        fontWeight: "bold",
        marginTop: 5,
    },

    icon: {
        position: "absolute",
        top: 10,
        right: 10,
    },
});