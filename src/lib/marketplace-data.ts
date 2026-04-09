import type { CoffeeProduct, CoffeeCategory } from "@/types/marketplace";

export const COFFEE_CATEGORIES: {
  id: CoffeeCategory;
  label: string;
  emoji: string;
}[] = [
  { id: "all", label: "Todos", emoji: "grid" },
  { id: "espresso", label: "Espresso", emoji: "zap" },
  { id: "pour-over", label: "Pour Over", emoji: "droplets" },
  { id: "cold-brew", label: "Cold Brew", emoji: "snowflake" },
  { id: "latte", label: "Latte Art", emoji: "palette" },
  { id: "specialty", label: "Especialidad", emoji: "sparkles" },
  { id: "equipment", label: "Equipos", emoji: "settings" },
];

export const MOCK_PRODUCTS: CoffeeProduct[] = [
  {
    id: "prod-001",
    name: "Ethiopian Yirgacheffe",
    description:
      "Notas florales de jazmín y bergamota con un final cítrico brillante.",
    longDescription:
      "Cultivado a 1,900 metros de altitud en la región de Yirgacheffe, este café de proceso lavado ofrece una experiencia sensorial única. Sus notas de jazmín, bergamota y limón Meyer crean una taza excepcionalmente limpia y aromática. Ideal para métodos de filtrado que resaltan su complejidad.",
    price: 42000,
    imageUrl:
      "https://images.unsplash.com/photo-1447933601403-56dc2bf818a5?w=600&h=600&fit=crop",
    category: "pour-over",
    rating: 4.9,
    reviewCount: 127,
    tags: ["Origen único", "SCA 88", "Proceso lavado"],
    origin: "Etiopía",
    roastLevel: "claro",
    intensity: 3,
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-002",
    name: "Medellín Noir Espresso",
    description:
      "Blend oscuro con notas de chocolate amargo, nuez y caramelo tostado.",
    longDescription:
      "Nuestro blend insignia combina granos selectos de Antioquia y Huila, tostados a perfección para extraer sabores profundos de chocolate belga, nuez pecana y un dulce caramelo tostado. Diseñado especialmente para espresso, produce un crema dorado denso y persistente.",
    price: 38000,
    imageUrl:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=600&fit=crop",
    category: "espresso",
    rating: 4.8,
    reviewCount: 203,
    tags: ["Blend premium", "Crema dorado", "Tostado artesanal"],
    origin: "Colombia",
    roastLevel: "oscuro",
    intensity: 8,
    isFeatured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-003",
    name: "Kyoto Slow Drip",
    description:
      "Cold brew japonés de 18 horas con perfil suave y notas de cereza.",
    longDescription:
      "Inspirado en la tradición de Kyoto, este cold brew se prepara gota a gota durante 18 horas a temperatura controlada. El resultado es un café extraordinariamente suave con notas de cereza oscura, vainilla y un sutil toque de cacao. 67% menos ácido que el café caliente tradicional.",
    price: 28000,
    imageUrl:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop",
    category: "cold-brew",
    rating: 4.7,
    reviewCount: 89,
    tags: ["18 horas", "Baja acidez", "Edición limitada"],
    origin: "Japón / Colombia",
    roastLevel: "medio",
    intensity: 4,
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: "prod-004",
    name: "Sakura Rose Latte",
    description:
      "Latte artesanal con infusión de flor de cerezo y agua de rosas.",
    longDescription:
      "Una creación única que fusiona el espresso colombiano con una delicada infusión de pétalos de cerezo japonés y agua de rosas de Damasco. Servido con leche de avena texturizada y decorado con latte art floral. Una experiencia multisensorial que celebra la primavera.",
    price: 18000,
    imageUrl:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&h=600&fit=crop",
    category: "latte",
    rating: 4.6,
    reviewCount: 156,
    tags: ["Edición floral", "Latte art", "Leche de avena"],
    origin: "Colombia / Japón",
    roastLevel: "medio",
    intensity: 5,
    isFeatured: true,
    isNew: true,
    inStock: true,
  },
  {
    id: "prod-005",
    name: "Huila Geisha Reserve",
    description:
      "Micro-lote Geisha con notas de maracuyá tropical y miel de abejas.",
    longDescription:
      "Proveniente de una finca de 2,100 metros en el Huila, esta variedad Geisha es cosechada a mano y procesada con método honey extendido. Puntuación SCA de 92 puntos. Notas vibrantes de maracuyá, mandarina, miel de abejas y un final largo y sedoso que permanece en el paladar.",
    price: 85000,
    originalPrice: 95000,
    imageUrl:
      "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&h=600&fit=crop",
    category: "specialty",
    rating: 5.0,
    reviewCount: 34,
    tags: ["SCA 92", "Micro-lote", "Proceso honey"],
    origin: "Huila, Colombia",
    roastLevel: "claro",
    intensity: 4,
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-006",
    name: "Comandante C40 MK4",
    description:
      "Molino manual premium con fresas de acero de alto rendimiento.",
    longDescription:
      "El estándar dorado de los molinos manuales. Fabricado en Alemania con fresas de acero inoxidable de alta precisión que garantizan una molienda uniforme en cualquier ajuste. Desde espresso fino hasta french press grueso. Capacidad para 40g de café. El compañero perfecto para el café de especialidad.",
    price: 980000,
    imageUrl:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=600&fit=crop",
    category: "equipment",
    rating: 4.9,
    reviewCount: 67,
    tags: ["Hecho en Alemania", "Fresas de acero", "Ajuste infinito"],
    origin: "Alemania",
    roastLevel: "medio",
    intensity: 0,
    isFeatured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-007",
    name: "Nariño Honey Process",
    description:
      "Café de proceso honey con dulzura natural de panela y frutos rojos.",
    longDescription:
      "Cultivado por la familia Muñoz en las laderas volcánicas de Nariño a 2,000 metros. El proceso honey black permite que los azúcares naturales de la cereza se caramelicen sobre el grano durante el secado al sol. El resultado: una taza con dulzura de panela, mermelada de mora y un cuerpo aterciopelado.",
    price: 45000,
    imageUrl:
      "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=600&h=600&fit=crop",
    category: "pour-over",
    rating: 4.8,
    reviewCount: 78,
    tags: ["Finca directa", "Honey black", "Nariño"],
    origin: "Nariño, Colombia",
    roastLevel: "medio",
    intensity: 5,
    isFeatured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-008",
    name: "Café de Olla Ancestral",
    description:
      "Receta mexicana tradicional con canela, piloncillo y anís estrellado.",
    longDescription:
      "Una receta que data de la época colonial mexicana, preparada en olla de barro con canela de Ceilán, piloncillo oaxaqueño y un toque sutil de anís estrellado. Cada sobre contiene la mezcla perfecta de especias y café de Chiapas para preparar en casa esta bebida reconfortante y aromática.",
    price: 32000,
    imageUrl:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=600&fit=crop",
    category: "specialty",
    rating: 4.5,
    reviewCount: 92,
    tags: ["Receta ancestral", "Especias naturales", "Chiapas"],
    origin: "México",
    roastLevel: "oscuro",
    intensity: 7,
    isFeatured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-009",
    name: "V60 Discovery Kit",
    description: "Kit completo para iniciarse en el mundo del pour over.",
    longDescription:
      "Todo lo que necesitas para preparar el pour over perfecto: Hario V60 02 en cerámica, servidor de vidrio de 600ml, filtros de papel blanqueado (100 unidades), cuchara dosificadora y nuestra guía ilustrada de preparación. Incluye una muestra de 100g de nuestro Ethiopian Yirgacheffe.",
    price: 185000,
    originalPrice: 220000,
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
    category: "equipment",
    rating: 4.7,
    reviewCount: 45,
    tags: ["Kit completo", "Hario V60", "Incluye café"],
    origin: "Japón",
    roastLevel: "medio",
    intensity: 0,
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: "prod-010",
    name: "Lavender Oat Latte",
    description:
      "Latte de lavanda con leche de avena barista y miel de abejas.",
    longDescription:
      "Un equilibrio perfecto entre el espresso intenso y la delicadeza floral de la lavanda provenzal. Preparado con leche de avena barista texturizada y endulzado con miel de abejas de los Andes. Decorado con flores de lavanda deshidratadas y latte art signature. Disponible caliente o en versión iced.",
    price: 16000,
    imageUrl:
      "https://images.unsplash.com/photo-1497515114367-f705cf0e228c?w=600&h=600&fit=crop",
    category: "latte",
    rating: 4.4,
    reviewCount: 178,
    tags: ["Lavanda provenzal", "Leche de avena", "Miel andina"],
    origin: "Colombia / Francia",
    roastLevel: "medio",
    intensity: 5,
    isFeatured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-011",
    name: "Sierra Nevada Orgánico",
    description:
      "Espresso orgánico certificado con cuerpo cremoso y notas de cacao.",
    longDescription:
      "Cultivado por comunidades indígenas Arhuacas en la Sierra Nevada de Santa Marta, este café orgánico certificado crece bajo sombra de árboles nativos a 1,800 metros. Proceso lavado que resalta notas de cacao, almendra tostada y un dulzor de caña. Cada compra apoya directamente a las comunidades productoras.",
    price: 36000,
    imageUrl:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=600&h=600&fit=crop",
    category: "espresso",
    rating: 4.6,
    reviewCount: 134,
    tags: ["Orgánico certificado", "Comercio justo", "Arhuacos"],
    origin: "Sierra Nevada, Colombia",
    roastLevel: "medio",
    intensity: 6,
    isFeatured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "prod-012",
    name: "Nitro Tropical Fusion",
    description:
      "Cold brew nitrogenado con infusión de maracuyá y agua de coco.",
    longDescription:
      "Nuestro cold brew concentrado de 24 horas infusionado con nitrógeno para crear una textura cremosa y sedosa como la de una cerveza stout. La infusión tropical de maracuyá del Valle del Cauca y agua de coco orgánica añade una frescura explosiva. Servido en lata de 330ml para máxima frescura.",
    price: 15000,
    imageUrl:
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&h=600&fit=crop",
    category: "cold-brew",
    rating: 4.3,
    reviewCount: 211,
    tags: ["Nitrogenado", "Tropical", "Ready to drink"],
    origin: "Colombia",
    roastLevel: "medio",
    intensity: 5,
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
];

export const COFFEE_TIPS = [
  {
    iconName: "coffee" as const,
    tip: "Colombia produce mas de 14 millones de sacos de cafe al ano, siendo el tercer productor mundial despues de Brasil y Vietnam.",
    source: "FNC",
  },
  {
    iconName: "zap" as const,
    tip: "Un espresso tiene menos cafeina que un cafe filtrado. Un shot contiene unos 63mg vs 95mg en una taza de filtrado de 240ml.",
    source: "SCAA",
  },
  {
    iconName: "leaf" as const,
    tip: "El cafe de especialidad debe obtener una puntuacion de al menos 80 puntos en la escala SCA para ser clasificado como tal.",
    source: "SCA",
  },
  {
    iconName: "sparkles" as const,
    tip: "El proceso honey combina elementos del lavado y natural, creando sabores dulces y afrutados unicos al caramelizar los azucares de la cereza.",
    source: "CQI",
  },
  {
    iconName: "coffee" as const,
    tip: "La temperatura ideal para preparar cafe esta entre 90 y 96 grados. El agua hirviendo puede quemar el cafe y generar sabores amargos.",
    source: "SCA Brewing Standards",
  },
  {
    iconName: "flame" as const,
    tip: "El Huila es la region de Colombia que produce los cafes mas premiados internacionalmente, con altitudes superiores a 1,800 metros.",
    source: "FNC",
  },
  {
    iconName: "droplets" as const,
    tip: "El cold brew se prepara con agua fria durante 12-24 horas, resultando en un cafe hasta 67% menos acido que el preparado en caliente.",
    source: "Journal of Food Science",
  },
  {
    iconName: "sparkles" as const,
    tip: "Los granos de cafe en realidad son las semillas de la cereza del cafeto, una fruta roja del genero Coffea.",
    source: "Botanical Journal",
  },
  {
    iconName: "flame" as const,
    tip: "El tueste claro preserva los sabores de origen del grano, mientras que el oscuro desarrolla sabores ahumados, chocolatosos y caramelizados.",
    source: "Roasters Guild",
  },
  {
    iconName: "leaf" as const,
    tip: "Un cafeto tarda entre 3 y 4 anos en dar su primera cosecha. Una planta sana puede producir entre 1 y 1.5 kg de cafe verde al ano.",
    source: "ICO",
  },
  {
    iconName: "zap" as const,
    tip: "El latte art se origino en los anos 80 en Seattle y hoy es una forma de arte reconocida con campeonatos mundiales anuales.",
    source: "WBC",
  },
  {
    iconName: "coffee" as const,
    tip: "La variedad Geisha, originaria de Etiopia, es considerada el cafe mas exclusivo del mundo, alcanzando precios de hasta $1,300 USD por libra.",
    source: "Best of Panama",
  },
];

export function formatCOP(amount: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
