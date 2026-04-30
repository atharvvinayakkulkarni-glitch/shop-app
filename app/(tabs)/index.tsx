import { useAuth } from "@/auth/AuthContext";
import {
  useCategories,
  useProducts,
  useProductsByCategory,
  useSearchProducts,
} from "@/hooks/useProducts";
import { FontAwesome5 } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();
  const {
    user,
    loginWithGoogle,
    continueAsGuest,
    loading: authLoading,
  } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const { data: allProductsData, isLoading: allLoading } = useProducts();
  const { data: categoriesData } = useCategories();
  const { data: categoryData, isLoading: catLoading } = useProductsByCategory(
    selectedCategory || "",
  );
  const { data: searchData, isLoading: searchLoading } =
    useSearchProducts(debouncedQuery);

  const isLoading = allLoading || catLoading || searchLoading;

  let displayData = allProductsData?.products || [];
  if (debouncedQuery && searchData) {
    displayData = searchData.products;
  } else if (selectedCategory && categoryData) {
    displayData = categoryData.products;
  }

  const featuredProduct = allProductsData?.products?.[0];

  const handleProductPress = (id: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/details/${id}`);
  };

  const renderProduct = ({ item }: { item: any }) => {
    const isLowStock = item.stock < 10;
    const originalPrice = (
      item.price /
      (1 - item.discountPercentage / 100)
    ).toFixed(2);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleProductPress(item.id)}
        activeOpacity={0.8}
      >
        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
        <View style={styles.cardContent}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.brand} numberOfLines={1}>
            {item.brand}
          </Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            {item.discountPercentage > 0 && (
              <Text style={styles.originalPrice}>${originalPrice}</Text>
            )}
          </View>
          <View style={styles.badgeRow}>
            {isLowStock && (
              <Text style={styles.lowStockBadge}>Only {item.stock} left!</Text>
            )}
            <Text style={styles.ratingBadge}>★ {item.rating.toFixed(1)}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (authLoading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.loginContainer}>
        <View style={styles.loginCard}>
          <Text style={styles.loginTitle}>Welcome to ShopApp</Text>
          <Text style={styles.loginSubtitle}>Please sign in to continue</Text>

          <TouchableOpacity
            style={styles.googleButton}
            onPress={async () => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              try {
                await loginWithGoogle();
              } catch (e) {
                console.error("Login failed", e);
              }
            }}
            activeOpacity={0.8}
          >
            <View style={styles.googleIconContainer}>
              <FontAwesome5
                name="google"
                size={18}
                color="#fff"
                style={styles.googleIcon}
              />
            </View>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.googleButton,
              { marginTop: 12, backgroundColor: "#ddd" },
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              continueAsGuest();
            }}
            activeOpacity={0.8}
          >
            <View style={styles.googleIconContainer}>
              <FontAwesome5
                name="user"
                size={18}
                color="#000"
                style={styles.googleIcon}
              />
            </View>
            <Text style={[styles.googleButtonText, { color: "#000" }]}>
              Continue as Guest
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for products..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.chip, !selectedCategory && styles.chipSelected]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text
              style={[
                styles.chipText,
                !selectedCategory && styles.chipTextSelected,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>
          {categoriesData?.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.chip,
                selectedCategory === cat && styles.chipSelected,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedCategory === cat && styles.chipTextSelected,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" style={styles.center} />
      ) : (
        <FlatList
          data={displayData}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => (
            <>
              {!searchQuery && !selectedCategory && featuredProduct && (
                <View style={styles.heroContainer}>
                  <Text style={styles.heroTitle}>Deal of the Day</Text>
                  <TouchableOpacity
                    onPress={() => handleProductPress(featuredProduct.id)}
                  >
                    <Image
                      source={{ uri: featuredProduct.thumbnail }}
                      style={styles.heroImage}
                    />
                    <View style={styles.heroOverlay}>
                      <Text style={styles.heroItemTitle}>
                        {featuredProduct.title}
                      </Text>
                      <Text style={styles.heroItemPrice}>
                        ${featuredProduct.price.toFixed(2)}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
          renderItem={renderProduct}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  searchContainer: { padding: 16, backgroundColor: "#fff" },
  searchInput: {
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    marginRight: 8,
  },
  chipSelected: { backgroundColor: "#007AFF" },
  chipText: {
    fontSize: 13,
    color: "#555",
    textTransform: "capitalize",
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  chipTextSelected: { color: "#fff", fontWeight: "800", letterSpacing: 0.3 },
  heroContainer: {
    margin: 16,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: "800",
    padding: 16,
    backgroundColor: "#fff",
    letterSpacing: 0.5,
    color: "#1a1a1a",
  },
  heroImage: { width: "100%", height: 200 },
  heroOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 16,
  },
  heroItemTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  heroItemPrice: {
    color: "#4ade80",
    fontSize: 16,
    marginTop: 4,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  listContent: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    marginHorizontal: 6,
    overflow: "hidden",
    maxWidth: "48%",
  },
  thumbnail: {
    width: "100%",
    height: 150,
    backgroundColor: "#f5f5f5",
    resizeMode: "cover",
  },
  cardContent: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
    height: 38,
    letterSpacing: 0.3,
  },
  brand: {
    fontSize: 12,
    color: "#999",
    marginBottom: 8,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  price: {
    fontSize: 15,
    fontWeight: "800",
    color: "#007AFF",
    marginRight: 6,
    letterSpacing: 0.2,
  },
  originalPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  lowStockBadge: {
    fontSize: 10,
    color: "#fff",
    backgroundColor: "#ff3b30",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: "bold",
    overflow: "hidden",
  },
  ratingBadge: {
    fontSize: 11,
    color: "#ff9500",
    fontWeight: "bold",
  },
  loginContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 16,
  },
  loginCard: {
    backgroundColor: "#fff",
    padding: 32,
    borderRadius: 16,
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: 8,
    letterSpacing: 0.4,
  },
  loginSubtitle: {
    fontSize: 15,
    color: "#777",
    marginBottom: 32,
    fontWeight: "500",
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    width: "100%",
    justifyContent: "center",
  },
  googleIconContainer: {
    marginRight: 12,
  },
  googleIcon: {},
  googleButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
