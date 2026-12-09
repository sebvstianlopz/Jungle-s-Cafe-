/**
 * Jungle's Café — menu data.
 * Source of truth: the printed PDF menu (Spanish). English is a translation.
 * To change a price or dish, edit it here and rebuild.
 */
import { t, type Meal, type L } from './types';

// ---------- Shared option lists ----------
const PROTEINS_BKF = t(
  'jamón bolo, jamón de pavo, tocineta o salchicha',
  'ham, turkey ham, bacon or sausage',
);
const CHEESES_4 = t('suizo, cheddar, provolone o americano', 'Swiss, cheddar, provolone or American');
const CHEESES_5 = t(
  'suizo, cheddar, provolone, americano o mozzarella',
  'Swiss, cheddar, provolone, American or mozzarella',
);
const VEGGIES = t(
  'cebolla, pimientos, tomates, brócoli, espinaca, setas, aceitunas negras, zanahoria y/o jalapeños',
  'onion, peppers, tomatoes, broccoli, spinach, mushrooms, black olives, carrot and/or jalapeños',
);
const DRESSINGS = t(
  'mayonesa regular, mayonesa de la casa, ranch, césar, mango piña, vinagreta de raspberry, vinagreta balsámica, hummus o aceite de oliva',
  'regular mayo, house mayo, ranch, Caesar, mango-pineapple, raspberry vinaigrette, balsamic vinaigrette, hummus or olive oil',
);
const DRESSINGS_BUTTER = t(
  'mantequilla, mayonesa de la casa, mayonesa regular, ranch, césar, mango piña, vinagreta de raspberry, vinagreta balsámica, hummus o aceite de oliva',
  'butter, house mayo, regular mayo, ranch, Caesar, mango-pineapple, raspberry vinaigrette, balsamic vinaigrette, hummus or olive oil',
);
const step = (es: string, en: string, opts: L): L => t(`${es}: ${opts.es}.`, `${en}: ${opts.en}.`);

const VEGGIE_PATTY = t('Veggie patty de habichuelas o garbanzo', 'Bean or chickpea veggie patty');
const SALMON = t('Salmón', 'Salmon');
const BACALAO = t('Filete de bacalao', 'Codfish fillet');
const CHURRASCO = t('Churrasco', 'Skirt steak (churrasco)');
const POLLO = t('Pechuga de pollo', 'Chicken breast');
const PAVO = t('Pechuga de pavo', 'Turkey breast');

