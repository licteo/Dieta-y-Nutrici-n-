export interface Meal3x1 {
  type: 'Desayuno' | 'Almuerzo' | 'Cena';
  title: string;
  description: string;
  typeA: string[];
  typeE: string[];
}

export interface Day3x1Plan {
  dayNumber: number;
  dayName: string;
  breakfast: Meal3x1;
  lunch: Meal3x1;
  dinner: Meal3x1;
}

export interface FoodItem {
  id: string;
  name: string;
  category: 'A' | 'E';
  type: 'proteina' | 'vegetal' | 'marisco' | 'fruta' | 'carbohidrato' | 'procesado' | 'bebida' | 'fruto_seco';
  description: string;
}

export const FRANK_SUAREZ_BIO = {
  name: "Frank Suárez",
  title: "Especialista en Metabolismo y Salud • Creador de Metabolismo TV y UNIMETAB",
  subtitle: "La Universidad Del Metabolismo",
  summary: `Frank Suárez, creador del renombrado canal de YouTube Metabolismo Tv y de la universidad UNIMETAB (La Universidad Del Metabolismo), fue uno de los más revolucionarios en el tema de salud, eliminar la obesidad y cuidar el metabolismo. Desde su infancia sufrió de obesidad y probó numerosas dietas fallidas, hasta que investigó profundamente el metabolismo humano y creó el famoso MÉTODO 3X1.`,
  benefits: [
    "Controla problemas de diabetes y obesidad",
    "Tranquiliza el sistema nervioso excitado",
    "Equilibra el sistema hormonal y frena el envejecimiento prematuro",
    "Adelgaza de forma sostenible (hasta 1.5 kg por semana sin pasar hambre)",
    "Reduce el almacenamiento de grasa corporal sin eliminar ningún grupo de alimentos"
  ]
};

export const ALIMENTOS_TIPO_A: FoodItem[] = [
  { id: 'a1', name: 'Pechuga de Pollo', category: 'A', type: 'proteina', description: 'Proteína magra excelente de baja respuesta insulínica.' },
  { id: 'a2', name: 'Filete de Pescado', category: 'A', type: 'proteina', description: 'Rico en proteínas de fácil digestión y omega-3.' },
  { id: 'a3', name: 'Salmón Fresco', category: 'A', type: 'proteina', description: 'Grasas saludables y proteína de alto valor biológico.' },
  { id: 'a4', name: 'Huevos Orgánicos', category: 'A', type: 'proteina', description: 'Nutriente completo rico en colina, luteína y proteínas.' },
  { id: 'a5', name: 'Carne Magra de Res', category: 'A', type: 'proteina', description: 'Aporta hierro hemo, zinc y vitaminas B.' },
  { id: 'a6', name: 'Gambas / Camarones', category: 'A', type: 'marisco', description: 'Marisco alto en proteína y bajo en calorías.' },
  { id: 'a7', name: 'Atún en Agua', category: 'A', type: 'proteina', description: 'Proteína práctica para ensaladas y cenas ligeras.' },
  { id: 'a8', name: 'Queso Fresco / Blanco', category: 'A', type: 'proteina', description: 'Aporta calcio y proteína de baja carga insulínica.' },
  { id: 'a9', name: 'Brócoli al Vapor', category: 'A', type: 'vegetal', description: 'Rico en sulforafano, fibra y antioxidantes.' },
  { id: 'a10', name: 'Espinacas / Rúcula', category: 'A', type: 'vegetal', description: 'Hojas verdes ricas en magnesio, clorofila y potasio.' },
  { id: 'a11', name: 'Aguacate Hass', category: 'A', type: 'vegetal', description: 'Grasas monoinsaturadas de alta saciedad.' },
  { id: 'a12', name: 'Coliflor / Puré', category: 'A', type: 'vegetal', description: 'Sustituto bajo en carbohidratos perfecto para purés o arroz.' },
  { id: 'a13', name: 'Champiñones', category: 'A', type: 'vegetal', description: 'Hongo cargado de minerales y fibra soluble.' },
  { id: 'a14', name: 'Fresas Frescas', category: 'A', type: 'fruta', description: 'Fruta de muy bajo índice glucémico y rica en Vitamina C.' },
  { id: 'a15', name: 'Manzana Verde', category: 'A', type: 'fruta', description: 'Aporta pectina y bajo nivel de glucosa.' },
  { id: 'a16', name: 'Almendras y Nueces', category: 'A', type: 'fruto_seco', description: 'Grasas saludables que estabilizan la insulina.' },
];

