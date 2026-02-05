import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { NutrientInfo } from "../types/nutrition";

interface NutritionCardProps {
  perServing: NutrientInfo;
  total: NutrientInfo;
  servings: number;
}

function NutrientRow({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <View style={styles.nutrientRow}>
      <Text style={styles.nutrientLabel}>{label}</Text>
      <Text style={styles.nutrientValue}>
        {Math.round(value)}{unit}
      </Text>
    </View>
  );
}

export default function NutritionCard({ perServing, total, servings }: NutritionCardProps) {
  const [showTotal, setShowTotal] = useState(false);
  const data = showTotal ? total : perServing;

  return (
    <View style={styles.card}>
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, !showTotal && styles.activeTab]}
          onPress={() => setShowTotal(false)}
        >
          <Text style={[styles.tabText, !showTotal && styles.activeTabText]}>
            Per Serving
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, showTotal && styles.activeTab]}
          onPress={() => setShowTotal(true)}
        >
          <Text style={[styles.tabText, showTotal && styles.activeTabText]}>
            Total ({servings} servings)
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.calorieHeader}>
        <Text style={styles.calorieValue}>{Math.round(data.calories)}</Text>
        <Text style={styles.calorieLabel}>Calories</Text>
      </View>

      <View style={styles.nutrients}>
        <NutrientRow label="Protein" value={data.protein} unit="g" />
        <NutrientRow label="Carbs" value={data.carbs} unit="g" />
        <NutrientRow label="Fat" value={data.fat} unit="g" />
        <NutrientRow label="Fiber" value={data.fiber} unit="g" />
        <NutrientRow label="Sugar" value={data.sugar} unit="g" />
        <NutrientRow label="Sodium" value={data.sodium} unit="mg" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    padding: 3,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 13,
    color: "#888",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#1a1a2e",
    fontWeight: "600",
  },
  calorieHeader: {
    alignItems: "center",
    marginBottom: 16,
  },
  calorieValue: {
    fontSize: 42,
    fontWeight: "800",
    color: "#e07a2f",
  },
  calorieLabel: {
    fontSize: 14,
    color: "#888",
    marginTop: 2,
  },
  nutrients: {
    gap: 4,
  },
  nutrientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  nutrientLabel: {
    fontSize: 15,
    color: "#555",
  },
  nutrientValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
});
