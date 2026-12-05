export interface ExtraItem {
  id: string;
  name: string;
  price: number | string;
  quantity: number | string;
}

export interface QuoteInput {
  hours: number | string;
  minutes: number | string;
  filamentCost: number | string;
  realprice: number | string;
  pieces: number | string;
  unidPrice: number | string;
  extras: ExtraItem[];
}

export interface QuoteCalculation {
  totalTimeInHours: number;
  machineCost: number;
  materialCostAdjusted: number;
  totalExtras: number;
  baseCost: number;
  priceTier1: number;
  priceTier2: number;
  revenue: number;
  unidCost: number;
  unidRevenue: number;
}

export interface SavedQuote {
  id: string;
  date: string;
  productName: string;
  details: QuoteInput;
  results: QuoteCalculation;
}