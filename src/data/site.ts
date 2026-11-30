import { t, type L } from './types';

export const site = {
  name: 'Jungle’s Café & Restaurant',
  shortName: 'Jungle’s Café',
  city: 'Trujillo Alto, Puerto Rico',
  phone: '(787) 967-9697',
  phoneHref: 'tel:+17879679697',
  instagram: 'jungles_cafe',
  /** Street address — not on the printed menu yet. Set it here when available; the footer and Google data pick it up. */
  address: null as null | { street: string; city: string; region: string; postalCode: string; mapsUrl?: string },
  slogan: t(
    '“Aquí se come como en casa, pero sin tener que lavar los platos.”',
    '“Here you eat like at home, without having to do the dishes.”',
  ),
  hours: [
    { days: t('Lunes a sábado', 'Monday to Saturday'), open: '08:00', close: '16:00', kitchen: '15:30', label: t('8:00 a.m. – 4:00 p.m.', '8:00 a.m. – 4:00 p.m.'), kitchenLabel: t('Cierre de cocina: 3:30 p.m.', 'Kitchen closes 3:30 p.m.') },
    { days: t('Domingos', 'Sundays'), open: '09:00', close: '15:00', kitchen: '14:30', label: t('9:00 a.m. – 3:00 p.m.', '9:00 a.m. – 3:00 p.m.'), kitchenLabel: t('Cierre de cocina: 2:30 p.m.', 'Kitchen closes 2:30 p.m.') },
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
      'Pinta, brinda y disfruta una experiencia única. Incluye 3 copas de vino, 2 tapas, 1 postre y todos los materiales.',
      'Paint, sip and enjoy a one-of-a-kind evening. Includes 3 glasses of wine, 2 tapas, 1 dessert and all art materials.',
    ),
    price: 45,
    cta: t('¡Pregunta por nuestra próxima fecha!', 'Ask about our next date!'),
  },
};

export const ui: Record<string, L> = {
  menu: t('Menú', 'Menu'),
  callOrder: t('¡Llama y ordena!', 'Call & order'),
  call: t('Llamar', 'Call'),
  favorite: t('Favorito', 'Favorite'),
  veg: t('Opción vegana / veggie', 'Vegan / veggie option'),
  vegShort: t('Veggie', 'Veggie'),
  each: t('c/u', 'each'),
  extras: t('Extras', 'Extras'),
  hours: t('Horario', 'Hours'),
  followUs: t('Síguenos', 'Follow us'),
  close: t('Cerrar', 'Close'),
  viewPhoto: t('Ver foto', 'View photo'),
  sizes: t('Tamaños', 'Sizes'),
  legend: t('Opción vegana o veggie', 'Vegan or veggie option'),
  howTo: t('Ordena con tu mesero', 'Order with your server'),
  openNow: t('Abierto ahora', 'Open now'),
  closedNow: t('Cerrado ahora', 'Closed now'),
  directions: t('Cómo llegar', 'Directions'),
  mealNav: t('Secciones del menú', 'Menu sections'),
  langSwitch: t('Read in English', 'Leer en español'),
};
