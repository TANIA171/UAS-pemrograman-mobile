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

type Category = {
    slug: string;
    name: string;
};

export default function ProdukScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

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

    const fetchCategories = async () => {
        try {
            const response = await axios.get(
                "https://dummyjson.com/products/categories"
            );

            setCategories([
                { slug: "all", name: "All" },
                ...response.data,
            ]);
        } catch (error) {
            console.log(error);
        }
    };

    const handleChangeCategory = async (category: string) => {
        setSelectedCategory(category);
        setLoading(true);

        try {
            if (category === "all") {
                const response = await axios.get(
                    "https://dummyjson.com/products"
                );
                setProducts(response.data.products);
            } else {
                const response = await axios.get(
                    `https://dummyjson.com/products/category/${category}`
                );
                setProducts(response.data.products);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#00C853" />
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            {/* Kategori */}
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={categories}
                keyExtractor={(item) => item.slug}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[
                            styles.categoryButton,
                            selectedCategory === item.slug && styles.activeCategory,
                        ]}
                        onPress={() => handleChangeCategory(item.slug)}
                    >
                        <Text
                            style={[
                                styles.categoryText,
                                selectedCategory === item.slug && styles.activeCategoryText,
                            ]}
                        >
                            {item.name}
                        </Text>
                    </TouchableOpacity>
                )}
            />
            {/* Produk */}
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
                            color="#009dc8ff"
                            style={styles.icon}
                        />
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    categoryContainer: {
        paddingHorizontal: 12,
        paddingTop: 20,
        paddingBottom: 15,
        backgroundColor: "#ffffff",
    },
    categoryButton: {
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: "#D6EAF8",
        borderRadius: 20,
        marginRight: 10,
        borderWidth: 1,
        borderColor: "#0D47A1",
    },
    activeCategory: {
        backgroundColor: "#0D47A1",
    },
    categoryText: {
        color: "#000",
        fontWeight: "bold",
        fontSize: 15,
    },

    activeCategoryText: {
        color: "#fff",
    },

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
        width: "45%",
        backgroundColor: "#fff",
        borderRadius: 18,
        overflow: "hidden",
        marginBottom: 20,
    },

    image: {
        width: "100%",
        height: 120,
    },

    footer: {
        backgroundColor: "#efa53dff",
        padding: 8,
        alignItems: "center",
    },

    title: {
        fontWeight: "bold",
        textAlign: "center",
    },

    price: {
        color: "#2e5f7dff",
        fontWeight: "bold",
        marginTop: 5,
    },

    icon: {
        position: "absolute",
        top: 10,
        right: 10,
    },
});