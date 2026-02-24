export enum County {
  UasinGishu = "Uasin Gishu",
  Nakuru = "Nakuru",
  Kiambu = "Kiambu",
  Meru = "Meru",
  Nyeri = "Nyeri",
  Bungoma = "Bungoma",
  TransNzoia = "Trans Nzoia",
  Kirinyaga = "Kirinyaga",
  Machakos = "Machakos",
  Nairobi = "Nairobi",
  Mombasa = "Mombasa",
  Kisumu = "Kisumu"
}

export enum CropType {
  Maize = "Maize",
  Beans = "Beans",
  Tomatoes = "Tomatoes",
  Onions = "Onions",
  Potatoes = "Irish Potatoes",
  Cabbage = "Cabbage",
  Avocado = "Avocado",
  Tea = "Tea",
  Coffee = "Coffee",
  GreenGrams = "Green Grams (Ndengu)",
  Mangoes = "Mangoes"
}

export enum MarketName {
  Wakulima = "Nairobi - Wakulima",
  Muthurwa = "Nairobi - Muthurwa",
  Kongowea = "Mombasa - Kongowea",
  Kibuye = "Kisumu - Kibuye",
  Marikiti = "Nakuru - Marikiti",
  EldoretMain = "Eldoret Main Market",
  MeruMain = "Meru Market",
  NyeriMain = "Nyeri Market"
}

export interface MarketPrice {
  id: string;
  crop: CropType;
  market: MarketName;
  county: County;
  price: number; // KES
  unit: string; // e.g., "90kg Bag", "Crate", "Kg"
  grade: "Grade 1" | "Grade 2";
  changePercentage: number; // Daily change
  trend: "up" | "down" | "stable";
  supplyLevel: "High" | "Medium" | "Low";
  lastUpdated: string;
}

export interface WeatherForecast {
  county: County;
  temp: number;
  condition: string;
  rainProbability: number;
  alert?: string;
}

export interface SellScoreResult {
  score: number; // 0-100
  status: "STRONG SELL" | "HOLD" | "WEAK SELL";
  reason: string;
  recommendation: string;
}

export interface TransportOption {
  type: "Motorbike" | "Pickup" | "3-Ton Lorry" | "7-Ton Lorry";
  baseRatePerKm: number; // KES
  capacityKg: number;
}
