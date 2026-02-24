import { County, CropType, MarketName, MarketPrice, TransportOption, WeatherForecast } from './types';

export const COUNTIES = Object.values(County);
export const CROPS = Object.values(CropType);
export const MARKETS = Object.values(MarketName);

export const MOCK_PRICES: MarketPrice[] = [
  {
    id: "1",
    crop: CropType.Maize,
    market: MarketName.Wakulima,
    county: County.Nairobi,
    price: 4850,
    unit: "90kg Bag",
    grade: "Grade 1",
    changePercentage: 2.5,
    trend: "up",
    supplyLevel: "Medium",
    lastUpdated: new Date().toISOString()
  },
  {
    id: "2",
    crop: CropType.Maize,
    market: MarketName.EldoretMain,
    county: County.UasinGishu,
    price: 3900,
    unit: "90kg Bag",
    grade: "Grade 1",
    changePercentage: -1.2,
    trend: "down",
    supplyLevel: "High",
    lastUpdated: new Date().toISOString()
  },
  {
    id: "3",
    crop: CropType.Tomatoes,
    market: MarketName.Kongowea,
    county: County.Mombasa,
    price: 6500,
    unit: "60kg Crate",
    grade: "Grade 1",
    changePercentage: 5.0,
    trend: "up",
    supplyLevel: "Low",
    lastUpdated: new Date().toISOString()
  },
  {
    id: "4",
    crop: CropType.Potatoes,
    market: MarketName.Marikiti,
    county: County.Nakuru,
    price: 3200,
    unit: "50kg Bag",
    grade: "Grade 1",
    changePercentage: 0.5,
    trend: "stable",
    supplyLevel: "Medium",
    lastUpdated: new Date().toISOString()
  },
  {
    id: "5",
    crop: CropType.Avocado,
    market: MarketName.Wakulima,
    county: County.Nairobi,
    price: 85,
    unit: "Kg",
    grade: "Grade 1",
    changePercentage: 12.0,
    trend: "up",
    supplyLevel: "Low",
    lastUpdated: new Date().toISOString()
  },
  {
    id: "6",
    crop: CropType.GreenGrams,
    market: MarketName.Kibuye,
    county: County.Kisumu,
    price: 9200,
    unit: "90kg Bag",
    grade: "Grade 1",
    changePercentage: 1.5,
    trend: "up",
    supplyLevel: "Medium",
    lastUpdated: new Date().toISOString()
  }
];

export const MOCK_WEATHER: Record<County, WeatherForecast> = {
  [County.UasinGishu]: { county: County.UasinGishu, temp: 22, condition: "Cloudy", rainProbability: 30 },
  [County.Nakuru]: { county: County.Nakuru, temp: 24, condition: "Sunny", rainProbability: 10 },
  [County.Kiambu]: { county: County.Kiambu, temp: 21, condition: "Light Rain", rainProbability: 60, alert: "Potential evening showers" },
  [County.Meru]: { county: County.Meru, temp: 23, condition: "Partly Cloudy", rainProbability: 20 },
  [County.Nyeri]: { county: County.Nyeri, temp: 19, condition: "Rain", rainProbability: 80, alert: "Heavy rain advisory" },
  [County.Bungoma]: { county: County.Bungoma, temp: 26, condition: "Sunny", rainProbability: 5 },
  [County.TransNzoia]: { county: County.TransNzoia, temp: 23, condition: "Cloudy", rainProbability: 25 },
  [County.Kirinyaga]: { county: County.Kirinyaga, temp: 22, condition: "Heavy Rain", rainProbability: 90, alert: "Flood watch in low areas" },
  [County.Machakos]: { county: County.Machakos, temp: 28, condition: "Dry", rainProbability: 0 },
  [County.Nairobi]: { county: County.Nairobi, temp: 24, condition: "Partly Cloudy", rainProbability: 15 },
  [County.Mombasa]: { county: County.Mombasa, temp: 31, condition: "Humid", rainProbability: 10 },
  [County.Kisumu]: { county: County.Kisumu, temp: 29, condition: "Thunderstorms", rainProbability: 70 }
};

export const TRANSPORT_OPTIONS: TransportOption[] = [
  { type: "Motorbike", baseRatePerKm: 30, capacityKg: 150 },
  { type: "Pickup", baseRatePerKm: 80, capacityKg: 1000 },
  { type: "3-Ton Lorry", baseRatePerKm: 150, capacityKg: 3000 },
  { type: "7-Ton Lorry", baseRatePerKm: 250, capacityKg: 7000 },
];

export const FUEL_PRICE_DIESEL = 180; // KES per liter estimate
export const ROAD_FACTOR_RURAL = 1.2; // 20% extra for bad roads
