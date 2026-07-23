import { BodyElement, BodySystem, DayPlan } from "./types";

export const BODY_ELEMENTS: BodyElement[] = [
  // Órganos
  { id: 'corazon', name: 'Corazón', category: 'organo', description: 'Bomba muscular central que impulsa el flujo sanguíneo, suministrando oxígeno y nutrientes vitales a cada célula del organismo.' },
  { id: 'cerebro', name: 'Cerebro', category: 'organo', description: 'Centro de control del sistema nervioso central; procesa información sensorial, regula impulsos motores y coordina el pensamiento y las hormonas.' },
  { id: 'higado', name: 'Hígado', category: 'organo', description: 'Principal laboratorio químico del cuerpo; filtra toxinas, sintetiza proteínas plasmáticas y metaboliza macronutrientes.' },
  { id: 'rinones', name: 'Riñones', category: 'organo', description: 'Filtradores de la sangre; eliminan desechos metabólicos, equilibran los electrolitos corporales y regulan la presión arterial.' },
  { id: 'pulmones', name: 'Pulmones', category: 'organo', description: 'Órganos principales de la respiración donde ocurre el intercambio de gases (absorción de O2 y eliminación de CO2).' },
  { id: 'estomago', name: 'Estómago', category: 'organo', description: 'Saco muscular donde inicia la digestión ácida de proteínas y la emulsión de los alimentos mediante jugo gástrico.' },
  { id: 'intestino_delgado', name: 'Intestino Delgado', category: 'organo', description: 'Sitio principal de absorción de nutrientes y digestión enzimática; posee vellosidades de alta especificidad de transporte.' },
  { id: 'intestino_grueso', name: 'Intestino Grueso / Colon', category: 'organo', description: 'Lugar de reabsorción de agua y formación de heces; alberga la microbiota clave para la síntesis de Vitaminas K y B12.' },
  { id: 'pancreas', name: 'Páncreas', category: 'organo', description: 'Glándula mixta; produce enzimas digestivas críticas (exocrina) y hormonas como la insulina y el glucagón (endocrina).' },
  { id: 'bazo', name: 'Bazo', category: 'organo', description: 'Filtra la sangre de eritrocitos viejos y actúa como reservorio de plaquetas y linfocitos para la respuesta inmunitaria de defensa.' },
  { id: 'vesicula_biliar', name: 'Vesícula Biliar', category: 'organo', description: 'Almacena y concentra la bilis producida por el hígado, liberándola en respuesta a grasas para optimizar su emulsión.' },
  { id: 'vejiga', name: 'Vejiga', category: 'organo', description: 'Saco muscular elástico que almacena temporalmente la orina producida por los riñones antes de su excreción.' },
  { id: 'tiroides', name: 'Tiroides', category: 'organo', description: 'Glándula endocrina que secreta T3 y T4, regulando la tasa de consumo de oxígeno celular y el ritmo metabólico basal.' },
  { id: 'piel', name: 'Piel', category: 'organo', description: 'El órgano más grande del cuerpo; barrera física inmunológica, regulador térmico y sitio de síntesis de Vitamina D.' },
  { id: 'ojos', name: 'Ojos / Retina', category: 'organo', description: 'Estructuras fotorreceptoras de alta precisión que convierten la luz en señales neuronales procesadas por la corteza visual.' },
  { id: 'huesos', name: 'Huesos', category: 'organo', description: 'Matriz de calcio y colágeno; brinda soporte estructural, protege órganos vitales y produce células sanguíneas (hematopoyesis).' },
  { id: 'musculos', name: 'Músculos', category: 'organo', description: 'Tejido contráctil efector; permite el movimiento, estabiliza la postura corporal y es clave para el metabolismo de la glucosa.' },
  { id: 'vasos_sanguineos', name: 'Vasos Sanguíneos', category: 'organo', description: 'Red vascular que mantiene la presión del sistema circulatorio y la perfusión capilar profunda en todos los tejidos.' },

  // Funciones
  { id: 'calor_corporal', name: 'Calor Corporal / Termogénesis', category: 'funcion', description: 'Capacidad del metabolismo celular de generar energía térmica para mantener la temperatura óptima (36.5°C).' },
  { id: 'frio_corporal', name: 'Frío Corporal / Enfriamiento', category: 'funcion', description: 'Mecanismos de disipación de calor corporal, sudoración y enfriamiento, que previenen la desnaturalización de proteínas.' },
  { id: 'digestion', name: 'Digestión / Metabolismo', category: 'funcion', description: 'Desglose mecánico y químico de los nutrientes para su correcta asimilación y transformación en energía celular (ATP).' },
  { id: 'sistema_inmunitario', name: 'Sistema Inmunitario', category: 'funcion', description: 'Complejo sistema celular de defensa (linfocitos, macrófagos) que identifica y neutraliza patógenos exógenos.' },
  { id: 'circulacion_sanguinea', name: 'Circulación Sanguínea', category: 'funcion', description: 'Mantenimiento del flujo hidrodinámico que transporta nutrientes, hormonas e inmunoglobulinas por todo el cuerpo.' },

  // Reguladores
  { id: 'agua', name: 'Agua / Hidratación', category: 'regulador', description: 'Disolvente universal biológico; mantiene el volumen plasmático, lubrica articulaciones y regula la osmolaridad.' },
  { id: 'sal', name: 'Sal / Electrólitos', category: 'regulador', description: 'Reguladores del potencial osmótico y de la transmisión de impulsos nerviosos en membranas celulares (bomba sodio-potasio).' },
  { id: 'aceite', name: 'Aceite / Lípidos Esenciales', category: 'regulador', description: 'Sustrato para membranas celulares, síntesis de hormonas esteroideas y vehículo de transporte para vitaminas liposolubles.' }
];

