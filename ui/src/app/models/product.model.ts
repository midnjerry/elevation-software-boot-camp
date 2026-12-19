export interface Product {
  id: number;
  name: string;
  description?: string; // '?' means this field is optional/nullable
  price: number;
  category?: string;
}