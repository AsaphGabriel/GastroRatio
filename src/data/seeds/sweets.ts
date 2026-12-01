import { Recipe } from '../../domain/schemas/recipe.schema.js';

/**
 * Módulo de sementes: Doces, Confeitaria, Cookies, Biscoitos e Sobremesas.
 * Inclui as receitas pessoais calibradas do acervo (Massa Sablée, Cookies Crocantes, Mailänderli, Sagu de Groselha)
 * e clássicos brasileiros de confeitaria.
 */
export const SEED_SWEETS_RECIPES: Recipe[] = [
  {
    id: 'rec-27',
    title: 'Massa Sablée com Gotas de Chocolate (Slice & Bake)',
    description: 'Biscoito amanteigado técnico de corte uniforme em rolo, textura que derrete na boca.',
    baseYield: 50,
    yieldUnit: 'cookies',
    prepTimeMinutes: 50,
    cookTimeMinutes: 10,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-27-1', name: 'Farinha de Trigo', amount: 500, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-27-2', name: 'Manteiga', amount: 360, unit: 'g', isStaple: false, category: 'fat_oil', bakersPercentage: 72 },
      { id: 'ing-27-3', name: 'Açúcar', amount: 180, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 36 },
      { id: 'ing-27-4', name: 'Ovos', amount: 110, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 22 },
      { id: 'ing-27-5', name: 'Gotas de Chocolate', amount: 180, unit: 'g', isStaple: false, category: 'sugar_sweetener', bakersPercentage: 36 },
      { id: 'ing-27-6', name: 'Essência de Baunilha', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 },
      { id: 'ing-27-7', name: 'Sal', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 0.4 }
    ],
    steps: [
      'Bata o açúcar refinado no liquidificador por 2 a 3 minutos até virar um pó bem fino (ou use açúcar de confeiteiro na mesma quantidade).',
      'Na batedeira com batedor plano (raquete), bata a manteiga em ponto pomada com o açúcar até obter um creme claro e bem fofo.',
      'Com a batedeira ligada, acrescente a baunilha e os ovos levemente batidos aos poucos, em fio contínuo, para emulsionar sem talhar.',
      'Desligue a batedeira, adicione a farinha peneirada, o sal e as gotas de chocolate e misture com espátula apenas até a farinha sumir, sem trabalhar a massa.',
      'Divida a massa em 2 cilindros de 4 a 5 cm de diâmetro envolvidos bem justos em plástico-filme e leve ao congelador por 30 a 40 minutos (ou geladeira por 2 horas) até firmar.',
      'Pré-aqueça o forno entre 170 °C e 180 °C. Fatie rodelas uniformes de 0,5 cm com faca afiada, distribua com 2 cm de espaço e asse por 8 a 10 minutos, retirando com o topo ainda claro e a base levemente dourada.'
    ],
    tags: ['cookie', 'sablée', 'biscoito', 'doce', 'confeitaria']
  },
  {
    id: 'rec-28',
    title: 'Cookies Tradicionais Crocantes com Gotas de Chocolate',
    description: 'Cookies clássicos com bordas douradas crocantes, centro macio e açúcar mascavo.',
    baseYield: 12,
    yieldUnit: 'cookies grandes (~50 g)',
    prepTimeMinutes: 35,
    cookTimeMinutes: 14,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-28-1', name: 'Farinha de Trigo', amount: 180, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-28-2', name: 'Manteiga', amount: 115, unit: 'g', isStaple: false, category: 'fat_oil', bakersPercentage: 63.9 },
      { id: 'ing-28-3', name: 'Açúcar Mascavo', amount: 100, unit: 'g', isStaple: false, category: 'sugar_sweetener', bakersPercentage: 55.6 },
      { id: 'ing-28-4', name: 'Açúcar', amount: 50, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 27.8 },
      { id: 'ing-28-5', name: 'Ovos', amount: 55, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 30.6 },
      { id: 'ing-28-6', name: 'Gotas de Chocolate', amount: 150, unit: 'g', isStaple: false, category: 'sugar_sweetener', bakersPercentage: 83.3 },
      { id: 'ing-28-7', name: 'Bicarbonato de Sódio', amount: 2, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 1.1 }
    ],
    steps: [
      'Em uma tigela, misture a manteiga derretida (já fria ao toque) com o açúcar mascavo e o açúcar refinado até homogeneizar.',
      'Adicione o ovo e bata com fouet ou garfo por 1 minuto até clarear levemente e ganhar cremosidade.',
      'Incorpore a farinha de trigo e o bicarbonato peneirados com espátula apenas até unir, sem bater demais. Misture as gotas de chocolate.',
      'Deixe a massa descansar na geladeira por 30 minutos para evitar que os cookies esparramem demais no forno.',
      'Pré-aqueça o forno a 180 °C, modele bolinhas de cerca de 50 g em assadeira forrada com papel-manteiga deixando espaço entre elas.',
      'Asse a 180 °C por 12 a 14 minutos até as bordas dourarem com o centro ainda macio. Deixe esfriar 10 minutos na própria assadeira para firmar.'
    ],
    tags: ['cookie', 'doce', 'chocolate', 'confeitaria']
  },
  {
    id: 'rec-29',
    title: 'Mailänderli (Biscoito Amanteigado Suíço)',
    description: 'Biscoito suíço tradicional perfumado com raspas de limão e pincelado com gema dourada.',
    baseYield: 40,
    yieldUnit: 'biscoitos',
    prepTimeMinutes: 90,
    cookTimeMinutes: 15,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-29-1', name: 'Farinha de Trigo', amount: 500, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-29-2', name: 'Manteiga', amount: 250, unit: 'g', isStaple: false, category: 'fat_oil', bakersPercentage: 50 },
      { id: 'ing-29-3', name: 'Açúcar', amount: 225, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 45 },
      { id: 'ing-29-4', name: 'Ovos', amount: 125, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 25 },
      { id: 'ing-29-5', name: 'Limão', amount: 15, unit: 'g', isStaple: false, category: 'vegetable', bakersPercentage: 3 },
      { id: 'ing-29-6', name: 'Leite', amount: 5, unit: 'g', isStaple: false, category: 'liquid', bakersPercentage: 1 },
      { id: 'ing-29-7', name: 'Sal', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 0.4 }
    ],
    steps: [
      'Separe 2 ovos inteiros (~105 g) para a massa e reserve 1 gema (~20 g) para pincelar no final.',
      'Na batedeira, bata a manteiga em ponto pomada com o açúcar e a pitada de sal por 3 a 5 minutos até ficar claro e fofo.',
      'Adicione os 2 ovos um a um batendo bem após cada adição e misture as raspas do limão (preferencialmente siciliano).',
      'Junte a farinha de trigo peneirada na velocidade mínima ou com espátula apenas até a massa se unir, sem sovar.',
      'Divida em 2 discos, embrulhe em plástico-filme e leve à geladeira por 1 a 2 horas até firmar bem.',
      'Pré-aqueça o forno a 200 °C. Abra a massa em bancada enfarinhada com 5 a 7 mm de espessura, corte nos formatos desejados e disponha na assadeira com papel-manteiga.',
      'Misture a gema reservada com o leite, pincele o topo dos biscoitos e asse a 200 °C por 10 a 15 minutos até dourar.'
    ],
    tags: ['biscoito', 'mailänderli', 'suíço', 'doce', 'confeitaria']
  },
  {
    id: 'rec-32',
    title: 'Sagu Tradicional de Groselha',
    description: 'Pérolas de mandioca translúcidas em calda aveludada de groselha com técnica de descarte de amido e abafamento.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-32-1', name: 'Sagu de Mandioca', amount: 100, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-32-2', name: 'Água', amount: 1250, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-32-3', name: 'Xarope de Groselha', amount: 180, unit: 'g', isStaple: false, category: 'sugar_sweetener' },
      { id: 'ing-32-4', name: 'Canela em Pó', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Ferva 1100 g da água em panela grande. Despeje o sagu seco direto do pacote na água já fervente (nunca lave antes nem coloque em água fria).',
      'Cozinhe em fogo médio por 15 a 20 minutos, mexendo a cada 2 minutos, até as pérolas ficarem quase transparentes com apenas um pontinho branco minúsculo no centro.',
      'Despeje em uma peneira grossa para descartar completamente a água viscosa inicial e dê um choque térmico rápido em água fria da torneira por 10 a 15 segundos.',
      'Na panela enxaguada, junte o xarope de groselha, os 150 g restantes de água limpa, a canela e o sagu escorrido. Cozinhe em fogo baixo por 3 a 5 minutos.',
      'Desligue o fogo, tampe bem a panela e deixe abafado por 15 a 20 minutos para o calor residual terminar o miolo sem desmanchar. Leve à geladeira por pelo menos 3 horas antes de servir.'
    ],
    tags: ['sagu', 'sobremesa', 'doce', 'tradicional']
  },
  {
    id: 'rec-33',
    title: 'Brigadeiro Clássico de Panela',
    description: 'O doce brasileiro mais famoso em ponto de enrolar cremoso e brilhante.',
    baseYield: 20,
    yieldUnit: 'unidades',
    prepTimeMinutes: 5,
    cookTimeMinutes: 12,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-33-1', name: 'Leite Condensado', amount: 395, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-33-2', name: 'Cacau em Pó', amount: 30, unit: 'g', isStaple: false, category: 'sugar_sweetener' },
      { id: 'ing-33-3', name: 'Manteiga', amount: 20, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-33-4', name: 'Chocolate Granulado', amount: 60, unit: 'g', isStaple: false, category: 'sugar_sweetener' }
    ],
    steps: [
      'Em uma panela de fundo grosso fora do fogo, dissolva o cacau em pó peneirado no leite condensado para não formar grumos.',
      'Adicione a manteiga e leve ao fogo médio-baixo mexendo sem parar com espátula de silicone, raspando fundo e laterais.',
      'Cozinhe por 10 a 12 minutos até o brigadeiro desgrudar totalmente do fundo da panela ao inclinar (ponto de bloco).',
      'Transfira para um prato untado, cubra com plástico-filme em contato e deixe esfriar completamente antes de enrolar e passar no granulado.'
    ],
    tags: ['brigadeiro', 'doce', 'sobremesa', 'festa']
  },
  {
    id: 'rec-34',
    title: 'Beijinho de Coco Tradicional',
    description: 'Docinho macio de leite condensado e coco ralado com toque cremoso.',
    baseYield: 20,
    yieldUnit: 'unidades',
    prepTimeMinutes: 5,
    cookTimeMinutes: 12,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-34-1', name: 'Leite Condensado', amount: 395, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-34-2', name: 'Coco Ralado', amount: 80, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-34-3', name: 'Manteiga', amount: 20, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-34-4', name: 'Creme de Leite', amount: 50, unit: 'g', isStaple: false, category: 'dairy' }
    ],
    steps: [
      'Reserve 30 g do coco ralado para finalizar. Na panela, junte o leite condensado, 50 g de coco ralado, a manteiga e o creme de leite.',
      'Cozinhe em fogo médio-baixo mexendo continuamente por 10 a 12 minutos até desgrudar do fundo da panela.',
      'Transfira para um prato untado, deixe esfriar em temperatura ambiente, enrole as bolinhas e passe no coco ralado reservado.'
    ],
    tags: ['beijinho', 'coco', 'doce', 'festa']
  },
  {
    id: 'rec-35',
    title: 'Brownie de Chocolate com Casquinha',
    description: 'Brownie denso e úmido por dentro com casquinha fina e brilhante no topo.',
    baseYield: 12,
    yieldUnit: 'quadrados',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-35-1', name: 'Farinha de Trigo', amount: 100, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-35-2', name: 'Chocolate Meio Amargo', amount: 200, unit: 'g', isStaple: false, category: 'sugar_sweetener', bakersPercentage: 200 },
      { id: 'ing-35-3', name: 'Manteiga', amount: 120, unit: 'g', isStaple: false, category: 'fat_oil', bakersPercentage: 120 },
      { id: 'ing-35-4', name: 'Açúcar', amount: 200, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 200 },
      { id: 'ing-35-5', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 150 },
      { id: 'ing-35-6', name: 'Cacau em Pó', amount: 30, unit: 'g', isStaple: false, category: 'sugar_sweetener', bakersPercentage: 30 },
      { id: 'ing-35-7', name: 'Sal', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2 }
    ],
    steps: [
      'Derreta o chocolate meio amargo com a manteiga em banho-maria ou micro-ondas em pulsos de 30 segundos. Deixe amornar.',
      'Em outra tigela, bata os ovos com o açúcar por 2 a 3 minutos até dissolver bem o açúcar (esse passo garante a casquinha brilhante).',
      'Misture o chocolate derretido aos ovos batidos. Peneire a farinha de trigo, o cacau em pó e o sal por cima e incorpore suavemente com espátula.',
      'Despeje em assadeira retangular (~20x20 cm) forrada com papel-manteiga e asse em forno pré-aquecido a 180 °C por 22 a 25 minutos (o palito deve sair levemente úmido).',
      'Deixe esfriar completamente antes de cortar em quadrados.'
    ],
    tags: ['brownie', 'chocolate', 'doce', 'confeitaria']
  },
  {
    id: 'rec-36',
    title: 'Pudim de Leite Condensado Clássico',
    description: 'Pudim liso e cremoso assado em banho-maria com calda de caramelo âmbar.',
    baseYield: 10,
    yieldUnit: 'fatias',
    prepTimeMinutes: 15,
    cookTimeMinutes: 60,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-36-1', name: 'Leite Condensado', amount: 395, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-36-2', name: 'Leite', amount: 400, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-36-3', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-36-4', name: 'Açúcar', amount: 150, unit: 'g', isStaple: true, category: 'sugar_sweetener' },
      { id: 'ing-36-5', name: 'Água', amount: 60, unit: 'g', isStaple: true, category: 'liquid' }
    ],
    steps: [
      'Para a calda: derreta o açúcar em fogo baixo até ficar âmbar dourado, acrescente a água quente com cuidado, mexa até dissolver os torrões e espalhe pela forma com furo central.',
      'Bata suavemente no liquidificador (ou com fouet, para menos furinhos) o leite condensado, o leite e os ovos até ficar uniforme.',
      'Despeje na forma caramelizada, cubra com papel-alumínio e asse em banho-maria quente a 180 °C por 55 a 65 minutos.',
      'Retire do forno, espere amornar e leve à geladeira por no mínimo 6 horas antes de desenformar.'
    ],
    tags: ['pudim', 'sobremesa', 'doce', 'clássico']
  },
  {
    id: 'rec-37',
    title: 'Bolo de Chocolate Fofinho de Liquidificador',
    description: 'Bolo macio e úmido de cacau em pó, ideal para o café da tarde ou rechear.',
    baseYield: 10,
    yieldUnit: 'fatias',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-37-1', name: 'Farinha de Trigo', amount: 240, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-37-2', name: 'Açúcar', amount: 200, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 83.3 },
      { id: 'ing-37-3', name: 'Cacau em Pó', amount: 60, unit: 'g', isStaple: false, category: 'sugar_sweetener', bakersPercentage: 25 },
      { id: 'ing-37-4', name: 'Leite', amount: 240, unit: 'g', isStaple: false, category: 'liquid', bakersPercentage: 100 },
      { id: 'ing-37-5', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 62.5 },
      { id: 'ing-37-6', name: 'Óleo Vegetal', amount: 120, unit: 'g', isStaple: true, category: 'fat_oil', bakersPercentage: 50 },
      { id: 'ing-37-7', name: 'Fermento Químico', amount: 12, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 5 },
      { id: 'ing-37-8', name: 'Sal', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 0.8 }
    ],
    steps: [
      'Bata os ovos, o leite morno, o óleo vegetal e o açúcar no liquidificador por 2 minutos.',
      'Transfira para uma tigela e peneire por cima a farinha de trigo, o cacau em pó e o sal, misturando com fouet até ficar homogêneo.',
      'Adicione o fermento químico e incorpore delicadamente.',
      'Despeje em forma untada e polvilhada com cacau e asse a 180 °C por 35 a 40 minutos.'
    ],
    tags: ['bolo', 'chocolate', 'doce', 'confeitaria']
  },
  {
    id: 'rec-38',
    title: 'Mousse Rápido de Maracujá',
    description: 'Sobremesa aerada e refrescante de 3 ingredientes pronta em minutos.',
    baseYield: 6,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-38-1', name: 'Leite Condensado', amount: 395, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-38-2', name: 'Creme de Leite', amount: 200, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-38-3', name: 'Suco de Maracujá', amount: 200, unit: 'g', isStaple: false, category: 'liquid' }
    ],
    steps: [
      'Coloque o leite condensado, o creme de leite e o suco concentrado de maracujá no liquidificador.',
      'Bata por 3 minutos em velocidade alta até o creme engrossar e aerar bem.',
      'Distribua em taças ou travessa e leve à geladeira por no mínimo 3 horas antes de servir.'
    ],
    tags: ['mousse', 'sobremesa', 'doce', 'rápido']
  },
  {
    id: 'rec-39',
    title: 'Panqueca Americana Fofinha',
    description: 'Discos altos e macios de café da manhã, perfeitos com mel, manteiga ou frutas.',
    baseYield: 6,
    yieldUnit: 'panquecas',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    isBakingRecipe: true,
    ingredients: [
      { id: 'ing-39-1', name: 'Farinha de Trigo', amount: 180, unit: 'g', isStaple: false, category: 'flour_grain', bakersPercentage: 100 },
      { id: 'ing-39-2', name: 'Leite', amount: 200, unit: 'g', isStaple: false, category: 'liquid', bakersPercentage: 111.1 },
      { id: 'ing-39-3', name: 'Ovos', amount: 55, unit: 'g', isStaple: false, category: 'protein', bakersPercentage: 30.6 },
      { id: 'ing-39-4', name: 'Açúcar', amount: 30, unit: 'g', isStaple: true, category: 'sugar_sweetener', bakersPercentage: 16.7 },
      { id: 'ing-39-5', name: 'Manteiga', amount: 25, unit: 'g', isStaple: false, category: 'fat_oil', bakersPercentage: 13.9 },
      { id: 'ing-39-6', name: 'Fermento Químico', amount: 10, unit: 'g', isStaple: false, category: 'leavening', bakersPercentage: 5.6 },
      { id: 'ing-39-7', name: 'Sal', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 1.1 },
      { id: 'ing-39-8', name: 'Essência de Baunilha', amount: 5, unit: 'g', isStaple: true, category: 'staple_seasoning', bakersPercentage: 2.8 }
    ],
    steps: [
      'Misture em uma tigela a farinha de trigo, o açúcar, o fermento químico e o sal.',
      'Em outro recipiente, bata o ovo com o leite, a manteiga derretida fria e a baunilha.',
      'Junte os líquidos aos secos e mexa apenas até incorporar (alguns gruminhos pequenos são normais e mantêm a massa fofa).',
      'Aqueça uma frigideira antiaderente em fogo médio-baixo, despeje uma concha pequena de massa e vire assim que surgirem bolhas na superfície. Doure o outro lado por 1 minuto.'
    ],
    tags: ['panqueca', 'doce', 'café da manhã', 'rápido']
  },
  {
    id: 'rec-40',
    title: 'Torta de Limão com Base de Biscoito',
    description: 'Base crocante de biscoito maisena com recheio cremoso e azedinho de limão.',
    baseYield: 8,
    yieldUnit: 'fatias',
    prepTimeMinutes: 20,
    cookTimeMinutes: 10,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-40-1', name: 'Biscoito Maisena', amount: 200, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-40-2', name: 'Manteiga', amount: 90, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-40-3', name: 'Leite Condensado', amount: 395, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-40-4', name: 'Creme de Leite', amount: 200, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-40-5', name: 'Limão', amount: 100, unit: 'g', isStaple: false, category: 'vegetable' }
    ],
    steps: [
      'Triture o biscoito maisena no liquidificador ou processador até virar farofa fina. Misture com a manteiga derretida até formar uma farofa úmida.',
      'Forre o fundo e as laterais de uma forma de fundo removível (~22 cm) pressionando bem e asse a 180 °C por 10 minutos para firmar. Deixe esfriar.',
      'Retire raspas da casca de 1 limão para decorar e esprema o suco dos limões (~90 ml).',
      'Bata o leite condensado, o creme de leite e o suco de limão até formar um creme espesso e aveludado.',
      'Despeje sobre a base fria, finalize com as raspas de limão e leve à geladeira por 4 horas antes de servir.'
    ],
    tags: ['torta', 'limão', 'sobremesa', 'doce']
  },
  {
    id: 'rec-41',
    title: 'Pavê Simples de Chocolate',
    description: 'Sobremesa gelada em camadas de creme branco, biscoito maisena e ganache de chocolate.',
    baseYield: 8,
    yieldUnit: 'porções',
    prepTimeMinutes: 25,
    cookTimeMinutes: 15,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-41-1', name: 'Biscoito Maisena', amount: 200, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-41-2', name: 'Leite Condensado', amount: 395, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-41-3', name: 'Leite', amount: 500, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-41-4', name: 'Amido de Milho', amount: 30, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-41-5', name: 'Creme de Leite', amount: 200, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-41-6', name: 'Chocolate Meio Amargo', amount: 150, unit: 'g', isStaple: false, category: 'sugar_sweetener' }
    ],
    steps: [
      'Reserve 100 g do leite para umedecer os biscoitos. Em uma panela, dissolva o amido de milho nos 400 g de leite restantes e junte o leite condensado.',
      'Cozinhe em fogo médio-baixo mexendo sempre até engrossar em creme liso. Desligue e misture metade do creme de leite (100 g).',
      'Para a cobertura, derreta o chocolate meio amargo e misture os outros 100 g de creme de leite até formar uma ganache brilhante.',
      'Em um refratário, intercale camadas de creme branco e biscoito maisena rapidamente passado no leite reservado.',
      'Finalize com a ganache de chocolate por cima e leve à geladeira por no mínimo 4 horas.'
    ],
    tags: ['pavê', 'chocolate', 'sobremesa', 'doce']
  }
];