export const BODY_SYSTEMS: BodySystem[] = [
  {
    id: 'cardiocirculatorio',
    name: 'Sistema Cardio-Circulatorio y Térmico',
    description: 'Encargado de la bomba cardíaca, el transporte de oxígeno y el equilibrio térmico mediante la homeostasis electrolítica.',
    elements: ['corazon', 'vasos_sanguineos', 'circulacion_sanguinea', 'calor_corporal', 'sal'],
    colorTheme: 'red',
    nutrients: [
      { name: 'Licopeno', type: 'fitonutriente', source: 'Tomates maduros, sandía, pomelo rojo', benefits: 'Potente antioxidante que protege el endotelio vascular y reduce el riesgo coronario.' },
      { name: 'Potasio', type: 'mineral', source: 'Plátano, aguacate, remolacha', benefits: 'Regula la bomba de sodio-potasio celular, manteniendo una presión arterial estable.' },
      { name: 'Hierro Hemo y No Hemo', type: 'mineral', source: 'Espinacas, lentejas, carnes magras', benefits: 'Constituyente central de la hemoglobina para el correcto transporte de oxígeno molecular.' }
    ]
  },
  {
    id: 'digestivo',
    name: 'Sistema Digestivo y Metabólico',
    description: 'Procesa los nutrientes y regula la asimilación mediante enzimas y secreciones gástricas e intestinales.',
    elements: ['estomago', 'intestino_delgado', 'pancreas', 'bazo', 'digestion'],
    colorTheme: 'orange',
    nutrients: [
      { name: 'Beta-caroteno', type: 'fitonutriente', source: 'Zanahoria, calabaza, papaya', benefits: 'Precursor de la Vitamina A, esencial para la integridad y regeneración celular de las mucosas gástricas.' },
      { name: 'Enzimas Digestivas', type: 'otro', source: 'Papaya (papaina), piña (bromelina)', benefits: 'Catalizadores biológicos que facilitan la digestión y absorción de macronutrientes.' },
      { name: 'Magnesio', type: 'mineral', source: 'Semillas de calabaza, almendras', benefits: 'Co-factor en más de 300 reacciones metabólicas, incluyendo la síntesis de ATP y la motilidad intestinal.' }
    ]
  },
  {
    id: 'neuro_sensorial',
    name: 'Sistema Neuro-Somatico y Sensorial',
    description: 'Controla los impulsos nerviosos, las funciones cognitivas, la vista y el órgano protector de la piel.',
    elements: ['cerebro', 'tiroides', 'ojos', 'piel'],
    colorTheme: 'yellow',
    nutrients: [
      { name: 'Luteína y Zeaxantina', type: 'fitonutriente', source: 'Yema de huevo, maíz tierno, pimientos amarillos', benefits: 'Carotenoides que se acumulan en la mácula ocular, filtrando la luz azul nociva y protegiendo la agudeza visual.' },
      { name: 'Vitaminas del Complejo B', type: 'vitamina', source: 'Cereales integrales, levadura nutricional', benefits: 'Cruciales para el metabolismo de carbohidratos cerebrales y la regeneración de vainas de mielina.' },
      { name: 'Zinc', type: 'mineral', source: 'Semillas de calabaza, garbanzos, cacao', benefits: 'Mineral traza indispensable para la síntesis de neurotransmisores y la modulación de la plasticidad sináptica.' }
    ]
  },
  {
    id: 'depurativo',
    name: 'Sistema Depurativo y de Eliminación',
    description: 'Filtra metabolitos secundarios, gestiona toxinas y equilibra las grasas biliares.',
    elements: ['higado', 'vesicula_biliar', 'intestino_grueso', 'aceite'],
    colorTheme: 'green',
    nutrients: [
      { name: 'Clorofila', type: 'fitonutriente', source: 'Espinaca, acelga, espirulina', benefits: 'Quelante natural que ayuda a neutralizar metales pesados y promueve la oxigenación de tejidos.' },
      { name: 'Sulforafano', type: 'fitonutriente', source: 'Brócoli, col de bruselas, rúcula', benefits: 'Inductor clave de las enzimas hepáticas de fase II que neutralizan carcinógenos endógenos.' },
      { name: 'Ácido Fólico (Vitamina B9)', type: 'vitamina', source: 'Legumbres verdes, espárragos', benefits: 'Esencial para la síntesis del ADN celular y los procesos de metilación hepática de eliminación.' }
    ]
  },
  {
    id: 'estructural_inmune',
    name: 'Sistema Estructural y de Oxigenación',
    description: 'Da soporte óseo y muscular, protege contra agresores celulares y mantiene la inmunidad.',
    elements: ['pulmones', 'huesos', 'musculos', 'sistema_inmunitario'],
    colorTheme: 'blue',
    nutrients: [
      { name: 'Antocianinas', type: 'fitonutriente', source: 'Arándanos, moras, uva negra', benefits: 'Potentes flavonoides de color azul que reducen el estrés oxidativo e inhiben citoquinas inflamatorias en el sistema respiratorio.' },
      { name: 'Vitamina D3 y Calcio', type: 'vitamina', source: 'Huevo entero, setas expuestas al sol', benefits: 'Regulan la calcificación de la matriz ósea y mantienen la fuerza de contracción del sarcómero muscular.' },
      { name: 'Selenio', type: 'mineral', source: 'Nueces de Brasil, champiñones', benefits: 'Forma parte de las selenoproteínas, optimizando la capacidad bactericida y de neutralización inmunitaria.' }
    ]
  },
  {
    id: 'renal_fluidos',
    name: 'Sistema Renal y de Fluidos',
    description: 'Encargado del filtrado glomerular de toxinas solubles, balance hídrico y balance térmico de enfriamiento.',
    elements: ['rinones', 'vejiga', 'frio_corporal', 'agua'],
    colorTheme: 'white',
    nutrients: [
      { name: 'Alicina', type: 'fitonutriente', source: 'Ajo crudo, cebolla morada', benefits: 'Compuesto azufrado con propiedades antibióticas y vasodilatadoras; protege el parénquima renal.' },
      { name: 'Agua Biológica Intracelular', type: 'otro', source: 'Pepino, apio, calabacín', benefits: 'Agua estructurada natural de alimentos, rica en minerales hidratantes de fácil absorción por ósmosis celular.' },
      { name: 'Sílice', type: 'mineral', source: 'Avena, cola de caballo, pepinos', benefits: 'Promueve la resistencia del tejido conectivo de las vías urinarias y elasticidad de los capilares glomerulares.' }
    ]
  }
];

