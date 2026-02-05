export interface NutrientInfo {
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
  fiber: number; // grams
  sugar: number; // grams
  sodium: number; // mg
}

export interface Ingredient {
  name: string;
  quantity: string;
  calories: number;
}

export interface NutritionData {
  recipeName: string;
  servings: number;
  ingredients: Ingredient[];
  perServing: NutrientInfo;
  total: NutrientInfo;
}

export interface SavedAnalysis {
  id: string;
  date: string;
  imageUri: string;
  data: NutritionData;
}