export const ALIMENTOS_TIPO_E: FoodItem[] = [
  { id: 'e1', name: 'Arroz Blanco / Integral', category: 'E', type: 'carbohidrato', description: 'Produce pico de glucosa e insulina. Limitar a 1/4 de plato.' },
  { id: 'e2', name: 'Pan / Torradas / Waffles', category: 'E', type: 'carbohidrato', description: 'Alto contenido de almidón y gluten procesado.' },
  { id: 'e3', name: 'Patatas / Papas / Fritas', category: 'E', type: 'carbohidrato', description: 'Almidón rápido que activa almacenamiento de grasa si se excede.' },
  { id: 'e4', name: 'Yuca al Ajillo', category: 'E', type: 'carbohidrato', description: 'Tuberculo delicioso pero denso en carbohidratos.' },
  { id: 'e5', name: 'Batata / Camote', category: 'E', type: 'carbohidrato', description: 'Carbohidrato complejo con fibra, pero debe moderarse a 1/4.' },
  { id: 'e6', name: 'Maíz / Tortillas de Maíz', category: 'E', type: 'carbohidrato', description: 'Contiene glucosa y fructosa de rápida absorción.' },
  { id: 'e7', name: 'Lentejas / Granos', category: 'E', type: 'carbohidrato', description: 'Aportan proteína vegetal pero también carbohidratos.' },
  { id: 'e8', name: 'Quinoa', category: 'E', type: 'carbohidrato', description: 'Pseudograno nutritivo que debe contarse como carbohidrato E.' },
  { id: 'e9', name: 'Azúcar / Miel / Jarabes', category: 'E', type: 'procesado', description: 'Disparador directo de insulina. Usar edulcorantes permitidos.' },
  { id: 'e10', name: 'Refrescos / Jugos Dulces', category: 'E', type: 'bebida', description: 'Glucosa líquida que frena la quema de grasa inmediatamente.' },
];

