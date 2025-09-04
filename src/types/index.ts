export interface Product {
  id: string;
  name: string;
  nameAr: string;
  pricePerKilo: number;
  description: string;
  descriptionAr: string;
  image: string;
  category: string;
}

export interface SelectedProduct {
  product: Product;
  kilos: number;
  totalPrice: number;
}

export interface OrderSummary {
  selectedProducts: SelectedProduct[];
  totalAmount: number;
}
