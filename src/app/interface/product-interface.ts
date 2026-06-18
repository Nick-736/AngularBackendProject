export interface ProductInterface {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
  image: string;
  categoryId: number;
  vegetarian: boolean;
  nuts: boolean;
  spiciness:number;
}
