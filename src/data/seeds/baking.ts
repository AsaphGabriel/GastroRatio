import { Recipe } from '../../domain/schemas/recipe.schema.js';

/**
 * Módulo de sementes: Panificação, Pães, Pizzas e Bolos Clássicos.
 * Todas as receitas aqui utilizam isBakingRecipe=true e base de farinha/polvilho/fubá calibrada em gramas.
 */
export const SEED_BAKING_RECIPES: Recipe[] = [
  {
    id: 'rec-01',
    title: 'Pão Caseiro de Forma Simples',
    description: 'Pão fofinho de forma inglesa com hidratação de 60% e miolo macio.',
    baseYield: 8,
    yieldUnit: 'fatias',
    prepTimeMinutes: 20,
    cookTimeMinutes: 35,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-01-1', name: 'Farinha de Trigo', amount: 450, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-01-2', name: 'Água', amount: 270, unit: 'g', isStaple: true, category: 'liquid', bakersPercentage: 60 },
      { id: 'ing-01-3', name: 'Óleo Vegetal', amount: 27, unit: 'g', isStaple: true, category: 'fat_oil', bakersPercentage: 6 },
      { id: 'ing-01-4', name: 'Açúcar', amount: 22, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 5 },
      { id: 'ing-01-5', name: 'Sal', amount: 9, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 },
      { id: 'ing-01-6', name: 'Fermento Biológico Seco', amount: 7, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 1.5 }
    ],
    steps: [
      'Em uma tigela, misture a água morna, o fermento biológico e o açúcar. Aguarde 5 minutos até espumar.',
      'Adicione a farinha de trigo, o óleo vegetal e o sal. Sove por 10 minutos até obter uma massa lisa e elástica.',
      'Cubra e deixe fermentar por 45 a 60 minutos (ou ajuste o fermento pelo calculador dinâmico conforme o tempo desejado) até dobrar de volume.',
      'Modele no formato de pão de forma, coloque em forma untada, aguarde mais 30 minutos e asse a 180 °C por 35 minutos até dourar.'
    ],
    tags: ['pão', 'panificação', 'café da manhã']
  },
  {
    id: 'rec-02',
    title: 'Massa de Pizza de Frigideira ou Tabuleiro',
    description: 'Massa prática de pizza com 62% de hidratação e cobertura clássica de molho e mussarela.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-02-1', name: 'Farinha de Trigo', amount: 300, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-02-2', name: 'Água', amount: 186, unit: 'g', isStaple: true, category: 'liquid', bakersPercentage: 62 },
      { id: 'ing-02-3', name: 'Azeite', amount: 12, unit: 'g', isStaple: true, category: 'fat_oil', bakersPercentage: 4 },
      { id: 'ing-02-4', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 },
      { id: 'ing-02-5', name: 'Açúcar', amount: 6, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 2 },
      { id: 'ing-02-6', name: 'Fermento Biológico Seco', amount: 3, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 1 },
      { id: 'ing-02-7', name: 'Queijo Mussarela', amount: 150, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-02-8', name: 'Molho de Tomate', amount: 80, unit: 'g', isStaple: false, category: 'vegetable' }
    ],
    steps: [
      'Para a massa, misture a farinha, o fermento, o açúcar, o sal e o azeite. Acrescente a água aos poucos e sove por 5 minutos até ficar lisa.',
      'Deixe a massa descansar coberta por 30 a 45 minutos (ou use o calculador dinâmico de fermento para descanso mais longo).',
      'Divida em discos e abra bem fino sobre a bancada enfarinhada.',
      'Doure um lado na frigideira em fogo baixo, vire o disco, espalhe a cobertura (molho de tomate e queijo mussarela) e tampe até o queijo derreter.'
    ],
    tags: ['pizza', 'panificação', 'lanche', 'rápido']
  },
  {
    id: 'rec-03',
    title: 'Pão de Queijo Mineiro de Polvilho e Mussarela',
    description: 'Pão de queijo escaldado, crocante por fora e macio por dentro.',
    baseYield: 20,
    yieldUnit: 'unidades',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-03-1', name: 'Polvilho Doce', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-03-2', name: 'Queijo Mussarela', amount: 150, unit: 'g', isStaple: false, category: 'dairy', bakersPercentage: 60 },
      { id: 'ing-03-3', name: 'Leite', amount: 125, unit: 'g', isStaple: false, category: 'liquid', bakersPercentage: 50 },
      { id: 'ing-03-4', name: 'Ovos', amount: 100, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 40 },
      { id: 'ing-03-5', name: 'Óleo Vegetal', amount: 60, unit: 'g', isStaple: true, category: 'fat_oil', bakersPercentage: 24 },
      { id: 'ing-03-6', name: 'Sal', amount: 5, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 }
    ],
    steps: [
      'Ferva o leite com o óleo vegetal e o sal em uma panelinha.',
      'Despeje a mistura fervente sobre o polvilho doce em uma tigela para escaldar, mexendo bem até amornar.',
      'Adicione os ovos um a um incorporando bem e, por fim, misture o queijo mussarela ralado.',
      'Modele bolinhas com as mãos levemente untadas e asse em forno pré-aquecido a 200 °C por 25 minutos.'
    ],
    tags: ['pão de queijo', 'panificação', 'sem glúten', 'café']
  },
  {
    id: 'rec-04',
    title: 'Pão de Minuto sem Fermento Biológico',
    description: 'Pãozinho rápido de fermento químico pronto em 25 minutos para o café.',
    baseYield: 8,
    yieldUnit: 'unidades',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-04-1', name: 'Farinha de Trigo', amount: 240, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-04-2', name: 'Leite', amount: 120, unit: 'g', isStaple: false, category: 'liquid', bakersPercentage: 50 },
      { id: 'ing-04-3', name: 'Manteiga', amount: 36, unit: 'g', isStaple: false, category: 'fat_oil', bakersPercentage: 15 },
      { id: 'ing-04-4', name: 'Fermento Químico', amount: 10, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 4.2 },
      { id: 'ing-04-5', name: 'Açúcar', amount: 6, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 2.5 },
      { id: 'ing-04-6', name: 'Sal', amount: 5, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 }
    ],
    steps: [
      'Misture a farinha, o fermento químico, o açúcar e o sal em uma tigela.',
      'Esfarele a manteiga nos secos com as pontas dos dedos e dê o ponto da massa com o leite sem sovar demais.',
      'Modele bolinhas e asse a 200 °C por 15 minutos até dourar levemente.'
    ],
    tags: ['pão', 'panificação', 'rápido', 'café']
  },
  {
    id: 'rec-05',
    title: 'Bolo Caseiro de Cenoura com Calda de Chocolate',
    description: 'O clássico bolo macio de liquidificador com cobertura açucarada de chocolate.',
    baseYield: 8,
    yieldUnit: 'fatias',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-05-1', name: 'Farinha de Trigo', amount: 240, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-05-2', name: 'Cenoura', amount: 200, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-05-3', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-05-4', name: 'Óleo Vegetal', amount: 160, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-05-5', name: 'Açúcar', amount: 300, unit: 'g', isStaple: true, category: 'sugar_sweetener' },
      { id: 'ing-05-6', name: 'Fermento Químico', amount: 12, unit: 'g', isStaple: false, category: 'leavening' },
      { id: 'ing-05-7', name: 'Achocolatado', amount: 80, unit: 'g', isStaple: false, category: 'sugar_sweetener' },
      { id: 'ing-05-8', name: 'Manteiga', amount: 20, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-05-9', name: 'Leite', amount: 45, unit: 'g', isStaple: false, category: 'liquid' }
    ],
    steps: [
      'Para a massa: bata no liquidificador a cenoura picada, os ovos e o óleo vegetal por 2 minutos até ficar bem liso.',
      'Transfira para uma tigela, junte 220 g do açúcar e a farinha de trigo peneirada, misturando suavemente. Incorpore o fermento químico por último.',
      'Asse em forma untada e enfarinhada a 180 °C por 40 minutos (teste do palito seco).',
      'Para a calda: leve ao fogo baixo o restante do açúcar (80 g), o achocolatado, a manteiga e o leite, mexendo até ferver e encorpar levemente. Despeje quente sobre o bolo.'
    ],
    tags: ['bolo', 'doce', 'confeitaria', 'sobremesa']
  },
  {
    id: 'rec-06',
    title: 'Bolo Simples de Fubá com Erva-Doce',
    description: 'Bolo caipira fofinho tradicional de liquidificador com aroma de erva-doce.',
    baseYield: 8,
    yieldUnit: 'fatias',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-06-1', name: 'Fubá', amount: 150, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-06-2', name: 'Farinha de Trigo', amount: 120, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-06-3', name: 'Açúcar', amount: 250, unit: 'g', isStaple: true, category: 'sugar_sweetener' },
      { id: 'ing-06-4', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-06-5', name: 'Leite', amount: 240, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-06-6', name: 'Óleo Vegetal', amount: 100, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-06-7', name: 'Fermento Químico', amount: 12, unit: 'g', isStaple: false, category: 'leavening' },
      { id: 'ing-06-8', name: 'Erva-doce', amount: 5, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Bata ovos, leite, óleo vegetal e açúcar no liquidificador até ficar homogêneo.',
      'Transfira para uma tigela e misture o fubá e a farinha de trigo até formar massa lisa.',
      'Agregue o fermento químico e as sementes de erva-doce delicadamente.',
      'Despeje em forma untada com furo central e asse a 180 °C por 35 minutos.'
    ],
    tags: ['bolo', 'doce', 'fubá', 'café']
  },
  {
    id: 'rec-26',
    title: 'Massa de Pizza de Forno (Hidratação 60%)',
    description: 'Massa clássica de pizza com 60% de hidratação, preparada à mão ou com apoio de batedeira planetária, compatível com fermentação rápida ou longa.',
    baseYield: 2,
    yieldUnit: 'discos médios (~410 g)',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-26-1', name: 'Farinha de Trigo', amount: 500, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-26-2', name: 'Água', amount: 300, unit: 'g', isStaple: true, category: 'liquid', bakersPercentage: 60 },
      { id: 'ing-26-3', name: 'Azeite', amount: 15, unit: 'g', isStaple: true, category: 'fat_oil', bakersPercentage: 3 },
      { id: 'ing-26-4', name: 'Sal', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 },
      { id: 'ing-26-5', name: 'Fermento Biológico Seco', amount: 3, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 0.6 }
    ],
    steps: [
      'Misture a farinha, o sal e o fermento em uma tigela grande. Acrescente a água aos poucos (use o calculador dinâmico de fermento acima para ajustar a quantidade conforme o tempo e a temperatura) e misture até hidratar toda a farinha. Deixe descansar 15 minutos coberta para a farinha absorver a água e facilitar a sova.',
      'Junte o azeite e sove à mão sobre a bancada por 8 a 10 minutos até a massa ficar lisa e elástica. Se usar batedeira planetária doméstica com gancho, trabalhe sempre em velocidade baixa (1 a 2) por cerca de 5 minutos, pausando para soltar a massa do gancho se ela começar a girar inteira sem dobrar, e finalize com 2 a 3 minutos de sova manual na bancada.',
      'Primeira fermentação em bloco: forme uma bola, unte levemente a tigela com azeite, cubra bem com plástico ou tampa (evite pano direto para não ressecar) e deixe dobrar de volume conforme o tempo escolhido (cerca de 2h a 5h em temperatura ambiente ou 24h na geladeira).',
      'Divida a massa em 2 porções iguais (~410 g cada), boleie puxando as bordas para baixo até criar tensão na superfície e deixe descansar cobertas por 40 minutos a 2 horas para o glúten relaxar antes de abrir. Não sove novamente após fermentar.',
      'Pré-aqueça o forno na temperatura máxima (250 °C ou mais) por pelo menos 20 minutos. Abra cada disco com as mãos sobre farinha ou fubá empurrando o ar do centro para a borda, recheie e asse por 10 a 15 minutos até a borda dourar.'
    ],
    tags: ['pizza', 'massa', 'panificação', 'forno']
  },
  {
    id: 'rec-43',
    title: 'Pão de Hambúrguer Brioche Macio',
    description: 'Pão enriquecido com manteiga e ovos, miolo algodonado e casca dourada para hambúrguer artesanal.',
    baseYield: 8,
    yieldUnit: 'pães (~115 g)',
    prepTimeMinutes: 30,
    cookTimeMinutes: 18,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-43-1', name: 'Farinha de Trigo', amount: 500, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-43-2', name: 'Leite', amount: 240, unit: 'g', isStaple: false, category: 'liquid', bakersPercentage: 48 },
      { id: 'ing-43-3', name: 'Ovos', amount: 100, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 20 },
      { id: 'ing-43-4', name: 'Manteiga', amount: 60, unit: 'g', isStaple: false, category: 'fat_oil', bakersPercentage: 12 },
      { id: 'ing-43-5', name: 'Açúcar', amount: 40, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 8 },
      { id: 'ing-43-6', name: 'Sal', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 },
      { id: 'ing-43-7', name: 'Fermento Biológico Seco', amount: 7, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 1.4 }
    ],
    steps: [
      'Misture a farinha, o açúcar, o sal e o fermento biológico seco em uma tigela grande (use o calculador dinâmico acima caso deseje fermentação lenta na geladeira).',
      'Junte o leite morno e os ovos, misture até formar massa homogênea e sove por 5 minutos.',
      'Adicione a manteiga em ponto pomada aos poucos e sove por mais 8 a 10 minutos até a massa ficar lisa, brilhante e elástica.',
      'Deixe fermentar coberta por 60 a 90 minutos até dobrar de volume. Divida em 8 porções (~115 g), boleie firme e acomode em assadeira com espaço entre elas.',
      'Aguarde crescer novamente por 40 a 50 minutos, pincele com gema e leite se desejar e asse a 190 °C por 16 a 18 minutos até dourar.'
    ],
    tags: ['pão', 'brioche', 'hambúrguer', 'panificação']
  },
  {
    id: 'rec-46',
    title: 'Pão Francês Caseiro Rústico',
    description: 'Pão magro de casca crocante e miolo leve com 65% de hidratação e vapor no forno.',
    baseYield: 6,
    yieldUnit: 'pãezinhos (~140 g)',
    prepTimeMinutes: 25,
    cookTimeMinutes: 22,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-46-1', name: 'Farinha de Trigo', amount: 500, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-46-2', name: 'Água', amount: 325, unit: 'g', isStaple: true, category: 'liquid', bakersPercentage: 65 },
      { id: 'ing-46-3', name: 'Sal', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 },
      { id: 'ing-46-4', name: 'Açúcar', amount: 5, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 1 },
      { id: 'ing-46-5', name: 'Fermento Biológico Seco', amount: 5, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 1 }
    ],
    steps: [
      'Misture a farinha, o sal, o açúcar e o fermento biológico seco. Acrescente a água aos poucos até hidratar toda a massa e deixe descansar 15 minutos.',
      'Sove por 10 minutos até desenvolver bem o glúten (massa lisa que não rasga fácil).',
      'Deixe fermentar em bloco coberta por 1h30 a 2h (ou ajuste o fermento pelo calculador dinâmico para fermentação fria).',
      'Divida em 6 porções (~140 g), modele filões enrolando firme e acomode com a emenda para baixo em assadeira enfarinhada. Deixe crescer por 45 minutos.',
      'Pré-aqueça o forno a 230 °C com uma forma vazia no fundo. Faça um corte superficial no topo de cada pão, leve ao forno, despeje 100 ml de água fervente na forma de baixo para gerar vapor e asse por 20 a 22 minutos.'
    ],
    tags: ['pão', 'panificação', 'rústico', 'café da manhã']
  }
];
