export interface Product {
  id: number;
  name: string;
  category: string;
  maker: string;
  origin: string;
  janCode: string;
  price: number;
  cost: number;
  stock: number;
  weight: number;
  rating: number;
  warehouse: string;
  releaseDate: Date;
  lastUpdated: Date;
  discontinued: boolean;
}
