import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { analyzeRecipe } from "../services/claude";
import { NutritionData } from "../types/nutrition";
import { useHistory } from "../hooks/useHistory";
import ImagePreview from "../components/ImagePreview";
import NutritionCard from "../components/NutritionCard";
import IngredientList from "../components/IngredientList";

export default function AnalysisScreen() {
  const { imageUri, base64 } = useLocalSearchParams<{
    imageUri: string;
    base64: string;
  }>();
  const [data, setData] = useState<NutritionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const { save } = useHistory();

  useEffect(() => {
    if (!base64) return;

    let cancelled = false;
    (async () => {
      try {
        const result = await analyzeRecipe(base64);
        if (!cancelled) setData(result);
      } catch (e: unknown) {
        if (!cancelled) {
          const msg = e instanceof Error ? e.message : "Unknown error";
          setError(msg);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [base64]);

  const handleSave = async () => {
    if (!data || !imageUri) return;
    try {
      await save(imageUri, data);
      setSaved(true);
      Alert.alert("Saved", "Recipe analysis saved to history.");
    } catch {
      Alert.alert("Error", "Failed to save analysis.");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e07a2f" />
        <Text style={styles.loadingText}>Analyzing recipe...</Text>
        <Text style={styles.loadingSubtext}>
          Claude is identifying ingredients and calculating nutrition
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Analysis Failed</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.retryText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!data) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {imageUri && <ImagePreview uri={imageUri} />}

      <Text style={styles.recipeName}>{data.recipeName}</Text>
      <Text style={styles.servings}>{data.servings} servings</Text>

      <NutritionCard
        perServing={data.perServing}
        total={data.total}
        servings={data.servings}
      />

      <IngredientList ingredients={data.ingredients} />

      <TouchableOpacity
        style={[styles.saveButton, saved && styles.savedButton]}
        onPress={handleSave}
        disabled={saved}
      >
        <Text style={styles.saveButtonText}>
          {saved ? "Saved" : "Save to History"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8fa",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
    backgroundColor: "#f8f8fa",
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a2e",
    marginTop: 16,
  },
  loadingSubtext: {
    fontSize: 14,
    color: "#888",
    marginTop: 8,
    textAlign: "center",
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#d32f2f",
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#1a1a2e",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  recipeName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1a1a2e",
  },
  servings: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: "#e07a2f",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  savedButton: {
    backgroundColor: "#4caf50",
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