export const MENU_SEMANAL_3X1: Day3x1Plan[] = [
  {
    dayNumber: 1,
    dayName: "Día 1",
    breakfast: {
      type: "Desayuno",
      title: "Waffles Nutritivos 3x1",
      description: "Waffles con harina de avena o almendras endulzado con edulcorante natural (Stevia o Eritritol).",
      typeA: ["Harina de Almendras", "Huevo", "Mantequilla / Aceite de Coco", "Edulcorante natural"],
      typeE: ["Porción pequeña de Harina de Avena"]
    },
    lunch: {
      type: "Almuerzo",
      title: "Tortilla de Patata Protegida con Ensalada",
      description: "¼ de tortilla de patata tradicional acompañada con ¼ de aguacate fresco y lechugas variadas.",
      typeA: ["Aguacate fresco", "Lechugas variadas", "Huevos de la tortilla", "Aceite de oliva"],
      typeE: ["¼ de Tortilla de Patata"]
    },
    dinner: {
      type: "Cena",
      title: "Tiras de Pescado al Limón con Batata al Horno",
      description: "Tiras de pescado magro al limón con ½ batata en tiras con especias al horno.",
      typeA: ["Tiras de Pescado al Limón", "Ensalada verde o brócoli (opcional)", "Especias naturales"],
      typeE: ["½ Batata en tiras al horno"]
    }
  },
  {
    dayNumber: 2,
    dayName: "Día 2",
    breakfast: {
      type: "Desayuno",
      title: "Plato de Huevos a la Plancha y Tocino",
      description: "Huevo a la plancha con ¼ de aguacate, rúcula fresca, tocino crujiente y queso fresco.",
      typeA: ["Huevo a la plancha", "¼ de Aguacate", "Rúcula", "Tocino", "Queso fresco"],
      typeE: ["Ninguno (Desayuno 100% Tipo A para máxima quema de grasa)"]
    },
    lunch: {
      type: "Almuerzo",
      title: "Pechuga de Pollo con Yuca al Ajillo",
      description: "Yuca al ajillo con pechuga de pollo a la plancha y ensalada de aguacate y cebolla morada.",
      typeA: ["Pechuga de pollo a la plancha", "Ensalada de aguacate", "Cebolla morada", "Ajo y aceite de oliva"],
      typeE: ["Porción de Yuca al ajillo (1/4 del plato)"]
    },
    dinner: {
      type: "Cena",
      title: "Ensalada Proteica con Atún y Batido Verde",
      description: "Ensalada de verduras frescas con atún y 1 batido verde/frutas moderadas.",
      typeA: ["Atún en agua/aceite de oliva", "Verduras variadas (pepino, apio, lechuga)", "Batido de verduras verde"],
      typeE: ["Batido con pequeña porción de fruta"]
    }
  },
  {
    dayNumber: 3,
    dayName: "Día 3",
    breakfast: {
      type: "Desayuno",
      title: "Batido de Fresas Antioxidante",
      description: "Batido de fresas frescas con leche vegetal (almendras/coco sin azúcar) o desnatada.",
      typeA: ["Fresas frescas (bajo IG)", "Leche de almendras / coco sin azúcar", "Proteína de suero / colágeno (opcional)"],
      typeE: ["Leche desnatada (si se usa leche animal por su lactosa)"]
    },
    lunch: {
      type: "Almuerzo",
      title: "Arroz con Gambas y Vegetales 3x1",
      description: "1 ½ taza de arroz con gambas, tomate, maíz, pimiento y especias aromáticas.",
      typeA: ["Gambas frescas", "Tomate fresco", "Pimiento dulce", "Especias y ajo"],
      typeE: ["1 ½ taza de Arroz con Maíz (1/4 de la porción total)"]
    },
    dinner: {
      type: "Cena",
      title: "Pollo a la Hamburguesa con Ensalada Fresca",
      description: "Pollo a la hamburguesa (sin pan o con lechuga) servido con abundante ensalada variada.",
      typeA: ["Hamburguesa de Pollo casera", "Queso derretido", "Ensalada variada", "Tomate y pepino"],
      typeE: ["Ninguno o 1 rodaja pequeña de pan integral si se desea"]
    }
  },
  {
    dayNumber: 4,
    dayName: "Día 4",
    breakfast: {
      type: "Desayuno",
      title: "Ensalada Matutina Proteica de Pollo y Huevo",
      description: "Ensalada de lechuga con huevo duro, tomates maduros y pechuga de pollo hervida.",
      typeA: ["Pechuga de pollo hervida", "Huevo duro", "Lechuga fresca", "Tomates", "Aceite de oliva"],
      typeE: ["Ninguno (Desayuno keto/3x1 limpio)"]
    },
    lunch: {
      type: "Almuerzo",
      title: "Pollo al Romero con Patatas Asadas",
      description: "Pollo al romero con ensalada de verduras y al horno 2 patatas pequeñas con especias.",
      typeA: ["Pollo al romero horneado", "Ensalada verde de verduras", "Aceite de oliva y romero"],
      typeE: ["2 Patatas pequeñas con especias al horno"]
    },
    dinner: {
      type: "Cena",
      title: "Puré de Coliflor Ligero con Queso Fresco",
      description: "Puré suave de coliflor con mantequilla baja en grasas y abundante queso fresco por encima.",
      typeA: ["Coliflor (excelente sustituto de patata)", "Queso fresco", "Mantequilla de pastoreo"],
      typeE: ["Ninguno"]
    }
  },
  {
    dayNumber: 5,
    dayName: "Día 5",
    breakfast: {
      type: "Desayuno",
      title: "Açaí Bowl Energético de Frutas Variadas",
      description: "Bowl de açaí natural con frutas variadas (fresas, arándanos) y semillas crujientes.",
      typeA: ["Açaí puro sin azúcar", "Fresas y arándanos", "Semillas de chía y almendras"],
      typeE: ["Porción pequeña de fruta dulce o banana"]
    },
    lunch: {
      type: "Almuerzo",
      title: "Pollo con Champiñones en Salsa de Queso",
      description: "Pechuga de pollo a la plancha con jugosos champiñones en salsa de queso casera.",
      typeA: ["Pechuga de pollo a la plancha", "Champiñones frescos", "Salsa de queso", "Ensalada de acompañamiento"],
      typeE: ["1 porción pequeña de carbohidrato a elección (ej. camote o arroz)"]
    },
    dinner: {
      type: "Cena",
      title: "Huevos Revueltos con Salmón Ahumado",
      description: "Huevos revueltos con queso, 1 filete de salmón ahumado y ensalada fresca.",
      typeA: ["Huevos revueltos", "Salmón ahumado", "Queso", "Ensalada fresca de hojas verdes"],
      typeE: ["Ninguno"]
    }
  },
  {
    dayNumber: 6,
    dayName: "Día 6",
    breakfast: {
      type: "Desayuno",
      title: "Tortilla de Champiñones y Café",
      description: "Tortilla de huevo con queso y champiñones más una taza de café recién colado.",
      typeA: ["Tortilla de huevo", "Queso madurado/fresco", "Champiñones salteados", "Café negro o con leche vegetal"],
      typeE: ["Ninguno"]
    },
    lunch: {
      type: "Almuerzo",
      title: "Potaje Tradicional de Lentejas con Verduras",
      description: "Potaje nutritivo de lentejas cocidas a fuego lento con abundantes verduras.",
      typeA: ["Zanahoria, cebolla, pimientos, ajo", "Verduras variadas y caldo casero"],
      typeE: ["Lentejas (grano con carbohidrato E moderado a 1/4 del plato)"]
    },
    dinner: {
      type: "Cena",
      title: "Brochetas de Pollo con Ensalada Variada",
      description: "Brochetas de pollo a la parrilla con pimientos y cebolla, servidas con ensalada variada.",
      typeA: ["Pechuga de pollo en brocheta", "Pimiento y cebolla asados", "Ensalada verde con vinagreta de oliva"],
      typeE: ["Ninguno"]
    }
  },
  {
    dayNumber: 7,
    dayName: "Día 7",
    breakfast: {
      type: "Desayuno",
      title: "Huevos Revueltos con Jamón, Tomate y Pan",
      description: "Huevos revueltos con jamón de pavo/cerdo y tomate fresco más 1 rodaja de pan integral.",
      typeA: ["Huevos revueltos", "Jamón magro", "Tomate fresco"],
      typeE: ["1 rodaja de Pan"]
    },
    lunch: {
      type: "Almuerzo",
      title: "Albóndigas de Pollo con Arroz Blanco y Brócoli",
      description: "Albóndigas de pollo en salsa de tomate casera con 1 taza de arroz blanco y 1 taza de brócoli hervido.",
      typeA: ["Albóndigas de pollo caseras", "Salsa de tomate natural", "1 taza de Brócoli hervido"],
      typeE: ["1 taza de Arroz blanco"]
    },
    dinner: {
      type: "Cena",
      title: "Aguacate Relleno de Ensalada y Quinoa",
      description: "1 aguacate entero relleno de ensalada fresca y porción ligera de quinoa.",
      typeA: ["1 Aguacate entero", "Ensalada fresca de pimiento, pepino y cilantro", "Zumo de limón"],
      typeE: ["Porción ligera de Quinoa"]
    }
  }
];

export const SUPLEMENTOS_FRANK = [
  {
    name: "Citrato de Magnesio (MagicMag)",
    icon: "Sparkles",
    benefit: "Relaja el sistema nervioso excitado, combate el insomnio, reduce el estreñimiento y la ansiedad por comer dulces.",
    dose: "1 cucharadita disuelta en agua tibia por las noches, aumentando progresivamente según tolerancia."
  },
  {
    name: "Citrato de Potasio (Kadsorb)",
    icon: "Droplet",
    benefit: "Combate la retención de líquidos, alcaliniza el cuerpo, contrarresta el exceso de sodio y ayuda a meter la glucosa a la célula.",
    dose: "2 a 3 cápsulas con cada comida principal según requerimiento."
  },
  {
    name: "Jugos Verdes de Vegetales",
    icon: "Apple",
    benefit: "Aporta nutrientes vivos, clorofila y minerales para calmar el sistema nervioso y desintoxicar el hígado.",
    dose: "1 a 2 extractos frescos al día (pepino, apio, espinaca, lechuga, jengibre, limón)."
  }
];
