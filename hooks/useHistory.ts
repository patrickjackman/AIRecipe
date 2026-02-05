import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NutritionData, SavedAnalysis } from "../types/nutrition";

const STORAGE_KEY = "airecipe_history";

export function useHistory() {
  const [history, setHistory] = useState<SavedAnalysis[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        setHistory(JSON.parse(raw));
      }
    } catch (e) {
      console.error("Failed to load history:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (imageUri: string, data: NutritionData) => {
      const entry: SavedAnalysis = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        imageUri,
        data,
      };
      const updated = [entry, ...history];
      setHistory(updated);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return entry;
    },
    [history]
  );

  const remove = useCallback(
    async (id: string) => {
      const updated = history.filter((item) => item.id !== id);
      setHistory(updated);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    },
    [history]
  );

  return { history, loading, save, remove, reload: load };
}
