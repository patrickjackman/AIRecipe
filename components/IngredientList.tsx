import { StyleSheet, Text, View } from "react-native";
import { Ingredient } from "../types/nutrition";

interface IngredientListProps {
  ingredients: Ingredient[];
}

export default function IngredientList({ ingredients }: IngredientListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ingredients</Text>
      {ingredients.map((item, index) => (
        <View key={index} style={styles.row}>
          <View style={styles.nameCol}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.quantity}>{item.quantity}</Text>
          </View>
          <Text style={styles.calories}>{item.calories} cal</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    color: "#1a1a2e",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e0e0e0",
  },
  nameCol: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    color: "#333",
  },
  quantity: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
  calories: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e07a2f",
  },
});
