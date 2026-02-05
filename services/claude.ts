import { ANTHROPIC_API_KEY, CLAUDE_MODEL, CLAUDE_API_URL } from "../constants/config";
import { NutritionData } from "../types/nutrition";

const SYSTEM_PROMPT = `You are a nutrition analysis expert. Analyze the recipe shown in this image and return ONLY valid JSON (no markdown, no code fences) with the following structure:

{
  "recipeName": "Name of the recipe",
  "servings": <number of servings>,
  "ingredients": [
    { "name": "ingredient name", "quantity": "amount with unit", "calories": <number> }
  ],
  "perServing": {
    "calories": <number>,
    "protein": <number in grams>,
    "carbs": <number in grams>,
    "fat": <number in grams>,
    "fiber": <number in grams>,
    "sugar": <number in grams>,
    "sodium": <number in mg>
  },
  "total": {
    "calories": <number>,
    "protein": <number in grams>,
    "carbs": <number in grams>,
    "fat": <number in grams>,
    "fiber": <number in grams>,
    "sugar": <number in grams>,
    "sodium": <number in mg>
  }
}

Rules:
- If quantities are not specified, estimate reasonable amounts
- If you cannot identify a recipe, return JSON with recipeName set to "Unknown" and reasonable defaults
- All numeric values should be numbers, not strings
- Ensure total = perServing * servings
- Be as accurate as possible with nutritional estimates`;

export async function analyzeRecipe(
  base64Image: string,
  mediaType: "image/jpeg" | "image/png" | "image/webp" | "image/gif" = "image/jpeg"
): Promise<NutritionData> {
  if (ANTHROPIC_API_KEY === "YOUR_API_KEY_HERE") {
    throw new Error(
      "Please set your Anthropic API key in constants/config.ts"
    );
  }

  const response = await fetch(CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data: base64Image,
              },
            },
            {
              type: "text",
              text: "Analyze this recipe image and provide the nutritional breakdown as JSON.",
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Claude API error (${response.status}): ${errorBody}`);
  }

  const result = await response.json();

  const textBlock = result.content?.find(
    (block: { type: string }) => block.type === "text"
  );
  if (!textBlock) {
    throw new Error("No text response from Claude");
  }

  const jsonText = textBlock.text.trim();
  try {
    const data: NutritionData = JSON.parse(jsonText);
    return data;
  } catch {
    // Try to extract JSON from the response if it contains extra text
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse nutrition data from Claude's response");
  }
}