export const menu: Meal[] = [
  // =====================================================================
  {
    id: 'desayunos',
    title: t('Desayunos', 'Breakfast'),
    display: t('Pa’ empezar el día', 'To start the day'),
    kicker: t('¡Todo el día!', 'All day!'),
    sections: [
      {
        id: 'cremas',
        title: t('Cremas', 'Hot Cereals'),
        display: t('Cremas calientitas', 'Warm cremas'),
        kind: 'cards',
        items: [
          {
            id: 'cremas',
            name: t('Cremas hechas al momento', 'Made-to-order hot cereal'),
            sizes: [
              { label: '12oz', price: 5 },
              { label: '16oz', price: 6.5 },
            ],
            desc: t(
              'Escoge entre avena, maicena o harina de maíz. Incluyen granola y jalea de berries hecha en casa.',
              'Choose oatmeal, cornstarch cream or cornmeal. Topped with granola and our house-made berry jam.',
            ),
            addons: [
              { text: t('Cambia a leche de almendra o de avena', 'Switch to almond or oat milk'), price: 1 },
              {
                text: t(
                  'Toppings: fresas, kiwi, guineo, papaya, blueberries, coco rayado, almendras o walnuts',
                  'Toppings: strawberries, kiwi, banana, papaya, blueberries, shredded coconut, almonds or walnuts',
                ),
                price: 0.75,
                each: true,
              },
              { text: t(`Quesos: ${CHEESES_4.es}`, `Cheese: ${CHEESES_4.en}`), price: 0.5, each: true },
            ],
          },
        ],
      },
      {
        id: 'platos-desayuno',
        title: t('Platos', 'Plates'),
        display: t('Los favoritos de la casa', 'House favorites'),
        kind: 'cards',
        items: [
          {
            id: 'gorilla-brunch',
            name: t('El Gorilla Brunch', 'The Gorilla Brunch'),
            price: 18,
            tags: ['fav'],
            image: 'gorilla-brunch',
            imageAlt: t(
              'Plato con huevos revueltos, tocineta, frutas frescas y tostadas francesas',
              'Plate with scrambled eggs, bacon, fresh fruit and French toast',
            ),
            steps: [
              t('Escoge pancakes, waffles o tostadas francesas.', 'Choose pancakes, waffles or French toast.'),
              step('Escoge tu proteína', 'Choose your protein', PROTEINS_BKF),
              t('Escoge tus huevos: revueltos o fritos.', 'Choose your eggs: scrambled or fried.'),
            ],
            notes: [
              t(
                'Incluye todas nuestras frutas y dos rodajas de pan integral con mantequilla.',
                'Comes with all our fruits and two slices of buttered whole-wheat bread.',
              ),
            ],
            addons: [
              { text: t(`Quesos: ${CHEESES_4.es}`, `Cheese: ${CHEESES_4.en}`), price: 0.5, each: true },
              { text: t(`Todos los vegetales que quieras: ${VEGGIES.es}`, `All the veggies you want: ${VEGGIES.en}`), price: 2 },
            ],
          },
          {
            id: 'rey-de-jungles',
            name: t('El Rey de Jungle’s', 'The King of Jungle’s'),
            price: 25,
            tags: ['fav'],
            image: 'rey-de-jungles',
            imageAlt: t(
              'Churrasco con huevos fritos, aguacate y papas rústicas',
              'Skirt steak with fried eggs, avocado and rustic potatoes',
            ),
            desc: t(
              'Jugoso churrasco a la plancha sobre una cama de papas rústicas salteadas con especias, coronado con dos huevos fritos al gusto, cilantro fresco, chimichurri y cremosas rebanadas de aguacate.',
              'Juicy griddled skirt steak over spiced, sautéed rustic potatoes, crowned with two fried eggs your way, fresh cilantro, chimichurri and creamy avocado slices.',
            ),
          },
          {
            id: 'huevos-turcos',
            name: t('Huevos Turcos', 'Turkish Eggs'),
            price: 19,
            tags: ['fav'],
            image: 'huevos-turcos',
            imageAlt: t(
              'Huevos escalfados sobre yogurt griego con aceite de paprika y pan tostado',
              'Poached eggs over Greek yogurt with paprika oil and toasted bread',
            ),
            desc: t(
              'Huevos escalfados sobre una suave cama de salsa de yogurt griego, con aceite infusionado con paprika y cayena, y un toque fresco de cilantro.',
              'Poached eggs on a silky bed of Greek yogurt sauce, finished with paprika-and-cayenne infused oil and a fresh touch of cilantro.',
            ),
          },
          {
            id: 'chicken-waffle',
            name: t('Chicken & Waffle Sandwich', 'Chicken & Waffle Sandwich'),
            price: 18,
            tags: ['fav'],
            image: 'chicken-waffle',
            imageAlt: t('Sándwich de pollo crujiente entre waffles', 'Crispy chicken sandwich between waffles'),
            desc: t(
              'Cuatro triángulos de waffles dorados y esponjosos con crujiente pollo empanado y una cremosa salsa de queso. Espolvoreado con azúcar en polvo y coronado con cilantrillo fresco.',
              'Four golden, fluffy waffle triangles with crispy breaded chicken and a creamy cheese sauce. Dusted with powdered sugar and topped with fresh cilantro.',
            ),
          },
          {
            id: 'benedictos',
            name: t('Huevos Benedictos', 'Eggs Benedict'),
            price: 19,
            image: 'benedictos',
            imageAlt: t(
              'Huevos benedictos con salmón ahumado, salsa holandesa y papas salteadas',
              'Eggs Benedict with smoked salmon, hollandaise and sautéed potatoes',
            ),
            desc: t(
              'Bagel tostado con mantequilla, cubierto con huevos escalfados y salsa holandesa, acompañado de nuestras papas salteadas.',
              'A buttered toasted bagel topped with poached eggs and hollandaise, served with our sautéed potatoes.',
            ),
            steps: [
              t(
                'Escoge tu proteína: salmón ahumado, jamón bolo, jamón de pavo, tocineta o salchicha.',
                'Choose your protein: smoked salmon, ham, turkey ham, bacon or sausage.',
              ),
            ],
          },
          {
            id: 'jungles-pancakes',
            name: t(
              'Jungle’s Pancakes (regulares o de calabaza), Waffles o Tostadas Francesas',
              'Jungle’s Pancakes (classic or pumpkin), Waffles or French Toast',
            ),
            price: 14,
            image: 'jungles-pancakes',
            imageAlt: t(
              'Tostadas francesas con guineo, whipped cream y azúcar en polvo',
              'French toast with banana, whipped cream and powdered sugar',
            ),
            desc: t('Incluye guineo, whipped cream y azúcar en polvo.', 'With banana, whipped cream and powdered sugar.'),
            addons: [
              {
                text: t(
                  'Toppings: fresas, blueberries, kiwi, guineo, papaya, mantequilla de maní, almendras, walnuts, Nutella o mantequilla de almendra',
                  'Toppings: strawberries, blueberries, kiwi, banana, papaya, peanut butter, almonds, walnuts, Nutella or almond butter',
                ),
                price: 0.75,
                each: true,
              },
            ],
          },
          {
            id: 'berry-tropical',
            name: t(
              'Berry Tropical Pancakes, Waffles o Tostadas Francesas',
              'Berry Tropical Pancakes, Waffles or French Toast',
            ),
            price: 16,
            image: 'berry-tropical',
            imageAlt: t(
              'Pancakes con fresas, blueberries y mermelada de berries',
              'Pancakes with strawberries, blueberries and berry jam',
            ),
            desc: t(
              'Cubiertas con nuestra salsa casera de queso crema y mermelada de berries de la casa. Incluye fresas, blueberries, azúcar en polvo y whipped cream.',
              'Topped with our house cream-cheese sauce and house berry jam. With strawberries, blueberries, powdered sugar and whipped cream.',
            ),
          },
          {
            id: 'papas-guacamayo',
            name: t('Papas Salteadas al Guacamayo', 'Guacamayo Sautéed Potatoes'),
            price: 15,
            desc: t(
              'Nuestras deliciosas papas salteadas cubiertas con dos huevos fritos, pico de gallo casero y aguacate.',
              'Our sautéed potatoes topped with two fried eggs, house pico de gallo and avocado.',
            ),
            steps: [
              t(
                'Escoge tu proteína: tocineta, jamón de pavo, jamón bolo, salchicha o vegetales salteados.',
                'Choose your protein: bacon, turkey ham, ham, sausage or sautéed vegetables.',
              ),
            ],
          },
          {
            id: 'sandwich-desayuno',
            name: t('Sándwich de desayuno', 'Breakfast Sandwich'),
            price: 11,
            desc: t('Queso, proteína y huevo.', 'Cheese, protein and egg.'),
            steps: [step('Escoge tu proteína', 'Choose your protein', PROTEINS_BKF), step('Escoge tu queso', 'Choose your cheese', CHEESES_4)],
          },
        ],
      },
      {
        id: 'creaciones-desayuno',
        title: t('Creaciones', 'Creations'),
        display: t('A tu manera', 'Your way'),
        kind: 'cards',
        items: [
          {
            id: 'tostadas-aguacate',
            name: t('Tostadas de aguacate', 'Avocado Toast'),
            price: 11,
            tags: ['veg'],
            image: 'tostadas-aguacate',
            imageAlt: t(
              'Tostadas de aguacate majado con pico de gallo y papitas',
              'Smashed avocado toast with pico de gallo and chips',
            ),
            desc: t('Aguacate majado acompañado de nuestro pico de gallo.', 'Smashed avocado with our pico de gallo.'),
            addons: [
              { text: t('Huevo revuelto o frito', 'Scrambled or fried egg'), price: 2 },
              { text: t('Tocineta, salchicha, jamón bolo o jamón de pavo', 'Bacon, sausage, ham or turkey ham'), price: 2 },
            ],
          },
          {
            id: 'revoltillo-omelette',
            name: t('Crea tu propio Revoltillo u Omelette', 'Build Your Own Scramble or Omelette'),
            price: 12,
            steps: [
              step('Escoge tu queso', 'Choose your cheese', CHEESES_5),
              t(`Escoge tus vegetales (+$2.00): ${VEGGIES.es}.`, `Choose your veggies (+$2.00): ${VEGGIES.en}.`),
              t(`Escoge tu proteína (+$2.00): ${PROTEINS_BKF.es}.`, `Choose your protein (+$2.00): ${PROTEINS_BKF.en}.`),
            ],
            notes: [t('Incluye tres rodajas de pan integral con mantequilla.', 'Comes with three slices of buttered whole-wheat bread.')],
            addons: [
              {
                text: t(
                  'Cambia el pan por 1/2 waffle, tostada francesa, pancake o papas salteadas',
                  'Swap the bread for 1/2 waffle, French toast, pancake or sautéed potatoes',
                ),
                price: 2.5,
              },
              { text: t('Cambia a clara de huevo', 'Switch to egg whites'), price: 2 },
            ],
          },
          {
            id: 'wrap-revoltillo',
            name: t('Crea tu Wrap de Revoltillo', 'Build Your Scrambled-Egg Wrap'),
            price: 12,
            steps: [
              t(
                'Escoge tu plantilla: regular, espinaca, integral o pan pita.',
                'Choose your wrap: regular, spinach, whole-wheat or pita bread.',
              ),
              step('Escoge tu queso', 'Choose your cheese', CHEESES_5),
              t(`Escoge tus vegetales (+$2.00): ${VEGGIES.es}.`, `Choose your veggies (+$2.00): ${VEGGIES.en}.`),
              t(`Escoge tu proteína (+$2.00): ${PROTEINS_BKF.es}.`, `Choose your protein (+$2.00): ${PROTEINS_BKF.en}.`),
              t(
                'Escoge tu aderezo: mayonesa de la casa, mayonesa regular, ranch, césar, mango piña, vinagreta de raspberry, vinagreta balsámica o hummus.',
                'Choose your dressing: house mayo, regular mayo, ranch, Caesar, mango-pineapple, raspberry vinaigrette, balsamic vinaigrette or hummus.',
              ),
            ],
            addons: [{ text: t('Cambia a clara de huevo', 'Switch to egg whites'), price: 2 }],
          },
          {
            id: 'huevos-fritos-acompanados',
            name: t('Huevos fritos acompañados', 'Fried Eggs with Your Meat'),
            price: 12,
            desc: t(
              'Dos huevos fritos al plato con tu carne preferida: jamón bolo, jamón de pavo, salchicha o tocineta. Incluye tres rodajas de pan integral con mantequilla.',
              'Two fried eggs with your choice of ham, turkey ham, sausage or bacon. Comes with three slices of buttered whole-wheat bread.',
            ),
            addons: [
              {
                text: t(
                  'Añade 1/2 side de waffles, tostadas francesas, pancakes o papas salteadas',
                  'Add a 1/2 side of waffles, French toast, pancakes or sautéed potatoes',
                ),
                price: 2.5,
              },
            ],
          },
          {
            id: 'bocadillo',
            name: t('Crea tu propio Bocadillo', 'Build Your Own Bagel or Croissant Sandwich'),
            price: 9,
            steps: [
              t('Escoge bagel o croissant.', 'Choose bagel or croissant.'),
              step('Escoge tu proteína', 'Choose your protein', PROTEINS_BKF),
              step('Escoge tu queso', 'Choose your cheese', CHEESES_5),
            ],
            addons: [{ text: t('Huevo frito o revuelto adicional', 'Add a fried or scrambled egg'), price: 1 }],
          },
          {
            id: 'croissant-guayaba',
            name: t('Croissant de Guayaba y Queso', 'Guava & Cheese Croissant'),
            price: 6,
            desc: t(
              'Croissant con nuestra salsa casera de queso crema y rica pasta de guayaba.',
              'Croissant with our house cream-cheese sauce and sweet guava paste.',
            ),
          },
          {
            id: 'tostadas-queso',
            name: t('Tostadas de queso', 'Cheese Toast'),
            price: 4,
            steps: [
              t(
                'Escoge pan criollo integral, croissant o bagel. Incluye papitas.',
                'Choose whole-wheat Puerto Rican bread, croissant or bagel. Comes with chips.',
              ),
              step('Escoge tu queso', 'Choose your cheese', CHEESES_5),
            ],
            addons: [{ text: t('Cambia a queso crema', 'Switch to cream cheese'), price: 0.75 }],
          },
          {
            id: 'tostadas-mantequilla',
            name: t('Tostadas con mantequilla', 'Buttered Toast'),
            price: 3,
            desc: t(
              'Escoge pan criollo integral, croissant o bagel. Incluye papitas (chips).',
              'Choose whole-wheat Puerto Rican bread, croissant or bagel. Comes with chips.',
            ),
          },
        ],
      },
      {
        id: 'acompanantes',
        title: t('Acompañantes', 'Sides'),
        display: t('Pa’ acompañar', 'On the side'),
        kind: 'list',
        rows: [
          { name: t('Dos huevos fritos o revueltos', 'Two eggs, fried or scrambled'), price: 6.5 },
          { name: t('Hashbrown', 'Hash brown'), price: 2 },
          { name: t('Tres rodajas de pan con mantequilla', 'Three slices of buttered bread'), price: 1 },
          { name: t('Tocineta, salchicha o jamón', 'Bacon, sausage or ham'), price: 3 },
          { name: t('Papas salteadas', 'Sautéed potatoes'), price: 4.5 },
          { name: t('Rodajas de aguacate', 'Avocado slices'), price: 3 },
          { name: t('1/2 waffle', '1/2 waffle'), price: 6 },
          { name: t('Un pancake o tostada francesa', 'One pancake or French toast'), price: 6 },
          { name: t('Dos pancakes o tostadas francesas', 'Two pancakes or French toasts'), price: 10 },
          { name: t('Ensalada de frutas con granola', 'Fruit salad with granola'), price: 6 },
          { name: t('Side de ensalada verde', 'Side green salad'), price: 6 },
          { name: t('Arroz blanco', 'White rice'), price: 3 },
          { name: t('Arroz blanco y habichuelas', 'White rice and beans'), price: 3.5 },
          { name: t('Arroz Jungle’s', 'Jungle’s house rice'), price: 3.5 },
          { name: t('Arroz mamposteao', 'Arroz mamposteao (rice stir-fried with stewed beans)'), price: 3.5 },
          { name: t('Habichuelas', 'Stewed beans'), price: 2.5 },
        ],
      },
    ],
  },

  // =====================================================================
  {
    id: 'almuerzo',
    title: t('Almuerzo', 'Lunch'),
    display: t('Pa’l almuerzo', 'Lunch time'),
    kicker: t('¡Todo el día!', 'All day!'),
    sections: [
      {
        id: 'sopas',
        title: t('Sopas', 'Soups'),
        display: t('Sopitas del día', 'Soups of the day'),
        kind: 'cards',
        items: [
          {
            id: 'sopas-del-dia',
            name: t('Sopas del día', 'Soups of the Day'),
            sizes: [
              { label: '12oz', price: 6 },
              { label: '16oz', price: 8 },
            ],
            image: 'sopa',
            imageAlt: t('Sopa de calabaza servida con pan tostado', 'Pumpkin soup served with toasted bread'),
            desc: t('Pregunta por la disponibilidad de nuestras sopas del día:', 'Ask which of our soups are available today:'),
            chips: [
              { label: t('Calabaza', 'Pumpkin'), veg: true },
              { label: t('Lentejas', 'Lentil'), veg: true },
              { label: t('Brócoli & Queso', 'Broccoli & Cheese') },
            ],
          },
        ],
      },
      {
        id: 'platos-almuerzo',
        title: t('Platos', 'Plates'),
        display: t('Platos', 'Plates'),
        kind: 'cards',
        items: [
          {
            id: 'hippo-burger',
            name: t('Hippo Veggie Burger', 'Hippo Veggie Burger'),
            price: 13,
            tags: ['veg'],
            image: 'hippo-burger',
            imageAlt: t('Burger vegetariana con papas salteadas', 'Veggie burger with sautéed potatoes'),
            desc: t(
              'Nuestro empanado casero de habichuelas o garbanzos en forma de burger, con espinaca, tomate y aguacate. Acompañado de nuestras papas salteadas.',
              'Our house-made breaded bean or chickpea patty with spinach, tomato and avocado. Served with our sautéed potatoes.',
            ),
            notes: [t('Puedes añadir el queso a tu gusto (no es opción vegana).', 'Cheese can be added (not vegan).')],
          },
          {
            id: 'hamburger-amazonico',
            name: t('Hamburger Amazónico', 'Amazonian Burger'),
            price: 13,
            desc: t(
              'Nuestro hamburger marinado y hecho en casa, con lechuga, tomate, cebolla caramelizada, aguacate y nuestra mayonesa de la casa. Acompañado de nuestras papas salteadas.',
              'Our house-made marinated burger with lettuce, tomato, caramelized onion, avocado and house mayo. Served with our sautéed potatoes.',
            ),
            steps: [step('Escoge tu queso', 'Choose your cheese', CHEESES_5)],
          },
          {
            id: 'quesadilla',
            name: t('Quesadilla Jungle’s', 'Jungle’s Quesadilla'),
            tiersTitle: t('Escoge tu relleno', 'Choose your filling'),
            tiers: [
              { label: t('Solo queso', 'Cheese only'), price: 8 },
              { label: t('Habichuelas', 'Beans'), price: 10 },
              { label: t('Vegetales', 'Vegetables'), price: 12 },
              { label: t('Pollo o pavo', 'Chicken or turkey'), price: 13 },
              { label: CHURRASCO, price: 22 },
            ],
            notes: [
              t('Incluye sour cream, guacamole y pico de gallo por el lado.', 'Served with sour cream, guacamole and pico de gallo on the side.'),
            ],
            addons: [{ text: t('Todos los vegetales que quieras', 'All the veggies you want'), price: 2.5 }],
          },
        ],
      },
      {
        id: 'ensaladas',
        title: t('Ensaladas', 'Salads'),
        display: t('Algo fresquecito', 'Something fresh'),
        kind: 'cards',
        items: [
          {
            id: 'ensalada-wonder',
            name: t('Ensalada Wonder', 'Wonder Salad'),
            desc: t(
              'Nuestra Ensalada Jungle’s salteada completa junto con papas y tu proteína preferida. Cubierta de queso parmesano y aguacate. Servida caliente.',
              'Our Jungle’s Salad, fully sautéed with potatoes and your choice of protein. Topped with parmesan and avocado. Served warm.',
            ),
            tiersTitle: t('Escoge tu proteína', 'Choose your protein'),
            tiers: [
              { label: t('Sin proteína', 'No protein'), price: 12, veg: true },
              { label: t('Pollo o pavo', 'Chicken or turkey'), price: 15 },
              { label: t('Veggie de habichuela o garbanzo', 'Bean or chickpea veggie'), price: 15, veg: true },
              { label: SALMON, price: 18 },
              { label: BACALAO, price: 18 },
              { label: CHURRASCO, price: 22 },
            ],
            stepsAfter: [step('Escoge tu aderezo', 'Choose your dressing', DRESSINGS)],
            notes: [
              t('Acompañada de dos rueditas de pan con mantequilla de ajo de la casa.', 'Served with two rounds of bread with house garlic butter.'),
            ],
          },
          {
            id: 'ensalada-jungles',
            name: t('Ensalada Jungle’s', 'Jungle’s Salad'),
            desc: t(
              'Nuestra ensalada de la casa con lechuga, tomate, brócoli, setas, zanahoria, almendras, cranberries, espinaca, aguacate y queso parmesano.',
              'Our house salad with lettuce, tomato, broccoli, mushrooms, carrot, almonds, cranberries, spinach, avocado and parmesan.',
            ),
            tiersTitle: t('Escoge tu proteína', 'Choose your protein'),
            tiers: [
              { label: t('Sin proteína', 'No protein'), price: 10, veg: true },
              { label: t('Pollo o pavo', 'Chicken or turkey'), price: 13 },
              { label: t('Veggie de habichuela o garbanzo', 'Bean or chickpea veggie'), price: 13, veg: true },
              { label: SALMON, price: 16 },
              { label: BACALAO, price: 16 },
              { label: CHURRASCO, price: 22 },
            ],
            stepsAfter: [step('Escoge tu aderezo', 'Choose your dressing', DRESSINGS)],
            notes: [
              t('Acompañada de dos rueditas de pan con mantequilla de ajo de la casa.', 'Served with two rounds of bread with house garlic butter.'),
            ],
          },
        ],
      },
      {
        id: 'creaciones-almuerzo',
        title: t('Creaciones', 'Creations'),
        display: t('A tu manera', 'Your way'),
        kind: 'cards',
        items: [
          {
            id: 'plato-criollo',
            name: t('Crea tu Plato Criollo', 'Build Your Criollo Plate'),
            tiersTitle: t('Escoge tu proteína', 'Choose your protein'),
            tiers: [
              {
                label: POLLO,
                price: 13,
                note: t(
                  'A la plancha con salsa de mantequilla, cebolla y pimientos; a la milanesa con salsa marinara y provolone; o a la carbonara con bacon y provolone.',
                  'Grilled with butter sauce, onions and peppers; Milanese with marinara and provolone; or carbonara with bacon and provolone.',
                ),
              },
              { label: PAVO, price: 13 },
              { label: VEGGIE_PATTY, price: 13, veg: true },
              { label: SALMON, price: 16 },
              { label: BACALAO, price: 16 },
              { label: CHURRASCO, price: 22 },
            ],
            stepsAfter: [
              t(
                'Escoge tu acompañante: arroz blanco solo, arroz con habichuelas, arroz mamposteao, arroz Jungle’s o papas salteadas.',
                'Choose your side: white rice, rice and beans, arroz mamposteao, Jungle’s house rice or sautéed potatoes.',
              ),
              step('Escoge tu aderezo', 'Choose your dressing', DRESSINGS_BUTTER),
            ],
            notes: [
              t(
                'Todo plato incluye un side de nuestra ensalada de la casa y una rodaja de pan con ajo de la casa.',
                'Every plate comes with a side of our house salad and a slice of house garlic bread.',
              ),
            ],
          },
          {
            id: 'pasta',
            name: t('Crea tu Propia Pasta', 'Build Your Own Pasta'),
            image: 'pasta',
            imageAlt: t('Pasta farfalle con tocineta y salsa cremosa', 'Farfalle pasta with bacon and creamy sauce'),
            steps: [
              t(
                'Escoge tu pasta: penne, farfalle, penne integral o gnocchi. El gnocchi incluye setas, cebolla y aguacate.',
                'Choose your pasta: penne, farfalle, whole-wheat penne or gnocchi. Gnocchi comes with mushrooms, onion and avocado.',
              ),
              t(
                'Escoge tu salsa: alfredo, carbonara, marinara, pesto, rosini o aglio e olio.',
                'Choose your sauce: alfredo, carbonara, marinara, pesto, rosini or aglio e olio.',
              ),
            ],
            tiersTitle: t('Escoge tu proteína', 'Choose your protein'),
            tiers: [
              { label: t('Vegetales', 'Vegetables'), price: 10, veg: true },
              { label: t('Atún', 'Tuna'), price: 12 },
              { label: POLLO, price: 13 },
              { label: PAVO, price: 13 },
              { label: VEGGIE_PATTY, price: 13, veg: true },
              { label: SALMON, price: 16 },
              { label: BACALAO, price: 16 },
              { label: CHURRASCO, price: 22 },
            ],
            addons: [
              {
                text: t(
                  'Todos los vegetales que quieras: cebolla, tomates, pimientos, espinaca, brócoli, setas, jalapeño, aceitunas negras y/o zanahoria',
                  'All the veggies you want: onion, tomatoes, peppers, spinach, broccoli, mushrooms, jalapeño, black olives and/or carrot',
                ),
                price: 2.5,
              },
            ],
            notes: [
              t(
                'Incluye queso parmesano encima y dos rodajas de pan con ajo de la casa.',
                'Topped with parmesan and served with two slices of house garlic bread.',
              ),
            ],
          },
          {
            id: 'sandwich-wrap',
            name: t('Crea tu propio Sándwich o Wrap', 'Build Your Own Sandwich or Wrap'),
            steps: [
              t(
                'Escoge tu pan: pan criollo integral, pan pita, plantilla regular, plantilla integral o plantilla de espinaca.',
                'Choose your bread: whole-wheat Puerto Rican bread, pita, regular wrap, whole-wheat wrap or spinach wrap.',
              ),
            ],
            tiersTitle: t('Escoge tu proteína', 'Choose your protein'),
            tiers: [
              { label: t('Vegetales', 'Vegetables'), price: 10, veg: true },
              { label: t('Jamón bolo o jamón de pavo', 'Ham or turkey ham'), price: 12 },
              { label: t('Tocineta', 'Bacon'), price: 12 },
              { label: t('Salchicha', 'Sausage'), price: 12 },
              { label: t('Atún', 'Tuna'), price: 12 },
              { label: POLLO, price: 13 },
              { label: PAVO, price: 13 },
              { label: VEGGIE_PATTY, price: 13, veg: true },
              { label: SALMON, price: 16 },
              { label: BACALAO, price: 16 },
              { label: CHURRASCO, price: 22 },
            ],
            stepsAfter: [
              step('Escoge tu queso', 'Choose your cheese', CHEESES_5),
              t(
                'Escoge tus vegetales: lechuga, tomate, espinaca, cebolla, pimientos, brócoli, setas, zanahoria, aceitunas negras o jalapeño.',
                'Choose your veggies: lettuce, tomato, spinach, onion, peppers, broccoli, mushrooms, carrot, black olives or jalapeño.',
              ),
              step('Escoge tu aderezo', 'Choose your dressing', DRESSINGS_BUTTER),
            ],
          },
        ],
      },
    ],
  },
];

