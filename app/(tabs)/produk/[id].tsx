import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ProdukDetail() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProductDetail();
    }, [id]);

    const fetchProductDetail = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`https://dummyjson.com/products/${id}`);
            setProduct(response.data);
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#1bd8c8" />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>Produk tidak ditemukan</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.headerWrapper}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Text style={styles.backButtonText}>← Kembali</Text>
                </TouchableOpacity>

                <Image source={{ uri: product.thumbnail }} style={styles.image} />
            </View>

            <View style={styles.content}>
                <Text style={styles.title}>{product.title}</Text>

                <View style={styles.ratingStockRow}>
                    <View style={styles.ratingBox}>
                        <Text style={styles.rating}>⭐ {product.rating.toFixed(1)}</Text>
                        <Text style={styles.ratingLabel}>Rating</Text>
                    </View>

                    <View
                        style={[
                            styles.stockBox,
                            { backgroundColor: product.stock > 0 ? "#e8f8f5" : "#fadbd8" },
                        ]}
                    >
                        <Text
                            style={[
                                styles.stockText,
                                { color: product.stock > 0 ? "#27ae60" : "#c0392b" },
                            ]}
                        >
                            {product.stock > 0 ? "✓ Tersedia" : "✗ Habis"}
                        </Text>
                        <Text style={styles.stockLabel}>Stok: {product.stock}</Text>
                    </View>

                    <View style={styles.priceBox}>
                        <Text style={styles.price}>
                            Rp {Math.round(product.price * 1000)}
                        </Text>
                        <Text style={styles.priceLabel}>Harga</Text>
                    </View>
                </View>

                <View style={styles.descriptionSection}>
                    <Text style={styles.sectionTitle}>Deskripsi</Text>
                    <Text style={styles.description}>{product.description}</Text>
                </View>

                <View style={styles.specsSection}>
                    <Text style={styles.sectionTitle}>Informasi Produk</Text>

                    <View style={styles.specRow}>
                        <Text style={styles.specLabel}>Brand</Text>
                        <Text style={styles.specValue}>{product.brand || "-"}</Text>
                    </View>

                    <View style={styles.specRow}>
                        <Text style={styles.specLabel}>Kategori</Text>
                        <Text style={styles.specValue}>{product.category}</Text>
                    </View>

                    <View style={styles.specRow}>
                        <Text style={styles.specLabel}>Berat</Text>
                        <Text style={styles.specValue}>{product.weight || "-"} g</Text>
                    </View>

                    <View style={styles.specRow}>
                        <Text style={styles.specLabel}>Garansi</Text>
                        <Text style={styles.specValue}>
                            {product.warrantyInformation || "-"}
                        </Text>
                    </View>
                </View>

                {product.reviews && product.reviews.length > 0 && (
                    <View style={styles.reviewsSection}>
                        <Text style={styles.sectionTitle}>Ulasan Pelanggan</Text>
                        {product.reviews.slice(0, 2).map((review: any, index: number) => (
                            <View key={index} style={styles.reviewBox}>
                                <View style={styles.reviewHeader}>
                                    <Text style={styles.reviewRating}>⭐ {review.rating}</Text>
                                    <Text style={styles.reviewerName}>{review.reviewerName}</Text>
                                </View>
                                <Text style={styles.reviewComment}>{review.comment}</Text>
                            </View>
                        ))}
                    </View>
                )}
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },

    centerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
    },

    errorText: {
        fontSize: 16,
        color: "#666",
        fontWeight: "bold",
    },

    headerWrapper: {
        backgroundColor: "#fff",
        paddingBottom: 0,
    },

    backButton: {
        position: "absolute",
        top: 12,
        left: 15,
        zIndex: 10,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
    },

    backButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
    },

    image: {
        width: "100%",
        height: 350,
        resizeMode: "cover",
    },

    content: {
        padding: 20,
        backgroundColor: "#fff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: -15,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15,
        color: "#333",
        lineHeight: 32,
    },

    ratingStockRow: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 20,
    },

    ratingBox: {
        flex: 1,
        backgroundColor: "#fff9e6",
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ffeaa7",
    },

    rating: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#f39c12",
    },

    ratingLabel: {
        fontSize: 11,
        color: "#999",
        marginTop: 4,
    },

    stockBox: {
        flex: 1,
        backgroundColor: "#e8f8f5",
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#a9dfbf",
    },

    stockText: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#27ae60",
    },

    stockLabel: {
        fontSize: 10,
        color: "#666",
        marginTop: 4,
    },

    priceBox: {
        flex: 1,
        backgroundColor: "#e8f8f5",
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#a9dfbf",
    },

    price: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#27ae60",
    },

    priceLabel: {
        fontSize: 10,
        color: "#666",
        marginTop: 4,
    },

    descriptionSection: {
        marginBottom: 20,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 10,
        color: "#333",
    },

    description: {
        fontSize: 14,
        lineHeight: 22,
        color: "#666",
    },

    specsSection: {
        backgroundColor: "#f8f9fa",
        borderRadius: 12,
        padding: 15,
        marginBottom: 20,
    },

    specRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#e0e0e0",
    },

    specLabel: {
        fontSize: 13,
        color: "#666",
        fontWeight: "600",
    },

    specValue: {
        fontSize: 13,
        color: "#333",
        fontWeight: "500",
    },

    reviewsSection: {
        marginBottom: 20,
    },

    reviewBox: {
        backgroundColor: "#f8f9fa",
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
    },

    reviewHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
        gap: 10,
    },

    reviewRating: {
        fontSize: 13,
        color: "#f39c12",
        fontWeight: "bold",
    },

    reviewerName: {
        fontSize: 12,
        fontWeight: "600",
        color: "#333",
    },

    reviewComment: {
        fontSize: 12,
        lineHeight: 18,
        color: "#666",
    },



});