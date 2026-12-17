// Catálogo de la tienda (datos locales). Lo usan el front (modo demo) y el servidor (seed de MongoDB).
// Cada producto tiene variantes; los que no tienen variantes reales usan una sola variante "unico".
// `art` + `palette` definen la ilustración SVG generada (sin imágenes externas: nunca se rompen).

export const CATEGORIES = [
  { id: 'mates', label: 'Mates' },
  { id: 'yerbas', label: 'Yerbas' },
  { id: 'bombillas', label: 'Bombillas' },
  { id: 'termos', label: 'Termos' },
  { id: 'materas', label: 'Materas' },
  { id: 'kits', label: 'Kits' }
]

export const PRODUCTS = [
  {
    id: 'mate-imperial',
    name: 'Mate Imperial de calabaza',
    category: 'mates',
    price: 38000,
    badge: 'Más vendido',
    art: 'imperial',
    palette: ['#6b3f22', '#c9c3b6'],
    short: 'Calabaza forrada en cuero, virola de alpaca.',
    description:
      'Calabaza seleccionada y curada a mano, forrada en cuero vacuno con costura en punto cruz. Virola de alpaca y base de acero. El clásico de la ronda de los domingos.',
    details: ['Calabaza natural, viene curado', 'Virola de alpaca', 'Capacidad aprox. 200 ml', 'Hecho en Buenos Aires'],
    optionName: 'Virola',
    variants: [
      { id: 'lisa', label: 'Lisa', priceDelta: 0, stock: 6 },
      { id: 'cincelada', label: 'Cincelada a mano', priceDelta: 9000, stock: 2 }
    ]
  },
  {
    id: 'mate-camionero',
    name: 'Mate Camionero de cuero crudo',
    category: 'mates',
    price: 29500,
    art: 'camionero',
    palette: ['#8a5a35', '#d7c9a8'],
    short: 'Boca ancha, virola de acero, para la ruta.',
    description:
      'El mate de boca ancha que no se vuelca: calabaza grande forrada en cuero crudo, virola de acero inoxidable lisa. Ideal para tomar amargo y largo.',
    details: ['Boca ancha 6 cm', 'Virola acero inoxidable', 'Capacidad aprox. 300 ml'],
    optionName: 'Cuero',
    variants: [
      { id: 'suela', label: 'Suela', priceDelta: 0, stock: 8 },
      { id: 'negro', label: 'Negro', priceDelta: 0, stock: 4 }
    ]
  },
  {
    id: 'mate-algarrobo',
    name: 'Mate de algarrobo torneado',
    category: 'mates',
    price: 16500,
    art: 'madera',
    palette: ['#9a6a3f', '#5d3b20'],
    short: 'Madera del norte, torneado artesanal.',
    description:
      'Torneado en algarrobo santiagueño por artesanos de Loreto. Madera noble que le da un toque dulce al primer mate. Se cura con yerba usada durante 24 h.',
    details: ['Algarrobo macizo', 'Terminación natural sin barniz', 'Capacidad aprox. 180 ml'],
    optionName: null,
    variants: [{ id: 'unico', label: 'Único', priceDelta: 0, stock: 12 }]
  },
  {
    id: 'mate-termico',
    name: 'Mate térmico de acero',
    category: 'mates',
    price: 21900,
    badge: 'Nuevo',
    art: 'termico',
    palette: ['#2f4a36', '#e6d7bf'],
    short: 'Doble pared, no quema y no se cura.',
    description:
      'Acero inoxidable de doble pared con terminación símil cerámica. Mantiene la temperatura, no quema la mano y se lava en segundos. Para la oficina o la facu.',
    details: ['Acero 304 doble pared', 'No necesita curado', 'Capacidad 230 ml', 'Incluye cepillo'],
    optionName: 'Color',
    variants: [
      { id: 'verde', label: 'Verde yerba', priceDelta: 0, stock: 10, color: '#2f4a36' },
      { id: 'negro', label: 'Negro mate', priceDelta: 0, stock: 7, color: '#1d1d1b' },
      { id: 'terracota', label: 'Terracota', priceDelta: 0, stock: 0, color: '#c4572f' }
    ]
  },
  {
    id: 'yerba-ronda-blend',
    name: 'Yerba Ronda Blend',
    category: 'yerbas',
    price: 6900,
    badge: 'Propia',
    art: 'yerba',
    palette: ['#2f4a36', '#f4ecdf'],
    short: 'Con palo, estacionada 24 meses. Suave y rendidora.',
    description:
      'Nuestro blend de Misiones y Corrientes, estacionado naturalmente 24 meses. Equilibrada, de amargor suave y espuma persistente. La que cebamos en el local.',
    details: ['Elaborada con palo', 'Estacionamiento natural 24 meses', 'Origen: Misiones y Corrientes', 'Sin TACC'],
    optionName: 'Peso',
    variants: [
      { id: '500g', label: '500 g', priceDelta: 0, stock: 40 },
      { id: '1kg', label: '1 kg', priceDelta: 5600, stock: 25 }
    ]
  },
  {
    id: 'yerba-barbacua',
    name: 'Yerba Barbacuá ahumada',
    category: 'yerbas',
    price: 8900,
    art: 'yerba',
    palette: ['#5a3a28', '#e6d7bf'],
    short: 'Secado a leña, sabor ahumado intenso.',
    description:
      'Secada al método barbacuá, sobre fuego de leña durante horas. Sabor ahumado intenso y cuerpo robusto. Para los que toman amargo de verdad.',
    details: ['Secado barbacuá tradicional', 'Molienda gruesa', 'Origen: Alto Paraná'],
    optionName: 'Peso',
    variants: [
      { id: '500g', label: '500 g', priceDelta: 0, stock: 18 },
      { id: '1kg', label: '1 kg', priceDelta: 7200, stock: 3 }
    ]
  },
  {
    id: 'bombilla-alpaca',
    name: 'Bombilla pico de loro de alpaca',
    category: 'bombillas',
    price: 18500,
    art: 'bombilla',
    palette: ['#c9c3b6', '#8f8a7e'],
    short: 'Alpaca cincelada, filtro desmontable.',
    description:
      'Bombilla pico de loro en alpaca con detalles cincelados. Filtro de cuchara desmontable para limpiarla fácil. Una pieza para toda la vida.',
    details: ['Alpaca', 'Filtro cuchara desmontable', 'Largo 19 cm'],
    optionName: null,
    variants: [{ id: 'unico', label: 'Única', priceDelta: 0, stock: 9 }]
  },
  {
    id: 'bombilla-acero',
    name: 'Bombilla de acero con resorte',
    category: 'bombillas',
    price: 6200,
    art: 'bombilla',
    palette: ['#9aa3a0', '#5f6b67'],
    short: 'La que no se tapa. Acero quirúrgico.',
    description:
      'Bombilla recta de acero inoxidable con filtro de resorte: no se tapa con yerba fina. Liviana, irrompible y apta lavavajillas.',
    details: ['Acero inoxidable 304', 'Filtro de resorte', 'Largo 17 cm'],
    optionName: 'Presentación',
    variants: [
      { id: 'x1', label: 'Unidad', priceDelta: 0, stock: 30 },
      { id: 'x3', label: 'Pack x3', priceDelta: 10400, stock: 10 }
    ]
  },
  {
    id: 'termo-1l',
    name: 'Termo de acero 1 L pico cebador',
    category: 'termos',
    price: 54000,
    badge: 'Garantía 2 años',
    art: 'termo',
    palette: ['#2f4a36', '#e6d7bf'],
    short: '24 h caliente, pico cebador antigoteo.',
    description:
      'Termo de acero inoxidable de doble pared al vacío: 24 h caliente y 24 h frío. Pico cebador de precisión que no gotea y manija rebatible.',
    details: ['Capacidad 1 litro', 'Pico cebador antigoteo', 'Mantiene 24 h', 'Garantía 2 años'],
    optionName: 'Color',
    variants: [
      { id: 'verde', label: 'Verde', priceDelta: 0, stock: 5, color: '#2f4a36' },
      { id: 'arena', label: 'Arena', priceDelta: 0, stock: 4, color: '#d8c4a0' },
      { id: 'terracota', label: 'Terracota', priceDelta: 0, stock: 2, color: '#c4572f' }
    ]
  },
  {
    id: 'matera-cuero',
    name: 'Matera de cuero',
    category: 'materas',
    price: 62000,
    art: 'matera',
    palette: ['#7a4a2a', '#e6d7bf'],
    short: 'Lleva termo, mate y yerbera. Cuero vacuno.',
    description:
      'Matera rígida de cuero vacuno curtido al vegetal, con compartimentos para termo de 1 L, mate, yerbera y azucarera. Correa regulable.',
    details: ['Cuero vacuno curtido al vegetal', 'Entra termo de 1 L', 'Correa regulable'],
    optionName: 'Color',
    variants: [
      { id: 'suela', label: 'Suela', priceDelta: 0, stock: 3, color: '#8a5a35' },
      { id: 'negro', label: 'Negro', priceDelta: 0, stock: 2, color: '#1d1d1b' }
    ]
  },
  {
    id: 'kit-ronda',
    name: 'Kit Ronda para regalar',
    category: 'kits',
    price: 89000,
    badge: 'Ahorrás 15%',
    art: 'kit',
    palette: ['#c4572f', '#f4ecdf'],
    short: 'Mate imperial + bombilla + yerba 500 g en caja.',
    description:
      'Todo para arrancar: Mate Imperial lisa, bombilla de alpaca y Yerba Ronda Blend 500 g, en caja de cartón kraft con tarjeta escrita a mano.',
    details: ['Mate Imperial (virola lisa)', 'Bombilla de alpaca', 'Yerba Ronda Blend 500 g', 'Caja regalo + tarjeta'],
    optionName: null,
    variants: [{ id: 'unico', label: 'Único', priceDelta: 0, stock: 4 }]
  }
]
