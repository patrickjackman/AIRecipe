import { useCallback } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { useHistory } from "../hooks/useHistory";
import { SavedAnalysis } from "../types/nutrition";

export default function HistoryScreen() {
  const { history, loading, remove, reload } = useHistory();

  // Reload history every time the tab is focused
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const confirmDelete = (id: string) => {
    Alert.alert("Delete Analysis", "Remove this saved analysis?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => remove(id),
      },
    ]);
  };

  const renderItem = ({ item }: { item: SavedAnalysis }) => {
    const date = new Date(item.date);
    const formatted = date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          {item.imageUri ? (
            <Image
              source={{ uri: item.imageUri }}
              style={styles.thumbnail}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.thumbnail, styles.placeholderThumb]} />
          )}
          <View style={styles.cardInfo}>
            <Text style={styles.recipeName}>{item.data.recipeName}</Text>
            <Text style={styles.date}>{formatted}</Text>
            <Text style={styles.calories}>
              {Math.round(item.data.perServing.calories)} cal/serving
              {"  "}|{"  "}{item.data.servings} servings
            </Text>
          </View>
        </View>

        <View style={styles.macros}>
          <MacroPill label="Protein" value={`${Math.round(item.data.perServing.protein)}g`} />
          <MacroPill label="Carbs" value={`${Math.round(item.data.perServing.carbs)}g`} />
          <MacroPill label="Fat" value={`${Math.round(item.data.perServing.fat)}g`} />
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => confirmDelete(item.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={
          history.length === 0 ? styles.center : styles.list
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Saved Recipes</Text>
            <Text style={styles.emptyText}>
              Analyze a recipe and save it to see it here.
            </Text>
          </View>
        }
      />
    </View>
  );
}

function MacroPill({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillValue}>{value}</Text>
      <Text style={styles.pillLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8fa",
  },
  list: {
    padding: 16,
    gap: 12,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: "#888",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    gap: 12,
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 10,
  },
  placeholderThumb: {
    backgroundColor: "#e0e0e0",
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
  },
  recipeName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a2e",
  },
  date: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  calories: {
    fontSize: 13,
    color: "#e07a2f",
    fontWeight: "600",
    marginTop: 4,
  },
  macros: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },
  pill: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
  },
  pillValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
  },
  pillLabel: {
    fontSize: 11,
    color: "#888",
    marginTop: 1,
  },
  deleteButton: {
    marginTop: 10,
    alignSelf: "flex-end",
  },
  deleteText: {
    fontSize: 13,
    color: "#d32f2f",
    fontWeight: "600",
  },
});
