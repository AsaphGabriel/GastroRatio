import { Recipe } from '../../domain/schemas/recipe.schema.js';

/**
 * Módulo de sementes: Lanches, Salgados, Petiscos e Frituras Clássicas.
 */
export const SEED_SNACKS_RECIPES: Recipe[] = [
  {
    id: 'rec-42',
    title: 'Hambúrguer Artesanal Suculento',
    description: 'Disco alto de carne moída selado em chapa quente com crosta caramelizada e queijo derretido.',
    baseYield: 2,
    yieldUnit: 'hambúrgueres (~200 g)',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-42-1', name: 'Carne Moída', amount: 400, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-42-2', name: 'Queijo Cheddar', amount: 60, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-42-3', name: 'Manteiga', amount: 15, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-42-4', name: 'Tomate', amount: 60, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-42-5', name: 'Alface', amount: 30, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-42-6', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-42-7', name: 'Pimenta-do-reino', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Divida a carne moída (preferencialmente blend com ~20% de gordura, como acém com peito) em 2 porções de 200 g e modele discos firmes sem apertar demais. Pressione levemente o centro com o polegar para não estufar.',
      'Tempere a superfície com sal e pimenta-do-reino apenas segundos antes de levar à chapa ou frigideira de ferro fumegante.',
      'Sele por 3 minutos sem mexer até criar crosta dourada, vire o disco, coloque o queijo cheddar por cima e abafe com tampa por 2 a 3 minutos até derreter.',
      'Deixe a carne descansar 2 minutos em prato aquecido enquanto sela os pães com a manteiga. Monte com alface e tomate.'
    ],
    tags: ['hambúrguer', 'lanche', 'carne', 'salgado']
  },
  {
    id: 'rec-44',
    title: 'Coxinha de Frango com Massa Cozida',
    description: 'Salgado brasileiro clássico com massa macia de caldo temperado e recheio cremoso de frango.',
    baseYield: 16,
    yieldUnit: 'unidades',
    prepTimeMinutes: 45,
    cookTimeMinutes: 25,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-44-1', name: 'Farinha de Trigo', amount: 300, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-44-2', name: 'Caldo de Legumes', amount: 500, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-44-3', name: 'Manteiga', amount: 40, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-44-4', name: 'Peito de Frango', amount: 350, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-44-5', name: 'Requeijão', amount: 80, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-44-6', name: 'Farinha de Rosca', amount: 120, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-44-7', name: 'Ovos', amount: 100, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-44-8', name: 'Óleo Vegetal', amount: 400, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-44-9', name: 'Cebola', amount: 60, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-44-10', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-44-11', name: 'Sal', amount: 8, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Recheio: refogue cebola e alho, junte o frango cozido e desfiado, tempere com sal e misture o requeijão cremoso fora do fogo. Deixe esfriar.',
      'Massa cozida: ferva o caldo (pode usar o caldo do cozimento do frango) com a manteiga e o sal. Jogue a farinha de trigo de uma só vez e mexa vigorosamente em fogo baixo até formar uma bola lisa que desgruda da panela.',
      'Transfira a massa para a bancada untada e sove ainda morna até ficar completamente lisa e uniforme.',
      'Abra porções de massa na palma da mão, coloque o recheio frio e modele fechando bem no formato de gota sem deixar ar dentro.',
      'Passe nos ovos batidos e na farinha de rosca. Frite por imersão em óleo quente a 180 °C até dourar e escorra em papel-toalha.'
    ],
    tags: ['coxinha', 'salgado', 'frango', 'lanche', 'festa']
  },
  {
    id: 'rec-45',
    title: 'Pipoca de Panela Crocante',
    description: 'Pipoca sequinha e estalada na panela com aroma de manteiga sem murchar.',
    baseYield: 3,
    yieldUnit: 'porções',
    prepTimeMinutes: 2,
    cookTimeMinutes: 6,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-45-1', name: 'Milho de Pipoca', amount: 100, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-45-2', name: 'Óleo Vegetal', amount: 25, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-45-3', name: 'Manteiga', amount: 15, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-45-4', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Aqueça o óleo em panela alta com 3 grãos de milho de teste. Assim que os 3 estourarem, o óleo está na temperatura ideal.',
      'Despeje o restante do milho, mexa para envolver no óleo, tampe deixando uma fresta mínima para o vapor escapar e aguarde estourar agitando a panela ocasionalmente.',
      'Assim que os estouros espaçarem mais de 2 segundos, desligue o fogo e transfira imediatamente para uma tigela larga.',
      'Derreta a manteiga em fogo baixo, regue sobre a pipoca quente, polvilhe o sal fino e misture bem.'
    ],
    tags: ['pipoca', 'petisco', 'lanche', 'rápido']
  },
  {
    id: 'rec-47',
    title: 'Bolinho de Chuva Clássico com Canela',
    description: 'Bolinhos dourados e fofinhos passados no açúcar com canela para o café da tarde.',
    baseYield: 20,
    yieldUnit: 'unidades',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-47-1', name: 'Farinha de Trigo', amount: 240, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-47-2', name: 'Leite', amount: 180, unit: 'g', isStaple: false, category: 'liquid', bakersPercentage: 75 },
      { id: 'ing-47-3', name: 'Ovos', amount: 100, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 41.7 },
      { id: 'ing-47-4', name: 'Açúcar', amount: 100, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 41.7 },
      { id: 'ing-47-5', name: 'Fermento Químico', amount: 10, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 4.2 },
      { id: 'ing-47-6', name: 'Canela em Pó', amount: 5, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2.1 },
      { id: 'ing-47-7', name: 'Óleo Vegetal', amount: 300, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-47-8', name: 'Sal', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 0.8 }
    ],
    steps: [
      'Reserve 40 g do açúcar misturados com a canela em pó em um prato fundo para envolver os bolinhos prontos.',
      'Em uma tigela, bata os ovos com os 60 g restantes de açúcar e a pitada de sal. Junte o leite e a farinha de trigo peneirada até formar massa cremosa espessa.',
      'Incorpore o fermento químico suavemente por último.',
      'Aqueça o óleo em fogo médio (cerca de 170 °C; óleo quente demais queima por fora e deixa cru por dentro). Pingue colheradas de massa com auxílio de duas colheres.',
      'Frite até dourar por igual, escorra em papel-toalha e passe ainda mornos na mistura de açúcar e canela.'
    ],
    tags: ['bolinho de chuva', 'doce', 'lanche', 'café']
  }
];