// =====================================================================
// Bebidas (no prices on the printed menu; ask your server)
export const drinks = {
  id: 'bebidas',
  title: t('Bebidas', 'Drinks'),
  display: t('Pa’ tomar', 'Something to sip'),
  hot: {
    title: t('Cafecito', 'Cafecito'),
    label: t('Bebidas calientes', 'Hot drinks'),
    sizes: ['4oz', '8oz', '12oz'],
    rows: [
      { name: t('Espresso', 'Espresso'), sizes: ['4oz'] },
      { name: t('Macchiato', 'Macchiato'), sizes: ['4oz'] },
      { name: t('Cortado', 'Cortado'), sizes: ['4oz'] },
      { name: t('Latte', 'Latte'), sizes: ['8oz', '12oz'] },
      { name: t('Capuchino tradicional', 'Classic cappuccino'), sizes: ['8oz', '12oz'] },
      { name: t('Capuchino con whipped cream y canela', 'Cappuccino with whipped cream & cinnamon'), sizes: ['8oz', '12oz'], fav: true },
      { name: t('Americano', 'Americano'), sizes: ['8oz', '12oz'] },
      { name: t('Chocolate caliente (Ghirardelli)', 'Hot chocolate (Ghirardelli)'), sizes: ['8oz', '12oz'] },
      { name: t('Chai latte', 'Chai latte'), sizes: ['8oz', '12oz'] },
      { name: t('Matcha', 'Matcha'), sizes: ['8oz', '12oz'] },
    ],
  },
  cold: {
    title: t('Bien frías', 'Ice cold'),
    label: t('Bebidas frías', 'Cold drinks'),
    sizes: ['12oz'],
    rows: [
      { name: t('Iced latte', 'Iced latte'), sizes: ['12oz'] },
      { name: t('Iced americano', 'Iced americano'), sizes: ['12oz'] },
      { name: t('Chai frío', 'Iced chai'), sizes: ['12oz'] },
      { name: t('Chocolate frío', 'Iced chocolate'), sizes: ['12oz'] },
      { name: t('Frozen latte', 'Frozen latte'), sizes: ['12oz'] },
      { name: t('Frozen chai', 'Frozen chai'), sizes: ['12oz'] },
    ],
  },
  flavors: {
    title: t('Añade sabor', 'Add a flavor'),
    price: 0.85,
    list: [
      'Hazelnut', 'Praline', t('Coco', 'Coconut'), t('Lavanda', 'Lavender'), t('Vainilla', 'Vanilla'), 'French vanilla',
      'Amaretto', 'Pistachio', t('Chocolate (Ghirardelli)', 'Chocolate (Ghirardelli)'),
      t('Chocolate blanco (Ghirardelli)', 'White chocolate (Ghirardelli)'), t('Caramelo', 'Caramel'), 'Pumpkin spice',
    ] as (string | L)[],
  },
  milks: {
    title: t('Leches disponibles', 'Milk options'),
    text: t('Leche de almendra, leche de avena y leche de vaca.', 'Almond milk, oat milk and cow’s milk.'),
    note: t('Leches vegetales tienen costo adicional.', 'Plant-based milks cost extra.'),
  },
  shakes: {
    title: t('Batidas o Frappés', 'Smoothies & Frappés'),
    size: '12oz',
    fruitsTitle: t('Frutas a escoger', 'Choose your fruit'),
    fruits: [t('Fresas', 'Strawberry'), t('Papaya', 'Papaya'), t('Mango', 'Mango'), t('Piña', 'Pineapple'), t('Guineo', 'Banana')],
    specials: [
      { name: t('Verde que te quiero verde', 'Verde que te quiero verde'), desc: t('Espinaca y frutas amarillas.', 'Spinach and yellow fruits.') },
      { name: t('Batida de Nutella', 'Nutella shake') },
    ],
    sweeteners: t('Endulzantes: miel, agave, azúcar morena o Splenda.', 'Sweeteners: honey, agave, brown sugar or Splenda.'),
  },
  juices: {
    title: t('Jugos naturales', 'Fresh juices'),
    list: [
      t('China', 'Orange (china)'),
      t('Parcha', 'Passion fruit (parcha)'),
      t('Acerola', 'Acerola cherry'),
      t('Limón', 'Lemonade'),
      t('Limón jengibre', 'Ginger lemonade'),
      t('Toronja rosada', 'Pink grapefruit'),
    ],
  },
  askPrices: t('Pregunta a tu mesero por los precios de bebidas.', 'Ask your server for drink prices.'),
};
