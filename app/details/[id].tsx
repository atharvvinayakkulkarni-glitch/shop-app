import { useCart } from "@/context/CartContext";
import { useProduct } from "@/hooks/useProducts";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const { data: product, isLoading, error } = useProduct(id as string);
  const { addToCart } = useCart();
  const router = useRouter();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.center}>
        <Text>Product not found</Text>
      </View>
    );
  }

  const originalPrice = product
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : "0.00";

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom", "left", "right"]}>
      <Stack.Screen
        options={{
          title: "Product Details",
          headerTitleStyle: { fontWeight: "bold" },
          headerShadowVisible: false,
        }}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
        <Image source={{ uri: product.thumbnail }} style={styles.image} />

        <View style={styles.content}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.brand}>{product.brand}</Text>

          <View style={styles.ratingRow}>
            <Text style={styles.rating}>⭐ {product.rating}</Text>
            <Text style={styles.stock}>
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </Text>
          </View>

          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            {product.discountPercentage > 0 && (
              <>
                <Text style={styles.originalPrice}>${originalPrice}</Text>
                <Text style={styles.discountBadge}>
                  {Math.round(product.discountPercentage)}% OFF
                </Text>
              </>
            )}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.addToCartButton}
              onPress={() => {
                addToCart(product);
                alert("Added to cart!");
              }}
            >
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.buyNowButton}
              onPress={() => {
                addToCart(product);
                router.push("/cart");
              }}
            >
              <Text style={styles.buyNowText}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
  },
  brand: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  rating: {
    fontSize: 16,
    fontWeight: "600",
  },
  stock: {
    fontSize: 14,
    color: "#34C759",
    fontWeight: "600",
  },
  description: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  price: {
    fontSize: 28,
    fontWeight: "800",
    color: "#007AFF",
    marginRight: 12,
    letterSpacing: 0.3,
  },
  originalPrice: {
    fontSize: 20,
    color: "#999",
    textDecorationLine: "line-through",
    marginRight: 12,
    fontWeight: "600",
  },
  discountBadge: {
    fontSize: 14,
    color: "#fff",
    backgroundColor: "#FF3B30",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontWeight: "800",
    overflow: "hidden",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: "#007AFF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addToCartText: {
    color: "#1a1a1a",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  buyNowText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
