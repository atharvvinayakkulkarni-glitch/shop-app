import { useAuth } from "@/auth/AuthContext";
import { useCart } from "@/context/CartContext";
import { FontAwesome5 } from "@expo/vector-icons";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { history } = useCart();

  const mockAddress = "123 Jane Street, Dev City, Block no.3";
  const amountSpent = history.reduce((sum, order) => sum + order.total, 0);
  const formattedAmountSpent = `$${amountSpent.toFixed(2)}`;

  if (!user) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.placeholderText}>
          Please login to view profile.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <FontAwesome5 name="user-alt" size={40} color="#007AFF" />
          </View>
          <Text style={styles.name}>{user.displayName || "Unknown User"}</Text>
          <Text style={styles.email}>
            {"email" in user && user.email ? user.email : "Guest User"}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>User Details</Text>
          <View style={styles.card}>
            <Text style={styles.label}>Shipping Address</Text>
            <Text style={styles.value}>{mockAddress}</Text>

            <View style={styles.divider} />

            <Text style={styles.label}>Total Amount Spent</Text>
            <Text style={styles.value}>{formattedAmountSpent}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Previous Orders</Text>
          {history.length === 0 ? (
            <Text style={{ color: "#666" }}>You have no previous orders.</Text>
          ) : (
            history.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>
                    ORD-{order.id.toUpperCase()}
                  </Text>
                  <Text style={styles.orderStatus}>Completed</Text>
                </View>
                <Text style={styles.orderDate}>
                  {new Date(order.date).toLocaleDateString()}
                </Text>
                <Text style={styles.orderTotal}>
                  Total: ${order.total.toFixed(2)}
                </Text>
                <Text style={{ fontSize: 12, color: "#999", marginTop: 4 }}>
                  {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                </Text>
              </View>
            ))
          )}
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={async () => {
            await logout();
          }}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F2F2F7",
  },
  placeholderText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  header: {
    alignItems: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E5E5EA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1a1a1a",
    letterSpacing: 0.5,
  },
  email: {
    fontSize: 15,
    color: "#666",
    marginTop: 6,
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: 12,
    letterSpacing: 0.4,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    fontSize: 13,
    color: "#777",
    marginBottom: 4,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  value: {
    fontSize: 16,
    color: "#000",
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5EA",
    marginVertical: 12,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  orderStatus: {
    fontSize: 14,
    color: "#34C759",
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  orderDate: {
    fontSize: 13,
    color: "#666",
    marginBottom: 4,
    fontWeight: "500",
  },
  orderTotal: {
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  logoutButton: {
    margin: 16,
    backgroundColor: "#FF3B30",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
