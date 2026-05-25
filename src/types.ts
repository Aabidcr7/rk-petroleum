export type PageId = 'home' | 'about' | 'products' | 'services' | 'logistics' | 'contact';

export interface PriceIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  unit: string;
  originalPrice: number; // For reset simulation
}

export interface SpecificationDetail {
  property: string;
  unit: string;
  testMethod: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'petroleum' | 'base-oils' | 'solvents' | 'bitumen';
  shortDesc: string;
  longDesc: string;
  applications: string[];
  specs?: SpecificationDetail[];
  packaging: string[];
}

export interface UAETerminal {
  name: string;
  location: string;
  capacity: string;
  tankTtypes: string;
  features: string[];
}

export interface QuoteRequest {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  productCategory: string;
  specificProduct: string;
  quantity: number; // in Metric Tons
  incoterm: 'FOB' | 'CIF' | 'CFR' | 'DDP' | 'Ex-Works';
  dischargePort: string;
  packagingPreference: string;
  additionalDetails: string;
}

export interface LogisticsEstimateResult {
  productType: string;
  quantity: number;
  packaging: string;
  origin: string;
  destination: string;
  shippingDistanceNm: number;
  transitTimeDays: number;
  freightCostRange: { min: number; max: number };
  carbonFootprintMt: number;
  insuranceCost: number;
  handlingLoadingCost: number;
  totalCostRange: { min: number; max: number };
}
