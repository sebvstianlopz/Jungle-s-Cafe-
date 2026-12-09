import { t, type L } from './types';

const ADDRESS_QUERY = 'Jungle’s Café, 47 PR-846, Trujillo Alto, PR 00976';

export const site = {
  name: 'Jungle’s Café & Restaurant',
  shortName: 'Jungle’s Café',
  city: 'Trujillo Alto, Puerto Rico',
  phone: '(787) 967-9697',
  phoneHref: 'tel:+17879679697',
  /** WhatsApp number in international format, digits only */
  whatsapp: '17879679697',
  instagram: 'jungles_cafe',
  address: {
    street: '47 PR-846',
    city: 'Trujillo Alto',
    region: 'PR',
    postalCode: '00976',
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`,
  },
  hero: {
    eyebrow: t('Trujillo Alto · Puerto Rico', 'Trujillo Alto · Puerto Rico'),
    title: t('Brunch con sabor boricua en el corazón de Trujillo Alto', 'Brunch with Boricua soul in the heart of Trujillo Alto'),
    /** Big stacked poster headline, one entry per line */
    lines: { es: ['Brunch', 'con sabor', 'boricua'], en: ['Brunch', 'with Boricua', 'soul'] },
    sub: t(
      'Desayunos y almuerzos todo el día, café de especialidad, batidas y jugos naturales.',
      'All-day breakfast and lunch, specialty coffee, smoothies and fresh juices.',
    ),
  },
  slogan: t(
    '“Aquí se come como en casa, pero sin tener que lavar los platos.”',
    '“Here you eat like at home, without having to do the dishes.”',
  ),
  hours: [
    { days: t('Lunes a sábado', 'Monday to Saturday'), short: t('Lun – Sáb', 'Mon – Sat'), open: '08:00', close: '16:00', label: t('8:00 a.m. – 4:00 p.m.', '8:00 a.m. – 4:00 p.m.'), kitchenLabel: t('Cierre de cocina: 3:30 p.m.', 'Kitchen closes 3:30 p.m.') },
    { days: t('Domingos', 'Sundays'), short: t('Dom', 'Sun'), open: '09:00', close: '15:00', label: t('9:00 a.m. – 3:00 p.m.', '9:00 a.m. – 3:00 p.m.'), kitchenLabel: t('Cierre de cocina: 2:30 p.m.', 'Kitchen closes 2:30 p.m.') },
  ],
  warnings: [
    t(
      'Este establecimiento procesa alimentos que pueden contener o haber estado en contacto con nueces, mariscos, soya, trigo, huevos y lácteos. Si tienes alguna alergia alimentaria, por favor infórmanos antes de ordenar.',
      'This kitchen handles foods that may contain or have been in contact with nuts, shellfish, soy, wheat, eggs and dairy. If you have a food allergy, please tell us before ordering.',
    ),
    t(
      'Consumir carnes, aves, mariscos, mariscos crudos o poco cocidos, o huevos, puede aumentar su riesgo de contraer enfermedades transmitidas por los alimentos.',
      'Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness.',
    ),
  ],
  artWine: {
    title: 'Art and Wine',
    kicker: t('Un viernes al mes · 6:00 p.m.', 'One Friday a month · 6:00 p.m.'),
    desc: t(
      'Pinta, brinda y disfruta una noche única. Incluye 3 copas de vino, 2 tapas, 1 postre y todos los materiales.',
      'Paint, sip and enjoy a one-of-a-kind evening. Includes 3 glasses of wine, 2 tapas, 1 dessert and all art materials.',
    ),
    price: 45,
    cta: t('Reserva tu espacio', 'Save your spot'),
  },
};

/** Photographed dishes, in showcase order. The starred ones (tag 'fav') make up the
 *  "Favoritos de los clientes" gallery; all of them get a photo sheet. */
export const signature: { id: string; teaser: L }[] = [
  { id: 'rey-de-jungles', teaser: t('Churrasco a la plancha, papas rústicas, huevos fritos, chimichurri y aguacate.', 'Griddled skirt steak, rustic potatoes, fried eggs, chimichurri and avocado.') },
  { id: 'gorilla-brunch', teaser: t('Pancakes, waffles o tostadas francesas con huevos, tu proteína y todas nuestras frutas.', 'Pancakes, waffles or French toast with eggs, your protein and all our fruits.') },
  { id: 'huevos-turcos', teaser: t('Huevos escalfados sobre yogurt griego con aceite de paprika y cayena.', 'Poached eggs on Greek yogurt with paprika–cayenne oil.') },
  { id: 'berry-tropical', teaser: t('Queso crema casero, mermelada de berries, fresas y blueberries.', 'House cream cheese, berry jam, strawberries and blueberries.') },
  { id: 'chicken-waffle', teaser: t('Pollo crujiente entre waffles dorados con cremosa salsa de queso.', 'Crispy chicken between golden waffles with creamy cheese sauce.') },
  { id: 'benedictos', teaser: t('Bagel tostado, huevos escalfados, holandesa y tu proteína favorita.', 'Toasted bagel, poached eggs, hollandaise and your favorite protein.') },
  { id: 'tostadas-aguacate', teaser: t('Aguacate majado con nuestro pico de gallo casero.', 'Smashed avocado with our house pico de gallo.') },
  { id: 'jungles-pancakes', teaser: t('Regulares o de calabaza, con guineo, whipped cream y azúcar en polvo.', 'Classic or pumpkin, with banana, whipped cream and powdered sugar.') },
  { id: 'hippo-burger', teaser: t('Empanado casero de habichuelas o garbanzos, con espinaca y aguacate.', 'House-made bean or chickpea patty with spinach and avocado.') },
  { id: 'pasta', teaser: t('Escoge tu pasta, tu salsa y tu proteína.', 'Pick your pasta, your sauce and your protein.') },
  { id: 'sopas-del-dia', teaser: t('Calabaza, lentejas o brócoli & queso, hechas en casa.', 'Pumpkin, lentil or broccoli & cheese, made in house.') },
];

export const ticker: L[] = [
  t('Desayunos todo el día', 'All-day breakfast'),
  t('Almuerzos', 'Lunch'),
  t('Cafecito', 'Cafecito'),
  t('Batidas', 'Smoothies'),
  t('Jugos naturales', 'Fresh juices'),
  t('Hecho en casa', 'Made in house'),
  t('Trujillo Alto', 'Trujillo Alto'),
];

export const ui: Record<string, L> = {
  menuTitle: t('El menú', 'The menu'),
  openDaily: t('¡Abierto todos los días!', 'Open every day!'),
  follow: t('Síguenos', 'Follow us'),
  menu: t('Menú', 'Menu'),
  fullMenu: t('El menú completo', 'The full menu'),
  fullMenuSub: t('Todo se sirve todo el día.', 'Everything is served all day.'),
  ourDishes: t('Favoritos de los clientes', 'Customer favorites'),
  ourDishesSub: t('Los platos que nuestros clientes piden una y otra vez. Hechos al momento, con mucho sabor.', 'The dishes our guests order again and again. Made to order, with lots of flavor.'),
  swipe: t('Desliza para ver más', 'Swipe to see more'),
  reserve: t('Reservar por WhatsApp', 'Reserve on WhatsApp'),
  reserveTable: t('Reserva tu mesa', 'Reserve your table'),
  directions: t('Cómo llegar', 'Get directions'),
  askDish: t('Pregunta por este plato', 'Ask about this dish'),
  writeUs: t('Escríbenos', 'Message us'),
  writeUsLong: t('Escríbenos por WhatsApp', 'Message us on WhatsApp'),
  from: t('desde', 'from'),
  options: t('Ver opciones', 'See options'),
  favorite: t('Favorito', 'Favorite'),
  veg: t('Opción vegana / veggie', 'Vegan / veggie option'),
  each: t('c/u', 'each'),
  extras: t('Extras', 'Extras'),
  hours: t('Horario', 'Hours'),
  visitTitle: t('Ven a visitarnos', 'Come visit us'),
  visitSub: t('Te esperamos con café recién hecho y la mesa lista.', 'Fresh coffee and a table are waiting for you.'),
  address: t('Dirección', 'Address'),
  contact: t('Contacto', 'Contact'),
  close: t('Cerrar', 'Close'),
  viewPhoto: t('Ver foto', 'View photo'),
  sizes: t('Tamaños', 'Sizes'),
  legend: t('Opción vegana o veggie', 'Vegan or veggie option'),
  openNow: t('Abierto ahora', 'Open now'),
  closedNow: t('Cerrado ahora', 'Closed now'),
  mealNav: t('Secciones del menú', 'Menu sections'),
  langSwitch: t('Idioma', 'Language'),
  skip: t('Saltar al menú', 'Skip to menu'),
};
