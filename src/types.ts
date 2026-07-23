export type ElementCategory = 'organo' | 'funcion' | 'regulador';

export interface BodyElement {
  id: string;
  name: string;
  category: ElementCategory;
  description: string;
}

export interface Nutrient {
  name: string;
  type: 'vitamina' | 'mineral' | 'fitonutriente' | 'otro';
  source: string;
  benefits: string;
}

export interface BodySystem {
  id: string;
  name: string;
  description: string;
  elements: string[]; // List of Element IDs
  nutrients: Nutrient[];
  colorTheme: string; // Tailwind class name or hex code representation
}

export interface Dish {
  type: 'desayuno' | 'almuerzo' | 'cena' | 'snack';
  name: string;
  ingredients: string[];
  preparation: string;
}

export interface DayPlan {
  day: 'Domingo' | 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
  colorName: string;
  colorHex: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  targetSystemIds: string[];
  keyNutrients: string[];
  recommendedFoods: string[];
  menu: Dish[];
  moderators: {
    sugar: string;
    salt: string;
    oil: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
