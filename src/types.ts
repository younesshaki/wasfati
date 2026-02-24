export interface Ingredient {
  nom: string;
  quantite: string;
}

export interface Recipe {
  id: number;
  titre: string;
  description: string;
  tempsMinute: number;
  imgLink: string;
  ingredients: Ingredient[];
  categorie: string;
}

export interface Data {
  content: Recipe[];
}
