// harness: FeaturedProducts.vue and the recommendations snippet import
// `type { Product } from "../product"`, which no page ever shows.
export interface Product {
  id: string; // the recommendations snippet reads `product.id` and `product.name`
  name: string;
  price: number;
  imageUrl: string;
}
