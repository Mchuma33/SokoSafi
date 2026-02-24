import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CropType, MarketName, SellScoreResult } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const generateSellScore = async (
  crop: CropType,
  market: MarketName,
  currentPrice: number,
  weatherCondition: string,
  isRainy: boolean
): Promise<SellScoreResult> => {
  if (!apiKey) {
    // Fallback if no API key is present
    return {
      score: 75,
      status: "HOLD",
      reason: "API Key missing. Using fallback logic: Market conditions look stable but verify local transport costs.",
      recommendation: "Check local buyers before transporting."
    };
  }

  const prompt = `
    Act as a Kenyan Agricultural Economist expert for SokoSafi.
    Analyze the sell opportunity for:
    Crop: ${crop}
    Market: ${market}
    Current Price: KES ${currentPrice}
    Weather: ${weatherCondition} (Rainy: ${isRainy})
    
    Context:
    - If it is raining heavily, transport is hard and spoilage is high (bad for tomatoes, good for future supply price).
    - If price is high, score is high.
    
    Provide a JSON response with:
    - score: integer 0-100
    - status: string (STRONG SELL, HOLD, WEAK SELL)
    - reason: string (short explanation max 1 sentence)
    - recommendation: string (actionable advice max 1 sentence)
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      score: { type: Type.INTEGER },
      status: { type: Type.STRING },
      reason: { type: Type.STRING },
      recommendation: { type: Type.STRING },
    },
    required: ["score", "status", "reason", "recommendation"],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as SellScoreResult;
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Gemini Sell Score Error:", error);
    return {
      score: 50,
      status: "HOLD",
      reason: "AI Analysis unavailable due to connection.",
      recommendation: "Rely on historical trends."
    };
  }
};