export const DAY_PLANS: DayPlan[] = [
  {
    day: 'Domingo',
    colorName: 'Rojo',
    colorHex: '#EF4444',
    bgClass: 'bg-red-50 dark:bg-red-950/20',
    textClass: 'text-red-700 dark:text-red-400',
    borderClass: 'border-red-200 dark:border-red-900/30',
    targetSystemIds: ['cardiocirculatorio'],
    keyNutrients: ['Licopeno', 'Potasio', 'Hierro No Hemo', 'Vitamina C'],
    recommendedFoods: ['Tomate maduro', 'Remolacha', 'Fresa', 'Sandía', 'Granada', 'Rábano'],
    menu: [
      {
        type: 'desayuno',
        name: 'Licuado Protector Endotelial',
        ingredients: ['1/2 taza de Remolacha cruda rallada', '1 taza de Fresas frescas', '1 cucharada de semillas de Chía', 'Agua de coco (sin azúcar)'],
        preparation: 'Hidratar las semillas de chía en agua de coco por 10 minutos. Licuar la remolacha, las fresas y la chía hidratada hasta lograr una emulsión homogénea.'
      },
      {
        type: 'almuerzo',
        name: 'Gazpacho Científico con Quinoa',
        ingredients: ['4 Tomates pera maduros', '1/2 Pimiento rojo', '1 diente de Ajo', '1/2 taza de Quinoa cocida', '1 cucharada de Aceite de oliva extra virgen (moderador)', 'Una pizca de sal marina (moderador)'],
        preparation: 'Procesar los tomates, el pimiento y el ajo con agua fría y el aceite de oliva. Colar si es necesario. Servir frío con la quinoa cocida en el centro como aporte de aminoácidos.'
      },
      {
        type: 'cena',
        name: 'Ensalada Rústica Rubí',
        ingredients: ['1 taza de Rúcula', '1/2 taza de Remolacha cocida al vapor en cubos', '1/4 taza de Granada en granos', 'Semillas de sésamo', 'Zumo de limón'],
        preparation: 'Disponer una base de rúcula limpia. Agregar los cubos de remolacha tibia y los granos de granada. Aderezar con limón y sésamo tostado para favorecer la absorción de hierro vegetal gracias a la vitamina C.'
      },
      {
        type: 'snack',
        name: 'Rodajas Hidratantes y Té de Hibisco',
        ingredients: ['1 taza de cubos de Sandía', '1 taza de infusión de Hibisco (Flor de Jamaica) fría'],
        preparation: 'Consumir la sandía fresca masticando bien para liberar la citrulina. Acompañar con la infusión de hibisco sin edulcorantes artificiales.'
      }
    ],
    moderators: {
      sugar: 'Proveniente en su totalidad de la fructosa de las fresas, sandía y granada. Sin azúcares añadidos.',
      salt: 'Sodio fisiológico natural presente en la remolacha y apio. Añadir máximo 1 g de sal marina refinada en el almuerzo.',
      oil: '1 cucharada de aceite de oliva en el gazpacho para vehiculizar el licopeno (liposoluble) y maximizar su biodisponibilidad.'
    }
  },
  {
    day: 'Lunes',
    colorName: 'Naranja',
    colorHex: '#F97316',
    bgClass: 'bg-orange-50 dark:bg-orange-950/20',
    textClass: 'text-orange-700 dark:text-orange-400',
    borderClass: 'border-orange-200 dark:border-orange-900/30',
    targetSystemIds: ['digestivo'],
    keyNutrients: ['Beta-carotenos', 'Vitamina A', 'Enzimas Activas', 'Magnesio'],
    recommendedFoods: ['Zanahoria', 'Calabaza (Zapallo)', 'Papaya', 'Camote (Batata dulce)', 'Naranja', 'Cúrcuma'],
    menu: [
      {
        type: 'desayuno',
        name: 'Tazón de Papaya con Enzimas Activas',
        ingredients: ['1 taza de Papaya picada', 'Semillas de calabaza activadas', 'Yogur de coco sin azúcar', 'Una pizca de cúrcuma rallada'],
        preparation: 'Cortar la papaya fresca en cubos para preservar la papaína intacta. Añadir el yogur de coco y decorar con semillas de calabaza (activadas en remojo previo por 8 horas para eliminar fitatos).'
      },
      {
        type: 'almuerzo',
        name: 'Crema Saciante de Calabaza y Jengibre',
        ingredients: ['1 taza de Calabaza al vapor', '1 trozo pequeño de Jengibre fresco', '1/2 Camote mediano horneado', 'Caldo de verduras casero', 'Semillas de cáñamo'],
        preparation: 'Hervir la calabaza y el camote con el jengibre. Licuar hasta obtener una crema untuosa. Servir caliente espolvoreando las semillas de cáñamo para el aporte proteico.'
      },
      {
        type: 'cena',
        name: 'Salteado Metabólico de Camote y Cúrcuma',
        ingredients: ['Camote en espirales o cubitos', 'Pimiento naranja en tiras', 'Tofu orgánico en cubos', 'Cúrcuma en polvo con pimienta negra', 'Pizca de aceite de coco virgen (moderador)'],
        preparation: 'Saltear el camote y el pimiento con el tofu. Sazonar con cúrcuma y una pizca de pimienta negra (la piperina multiplica la absorción de la curcumina hasta un 2000%).'
      },
      {
        type: 'snack',
        name: 'Zumo Integral de Zanahoria y Mandarina',
        ingredients: ['2 Zanahorias medianas procesadas', 'Zumo de 1 mandarina fresca', 'Unas hojas de menta'],
        preparation: 'Procesar la zanahoria idealmente en extractor para conservar nutrientes o licuar con agua y consumir con su pulpa. Mezclar con el zumo de mandarina y menta.'
      }
    ],
    moderators: {
      sugar: 'Fructosa compleja y almidones resistentes del camote y calabaza. Excelente índice glucémico gracias a la fibra natural.',
      salt: 'Sal marina de roca (máximo 1.5 g) para realzar el sabor de la calabaza sin saturar receptores renales.',
      oil: '1 cucharadita de aceite de coco virgen en la cena para activar los compuestos termogénicos de la cúrcuma.'
    }
  },
  {
    day: 'Martes',
    colorName: 'Amarillo',
    colorHex: '#EAB308',
    bgClass: 'bg-yellow-50 dark:bg-yellow-950/20',
    textClass: 'text-yellow-700 dark:text-yellow-400',
    borderClass: 'border-yellow-200 dark:border-yellow-900/30',
    targetSystemIds: ['neuro_sensorial'],
    keyNutrients: ['Luteína', 'Vitaminas Complejo B', 'Zinc', 'Yodo'],
    recommendedFoods: ['Limón', 'Piña', 'Maíz dulce silvestre', 'Pimiento amarillo', 'Jengibre', 'Garbanzos cocidos', 'Yema de huevo'],
    menu: [
      {
        type: 'desayuno',
        name: 'Infusión Alcalina y Tortilla Solar',
        ingredients: ['2 Huevos orgánicos (priorizar la yema rica en luteína)', 'Hojas de espinaca baby', 'Zumo de 1 limón en 1 vaso de agua tibia'],
        preparation: 'Tomar primero el agua tibia con limón en ayunas. Preparar una tortilla suave con los huevos y espinaca cuidando de no sobrecocer la yema para proteger los lípidos saludables.'
      },
      {
        type: 'almuerzo',
        name: 'Hummus Dorado con Pimientos Amarillos',
        ingredients: ['1 taza de Garbanzos cocidos', '1 cucharada de Tahini', '1/2 cucharadita de Cúrcuma en polvo', 'Zumo de limón', 'Bastones de pimiento amarillo fresco'],
        preparation: 'Procesar los garbanzos con tahini, zumo de limón, cúrcuma y una pizca de agua hasta que quede cremoso. Servir acompañado de los bastones de pimiento crudo.'
      },
      {
        type: 'cena',
        name: 'Pollo / Tempeh al Curry Limón',
        ingredients: ['Pechuga de pollo de pastoreo o Tempeh de soja', 'Zanahoria amarilla picada', 'Calabacín amarillo', 'Leche de coco ligera', 'Curry en polvo suave'],
        preparation: 'Cocinar la proteína elegida a la plancha. Agregar las verduras amarillas picadas y verter la leche de coco ligera con el curry. Cocinar a fuego lento por 10 minutos.'
      },
      {
        type: 'snack',
        name: 'Carpaccio de Piña y Jengibre',
        ingredients: ['3 rodajas finas de Piña natural', 'Jengibre fresco rallado', 'Semillas de sésamo amarillo'],
        preparation: 'Disponer las rodajas de piña, exprimir el jengibre rallado sobre ellas para liberar el jugo digestivo de gingerol y decorar con sésamo.'
      }
    ],
    moderators: {
      sugar: 'La bromelina de la piña ayuda a asimilar las proteínas del almuerzo. La fructosa se amortigua con la fibra de los garbanzos.',
      salt: 'Saborizado con curry y limón, reduciendo la necesidad de sal añadida a menos de 1 g al día.',
      oil: 'Tahini (pasta de sésamo) como fuente de grasas monoinsaturadas y calcio. Sin aceites refinados.'
    }
  },
  {
    day: 'Miércoles',
    colorName: 'Verde',
    colorHex: '#22C55E',
    bgClass: 'bg-green-50 dark:bg-green-950/20',
    textClass: 'text-green-700 dark:text-green-400',
    borderClass: 'border-green-200 dark:border-green-900/30',
    targetSystemIds: ['depurativo'],
    keyNutrients: ['Clorofila', 'Ácido Fólico', 'Vitamina K', 'Sulforafano', 'Fibra Prebiótica'],
    recommendedFoods: ['Brócoli', 'Espinaca', 'Aguacate', 'Manzana verde', 'Apio', 'Pepino', 'Alcachofa'],
    menu: [
      {
        type: 'desayuno',
        name: 'Zumo Verde Alcalinizante y Desintoxicante',
        ingredients: ['1 taza de Espinacas frescas', '4 tallos de Apio', '1/2 Pepino', '1/2 Manzana verde', 'Zumo de 1/2 limón'],
        preparation: 'Pasar todos los ingredientes por el extractor de zumo a bajas revoluciones (Cold Press) o licuar con un poco de agua purificada y colar para obtener el plasma de clorofila pura.'
      },
      {
        type: 'almuerzo',
        name: 'Ensalada Bio-Depurativa de Brócoli',
        ingredients: ['1 taza de ramilletes de Brócoli al vapor', '1/2 Aguacate en cubos', '1 taza de Canónigos o Rúcula', '1 cucharada de Aceite de oliva extra virgen (moderador)', 'Semillas de girasol tostadas'],
        preparation: 'Cocinar el brócoli al vapor por no más de 3-4 minutos para preservar la mirosinasa (enzima que activa el sulforafano). Mezclar con el aguacate, hojas verdes y aderezar.'
      },
      {
        type: 'cena',
        name: 'Alcachofas al Horno con Limón y Perejil',
        ingredients: ['4 Corazones de alcachofa partidos', 'Ajo picado', 'Perejil fresco picado', '1 cucharadita de Aceite de oliva', 'Pizca de sal marina'],
        preparation: 'Hornear los corazones de alcachofa con el ajo a 180°C por 20 minutos. Al retirar del horno, espolvorear perejil fresco abundante, el cual aporta vitamina C que mejora la absorción del hierro.'
      },
      {
        type: 'snack',
        name: 'Manzana Verde y Nueces',
        ingredients: ['1 Manzana verde ácida mediana', '4 Nueces pecanas'],
        preparation: 'Consumir la manzana con piel (bien lavada) para aprovechar la pectina (fibra soluble protectora del colon). Comer las nueces despacio.'
      }
    ],
    moderators: {
      sugar: 'Bajísimo en carbohidratos simples. La manzana verde aporta pectina que ralentiza la absorción de azúcares y apoya la microbiota.',
      salt: 'El apio aporta de forma natural un sabor ligeramente salado gracias a sus sales orgánicas de sodio. Sin sal añadida requerida hoy.',
      oil: '1/2 aguacate y 1 cucharada de aceite de oliva aportan grasas monoinsaturadas ideales para la vesícula biliar.'
    }
  },
  {
    day: 'Jueves',
    colorName: 'Azul',
    colorHex: '#3B82F6',
    bgClass: 'bg-blue-50 dark:bg-blue-950/20',
    textClass: 'text-blue-700 dark:text-blue-400',
    borderClass: 'border-blue-200 dark:border-blue-900/30',
    targetSystemIds: ['estructural_inmune'],
    keyNutrients: ['Antocianinas', 'Calcio', 'Vitamina D3', 'Selenio'],
    recommendedFoods: ['Arándanos', 'Moras', 'Uva azul/negra', 'Semillas de chía', 'Alga espirulina azul', 'Sardinas o Champiñones Portobello'],
    menu: [
      {
        type: 'desayuno',
        name: 'Budín Antioxidante de Chía y Moras',
        ingredients: ['3 cucharadas de Semillas de Chía', '1 taza de Leche de almendras sin azúcar', '1/2 taza de Arándanos azules frescos', '1 pizca de canela'],
        preparation: 'Mezclar la chía con la leche de almendras y dejar reposar en el refrigerador toda la noche. Al servir, decorar con los arándanos azules y espolvorear canela.'
      },
      {
        type: 'almuerzo',
        name: 'Champiñones Portobello con Lentejas',
        ingredients: ['2 Champiñones Portobello grandes', '1/2 taza de Lentejas cocidas', 'Cebolla picada', 'Ajo picado', 'Hojas de salvia', 'Pizca de aceite de oliva (moderador)'],
        preparation: 'Limpiar los champiñones y retirar el tallo. Saltear la cebolla, el ajo y las lentejas. Rellenar los champiñones y hornear a 180°C durante 15 minutos.'
      },
      {
        type: 'cena',
        name: 'Ensalada Marina Antioxidante',
        ingredients: ['Sardinas frescas a la plancha (ricas en calcio, vitamina D y omega-3) o Tempeh marinado', 'Hojas de endibia', 'Uvas negras partidas por la mitad', 'Semillas de lino molidas'],
        preparation: 'Cocinar las sardinas a fuego medio. Servir sobre una cama de endibias con las uvas negras que aportan resveratrol protector celular.'
      },
      {
        type: 'snack',
        name: 'Batido Azul Nutritivo',
        ingredients: ['1 taza de agua o leche vegetal', '1/2 taza de moras', '1/2 cucharadita de extracto de Espirulina azul', '1 cucharada de proteína de guisante'],
        preparation: 'Licuar todos los ingredientes. La espirulina azul (ficocianina) es un extraordinario estimulador inmunológico y protector pulmonar.'
      }
    ],
    moderators: {
      sugar: 'Arándanos y moras de bajísimo índice glucémico. Aportan una cantidad mínima de carbohidratos simples.',
      salt: 'Las sardinas naturales aportan sodio fisiológico marino. Utilizar un toque mínimo de sal rosa del Himalaya (0.5 g) en las lentejas.',
      oil: '1 cucharadita de aceite de oliva para cocinar los Portobello. Grasas insaturadas de alta calidad.'
    }
  },
  {
    day: 'Viernes',
    colorName: 'Morado',
    colorHex: '#8B5CF6',
    bgClass: 'bg-purple-50 dark:bg-purple-950/20',
    textClass: 'text-purple-700 dark:text-purple-400',
    borderClass: 'border-purple-200 dark:border-purple-900/30',
    targetSystemIds: ['cardiocirculatorio', 'neuro_sensorial'], // regeneración capilar profunda
    keyNutrients: ['Resveratrol', 'Flavonoides', 'Vitamina E', 'Antioxidantes vasculares'],
    recommendedFoods: ['Col lombarda (Morada)', 'Berenjena', 'Uva morada', 'Higos frescos', 'Ciruela', 'Cebolla morada', 'Nueces'],
    menu: [
      {
        type: 'desayuno',
        name: 'Avena Nocturna con Ciruelas y Cacao',
        ingredients: ['1/3 taza de Copos de avena integral', '1 cucharada de Semillas de chía', '1 Ciruela morada picada', '1 cucharadita de Cacao puro desgrasado', '1 taza de agua o leche de avena sin azúcar'],
        preparation: 'Dejar remojar la avena y la chía en la leche vegetal toda la noche con el cacao. Servir por la mañana con trozos frescos de ciruela que aporta flavonoides protectores.'
      },
      {
        type: 'almuerzo',
        name: 'Berenjenas Rellenas con Quinoa y Nueces',
        ingredients: ['1 Berenjena mediana', '1/2 taza de Quinoa cocida', '1/4 taza de Cebolla morada', '4 Nueces picadas (fuente de Vitamina E y grasas omega-3)', 'Tomate triturado natural', 'Hierbas provenzales'],
        preparation: 'Asar la berenjena partida por la mitad a 200°C por 20 minutos. Retirar la pulpa y saltearla con cebolla, quinoa y tomate. Rellenar las berenjenas, espolvorear las nueces y hornear 5 minutos más.'
      },
      {
        type: 'cena',
        name: 'Ensalada Longevidad Morada',
        ingredients: ['1 taza de Col lombarda finamente picada', '1/2 taza de Zanahoria morada rallada', 'Bloque de Tofu o Pollo desmenuzado', 'Vinagre de sidra de manzana', '1 cucharadita de Aceite de oliva'],
        preparation: 'Masajear la col lombarda con el vinagre de manzana y una pizca de sal para romper las fibras y facilitar la digestión. Añadir la zanahoria rallada, la proteína y el aderezo.'
      },
      {
        type: 'snack',
        name: 'Higos Frescos con Almendras',
        ingredients: ['2 Higos morados maduros', '6 Almendras con piel'],
        preparation: 'Cortar los higos y consumir junto con las almendras, las cuales ralentizan la absorción del azúcar natural gracias a su contenido en grasas saludables y fibra.'
      }
    ],
    moderators: {
      sugar: 'Fructosa amortiguada con grasas saludables (nueces y almendras). Control óptimo de la respuesta insulínica.',
      salt: 'Aderezado con hierbas provenzales y vinagre de manzana, potenciando los sabores y limitando la sal a 1 g en el almuerzo.',
      oil: 'El aceite de oliva y el de las nueces aportan la Vitamina E necesaria para proteger los lípidos de las membranas neuronales.'
    }
  },
  {
    day: 'Sábado',
    colorName: 'Blanco',
    colorHex: '#94A3B8', // Usando slate para representar visualmente el blanco con legibilidad
    bgClass: 'bg-slate-50 dark:bg-slate-950/20',
    textClass: 'text-slate-700 dark:text-slate-400',
    borderClass: 'border-slate-200 dark:border-slate-900/30',
    targetSystemIds: ['renal_fluidos'],
    keyNutrients: ['Alicina', 'Potasio', 'Sílice', 'Agua Estructurada'],
    recommendedFoods: ['Ajo crudo', 'Cebolla blanca', 'Coliflor', 'Champiñón blanco', 'Pera', 'Nabo', 'Almendras sin piel'],
    menu: [
      {
        type: 'desayuno',
        name: 'Batido de Almendras, Pera y Cardamomo',
        ingredients: ['10 Almendras crudas peladas', '1 Pera blanca madura pelada', '1 taza de agua mineral pura', 'Una pizca de vainilla y cardamomo en polvo'],
        preparation: 'Licuar las almendras remojadas (peladas para evitar fitatos e irritaciones intestinales) con la pera picada, el agua y las especias. Súper hidratante y rico en potasio.'
      },
      {
        type: 'almuerzo',
        name: 'Arroz de Coliflor Glomérulo-Protector',
        ingredients: ['1 taza de Coliflor rallada (textura arroz)', '1 diente de Ajo crudo picado (rico en alicina activa)', '1/2 taza de Champiñones picados', '1/2 taza de Nabo en cubitos', 'Pizca de perejil picado', '1 cucharadita de Aceite de oliva'],
        preparation: 'Saltear los champiñones y el nabo con el aceite. Agregar la coliflor rallada al final, cocinando solo por 2-3 minutos. Apagar el fuego e incorporar el ajo crudo picado y el perejil para mantener intacta la alicina.'
      },
      {
        type: 'cena',
        name: 'Crema Purificante de Puerros y Cebolla',
        ingredients: ['2 Puerros (parte blanca)', '1 Cebolla blanca grande', '1 Patata blanca pequeña', 'Caldo depurativo vegetal de nabo y apio'],
        preparation: 'Hervir los puerros, la cebolla y la patata en el caldo depurativo. Licuar hasta obtener una crema suave. Tomar caliente; estimula la diuresis fisiológica suave.'
      },
      {
        type: 'snack',
        name: 'Rodajas de Coco Fresco',
        ingredients: ['1 trozo pequeño de pulpa de Coco fresco', 'Taza de agua tibia purificada'],
        preparation: 'Masticar el coco fresco, rico en electrolitos y ácidos grasos de cadena media beneficiosos para la barrera epitelial de la vejiga.'
      }
    ],
    moderators: {
      sugar: 'Contenido mínimo de azúcares solubles. La pera aporta fructosa de fácil digestión que no sobrecarga la filtración renal.',
      salt: 'Prácticamente libre de sodio añadido para favorecer la descarga del glomérulo renal. Uso máximo de 0.5 g de sal en todo el día.',
      oil: 'Uso mínimo de aceite de oliva (1 cucharadita). Se prefiere la grasa del coco y la almendra que estimula de forma natural el metabolismo hídrico.'
    }
  }
];
