import { Recipe } from '../../domain/schemas/recipe.schema.js';

/**
 * Módulo de sementes: Dia a Dia, Pratos Principais, Acompanhamentos e Caldos Caseiros.
 */
export const SEED_DAILY_RECIPES: Recipe[] = [
  {
    id: 'rec-07',
    title: 'Omelete Rápida com Queijo e Tomate',
    description: 'Refeição nutritiva pronta em menos de 10 minutos.',
    baseYield: 1,
    yieldUnit: 'porção',
    prepTimeMinutes: 3,
    cookTimeMinutes: 5,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-07-1', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-07-2', name: 'Tomate', amount: 60, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-07-3', name: 'Queijo Mussarela', amount: 40, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-07-4', name: 'Sal', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-07-5', name: 'Óleo Vegetal', amount: 8, unit: 'g', isStaple: true, category: 'fat_oil' }
    ],
    steps: [
      'Bata os ovos vigorosamente com o sal em um prato.',
      'Aqueça o óleo em frigideira antiaderente, despeje os ovos e adicione tomate e queijo picados.',
      'Dobre ao meio quando o fundo dourar e sirva imediatamente.'
    ],
    tags: ['rápido', 'ovos', 'proteína', 'dia a dia']
  },
  {
    id: 'rec-08',
    title: 'Panqueca Clássica de Carne Moída',
    description: 'Massa fina leve recheada com carne moída bem temperada ao molho.',
    baseYield: 3,
    yieldUnit: 'porções',
    prepTimeMinutes: 20,
    cookTimeMinutes: 20,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-08-1', name: 'Carne Moída', amount: 300, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-08-2', name: 'Farinha de Trigo', amount: 150, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-08-3', name: 'Leite', amount: 240, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-08-4', name: 'Ovos', amount: 100, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-08-5', name: 'Molho de Tomate', amount: 100, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-08-6', name: 'Cebola', amount: 60, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-08-7', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-08-8', name: 'Óleo Vegetal', amount: 15, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-08-9', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Bata farinha, leite, ovos e uma pitada de sal no liquidificador para a massa.',
      'Faça discos finos na frigideira untada com fio de óleo.',
      'Refogue a carne moída no óleo com cebola, alho, sal e parte do molho de tomate.',
      'Recheie e enrole as panquecas, cobrindo com o restante do molho quente.'
    ],
    tags: ['panqueca', 'carne moída', 'almoço', 'dia a dia']
  },
  {
    id: 'rec-09',
    title: 'Torta Salgada de Liquidificador de Frango e Milho',
    description: 'A clássica torta de tabuleiro fofinha e bem recheada.',
    baseYield: 6,
    yieldUnit: 'porções',
    prepTimeMinutes: 20,
    cookTimeMinutes: 40,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-09-1', name: 'Peito de Frango', amount: 300, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-09-2', name: 'Milho Verde', amount: 170, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-09-3', name: 'Farinha de Trigo', amount: 240, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-09-4', name: 'Leite', amount: 300, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-09-5', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-09-6', name: 'Óleo Vegetal', amount: 120, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-09-7', name: 'Fermento Químico', amount: 12, unit: 'g', isStaple: false, category: 'leavening' },
      { id: 'ing-09-8', name: 'Tomate', amount: 100, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-09-9', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Bata leite, ovos, óleo, sal, farinha e por último o fermento químico no liquidificador.',
      'Espalhe metade da massa em assadeira untada, cubra com o frango cozido e desfiado, milho verde e tomate picado temperados.',
      'Cubra com o restante da massa e asse a 180 °C por 40 minutos até dourar.'
    ],
    tags: ['torta', 'frango', 'lanche', 'salgado']
  },
  {
    id: 'rec-10',
    title: 'Farofa Crocante de Ovos e Cebola Dourada',
    description: 'Acompanhamento brasileiro essencial pronto em 15 minutos.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-10-1', name: 'Farinha de Mandioca', amount: 200, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-10-2', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-10-3', name: 'Cebola', amount: 100, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-10-4', name: 'Manteiga', amount: 40, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-10-5', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Derreta a manteiga na frigideira e doure a cebola fatiada.',
      'Quebre os ovos diretamente na panela e mexa até coagularem em pedaços grandes.',
      'Junte a farinha de mandioca e o sal, mexendo em fogo baixo até tostar e ficar crocante.'
    ],
    tags: ['farofa', 'acompanhamento', 'ovos', 'dia a dia']
  },
  {
    id: 'rec-11',
    title: 'Fricassê Rápido de Frango com Creme de Milho',
    description: 'Prato reconfortante cremoso gratinado com queijo derretido.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-11-1', name: 'Peito de Frango', amount: 450, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-11-2', name: 'Creme de Leite', amount: 200, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-11-3', name: 'Milho Verde', amount: 170, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-11-4', name: 'Queijo Mussarela', amount: 80, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-11-5', name: 'Molho de Tomate', amount: 100, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-11-6', name: 'Azeite', amount: 15, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-11-7', name: 'Cebola', amount: 60, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-11-8', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Bata o milho verde com o creme de leite no liquidificador até ficar bem cremoso.',
      'Refogue a cebola no azeite, adicione o frango cozido desfiado, o molho de tomate, o sal e o creme batido.',
      'Transfira para um refratário, cubra com a mussarela e gratine no forno a 200 °C por 15 minutos.'
    ],
    tags: ['fricassê', 'frango', 'cremoso', 'almoço']
  },
  {
    id: 'rec-12',
    title: 'Estrogonofe Rápido de Frango',
    description: 'O clássico cremoso do almoço em família pronto em 25 minutos.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-12-1', name: 'Peito de Frango', amount: 500, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-12-2', name: 'Creme de Leite', amount: 200, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-12-3', name: 'Molho de Tomate', amount: 60, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-12-4', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-12-5', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-12-6', name: 'Óleo Vegetal', amount: 20, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-12-7', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Doure o frango cortado em cubos no óleo bem quente em fogo alto sem mexer demais para não soltar água.',
      'Adicione a cebola e o alho e refogue até murchar e perfumar.',
      'Acrescente o molho de tomate e o sal, abaixe o fogo, junte o creme de leite e desligue antes de levantar fervura.'
    ],
    tags: ['estrogonofe', 'frango', 'almoço', 'dia a dia']
  },
  {
    id: 'rec-13',
    title: 'Picadinho de Carne com Batata e Cenoura',
    description: 'Carne macia ensopada na pressão com legumes tenros e caldo encorpado.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-13-1', name: 'Carne Bovina', amount: 400, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-13-2', name: 'Batata', amount: 300, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-13-3', name: 'Cenoura', amount: 150, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-13-4', name: 'Tomate', amount: 100, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-13-5', name: 'Óleo Vegetal', amount: 15, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-13-6', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-13-7', name: 'Alho', amount: 12, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-13-8', name: 'Sal', amount: 7, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Sele a carne em cubos na panela de pressão com óleo quente até dourar.',
      'Junte alho, cebola e tomate picado refogando bem com o sal.',
      'Adicione a batata, a cenoura e água quente até cobrir os ingredientes. Cozinhe na pressão por 15 minutos.'
    ],
    tags: ['carne', 'ensopado', 'legumes', 'almoço']
  },
  {
    id: 'rec-14',
    title: 'Escondidinho de Carne Moída com Purê de Batata',
    description: 'Camadas generosas de purê aveludado e carne suculenta gratinada.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-14-1', name: 'Carne Moída', amount: 400, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-14-2', name: 'Batata', amount: 600, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-14-3', name: 'Leite', amount: 120, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-14-4', name: 'Queijo Mussarela', amount: 50, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-14-5', name: 'Manteiga', amount: 30, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-14-6', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-14-7', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-14-8', name: 'Sal', amount: 8, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Cozinhe as batatas em água com sal e amasse ainda quentes com o leite e a manteiga para formar o purê.',
      'Refogue a carne moída com cebola, alho e sal até secar o excesso de líquido.',
      'Monte no refratário: metade do purê, carne moída, restante do purê e finalize com mussarela.',
      'Leve ao forno a 200 °C para gratinar por 15 minutos.'
    ],
    tags: ['escondidinho', 'batata', 'carne moída', 'almoço']
  },
  {
    id: 'rec-15',
    title: 'Bife Acebolado com Molho Ferrugem',
    description: 'Bife suculento de frigideira com cebolas caramelizadas no fundo da panela.',
    baseYield: 2,
    yieldUnit: 'porções',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-15-1', name: 'Bife Bovino', amount: 300, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-15-2', name: 'Cebola', amount: 150, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-15-3', name: 'Alho', amount: 8, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-15-4', name: 'Óleo Vegetal', amount: 20, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-15-5', name: 'Vinagre', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-15-6', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Tempere os bifes com alho amassado e sal logo antes de selar.',
      'Frite no óleo bem quente até dourar os dois lados e reserve em prato aquecido.',
      'Na mesma frigideira, junte a cebola em rodelas e o vinagre, raspando o fundo dourado para formar o molho.'
    ],
    tags: ['bife', 'carne', 'rápido', 'dia a dia']
  },
  {
    id: 'rec-16',
    title: 'Filé de Frango Grelhado com Vinagrete Fresco',
    description: 'Frango suculento e leve acompanhado de vinagrete crocante de tomate.',
    baseYield: 2,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-16-1', name: 'Peito de Frango', amount: 350, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-16-2', name: 'Tomate', amount: 120, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-16-3', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-16-4', name: 'Vinagre', amount: 20, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-16-5', name: 'Azeite', amount: 20, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-16-6', name: 'Sal', amount: 5, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Grelhe os filés temperados na frigideira bem quente com metade do azeite até dourarem.',
      'Pique o tomate e a cebola em cubinhos e tempere com vinagre, o restante do azeite e sal.',
      'Sirva o vinagrete fresco sobre os filés quentes.'
    ],
    tags: ['frango', 'saudável', 'rápido', 'dia a dia']
  },
  {
    id: 'rec-19',
    title: 'Arroz Branco Soltinho Perfeito',
    description: 'Proporção 1:2 precisa em peso para grãos soltos e brilhantes.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-19-1', name: 'Arroz Branco', amount: 200, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-19-2', name: 'Água', amount: 400, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-19-3', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-19-4', name: 'Óleo Vegetal', amount: 15, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-19-5', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Refogue o alho picado no óleo até perfumar sem escurecer.',
      'Adicione o arroz e refogue por 2 minutos até os grãos ficarem levemente translúcidos.',
      'Despeje a água fervente e o sal. Cozinhe em fogo baixo com a panela semitampada até secar a água e deixe descansar 5 minutos tampado.'
    ],
    tags: ['arroz', 'básico', 'dia a dia']
  },
  {
    id: 'rec-20',
    title: 'Feijão Carioca Caseiro Cremoso',
    description: 'Feijão com caldo espesso, perfumado com alho e cebola.',
    baseYield: 6,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-20-1', name: 'Feijão Carioca', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-20-2', name: 'Água', amount: 1200, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-20-3', name: 'Cebola', amount: 60, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-20-4', name: 'Alho', amount: 15, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-20-5', name: 'Óleo Vegetal', amount: 20, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-20-6', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Deixe o feijão de molho por 6 a 8 horas se possível, escorra e cozinhe com a água na panela de pressão por 25 minutos após o apito.',
      'Em outra panela, doure o alho e a cebola no óleo.',
      'Adicione 2 conchas de grãos cozidos, amasse com as costas da concha para engrossar o caldo, devolva à panela com o sal e ferva por 5 minutos.'
    ],
    tags: ['feijão', 'básico', 'dia a dia']
  },
  {
    id: 'rec-21',
    title: 'Purê de Batata Cremoso Simples',
    description: 'Purê aveludado e suave que combina com qualquer prato principal.',
    baseYield: 3,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-21-1', name: 'Batata', amount: 500, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-21-2', name: 'Leite', amount: 100, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-21-3', name: 'Manteiga', amount: 30, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-21-4', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Cozinhe as batatas descascadas em água com sal até ficarem bem macias.',
      'Escorra bem a água e amasse ainda quentes.',
      'Volte à panela em fogo baixo, junte o leite morno e a manteiga e mexa vigorosamente até ficar liso e cremoso.'
    ],
    tags: ['purê', 'batata', 'acompanhamento', 'dia a dia']
  },
  {
    id: 'rec-22',
    title: 'Batata Rústica Assada na Airfryer',
    description: 'Batata em gomos crocante por fora e macia por dentro com alho e azeite.',
    baseYield: 3,
    yieldUnit: 'porções',
    prepTimeMinutes: 5,
    cookTimeMinutes: 20,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-22-1', name: 'Batata', amount: 450, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-22-2', name: 'Azeite', amount: 20, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-22-3', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-22-4', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Lave bem as batatas, seque com pano limpo e corte em gomos mantendo a casca.',
      'Envolva no azeite, alho triturado e sal.',
      'Asse na Airfryer a 200 °C por 20 minutos, agitando o cesto na metade do tempo.'
    ],
    tags: ['batata', 'airfryer', 'petisco', 'acompanhamento']
  },
  {
    id: 'rec-23',
    title: 'Caldo Verde Econômico com Calabresa',
    description: 'Sopa cremosa de batata e couve com calabresa dourada para dias frios.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-23-1', name: 'Batata', amount: 600, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-23-2', name: 'Linguiça Calabresa', amount: 200, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-23-3', name: 'Couve', amount: 100, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-23-4', name: 'Água', amount: 1000, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-23-5', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-23-6', name: 'Alho', amount: 12, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-23-7', name: 'Sal', amount: 5, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Cozinhe as batatas com a água e sal até desmancharem. Bata no liquidificador para formar a base cremosa.',
      'Em uma panela, frite a calabresa em rodelas com alho e cebola.',
      'Despeje o creme de batata na panela com a calabresa, junte a couve fatiada fina e cozinhe por 3 minutos.'
    ],
    tags: ['sopa', 'caldo verde', 'inverno', 'dia a dia']
  },
  {
    id: 'rec-24',
    title: 'Sopa de Legumes com Macarrão e Frango',
    description: 'Refeição única completa, nutritiva e restauradora.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-24-1', name: 'Peito de Frango', amount: 250, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-24-2', name: 'Batata', amount: 200, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-24-3', name: 'Cenoura', amount: 150, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-24-4', name: 'Macarrão', amount: 100, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-24-5', name: 'Água', amount: 1200, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-24-6', name: 'Cebola', amount: 60, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-24-7', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-24-8', name: 'Sal', amount: 7, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Refogue o frango em cubinhos com cebola e alho até selar.',
      'Adicione a batata, a cenoura e a água quente com sal.',
      'Quando os legumes estiverem quase macios, junte o macarrão e cozinhe por mais 8 minutos.'
    ],
    tags: ['sopa', 'legumes', 'frango', 'dia a dia']
  },
  {
    id: 'rec-25',
    title: 'Baião de Dois Simples de Sobras',
    description: 'Aproveitamento rápido de arroz e feijão cozidos com calabresa e queijo.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-25-1', name: 'Arroz Branco', amount: 300, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-25-2', name: 'Feijão Carioca', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-25-3', name: 'Linguiça Calabresa', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-25-4', name: 'Queijo Mussarela', amount: 100, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-25-5', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-25-6', name: 'Alho', amount: 12, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-25-7', name: 'Sal', amount: 3, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Frite a calabresa em cubinhos na panela até dourar e junte cebola e alho.',
      'Adicione o feijão cozido (sem muito caldo) e em seguida o arroz cozido.',
      'Mexa bem em fogo baixo para aquecer por igual, junte os cubos de queijo e tampe até derreter.'
    ],
    tags: ['baião de dois', 'sobras', 'aproveitamento', 'dia a dia']
  },
  {
    id: 'rec-52',
    title: 'Estrogonofe Clássico de Carne',
    description: 'Tiras macias de carne bovina seladas em molho cremoso com toque de ketchup e mostarda.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-52-1', name: 'Carne Bovina', amount: 500, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-52-2', name: 'Creme de Leite', amount: 200, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-52-3', name: 'Molho de Tomate', amount: 60, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-52-4', name: 'Ketchup', amount: 30, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-52-5', name: 'Mostarda', amount: 15, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-52-6', name: 'Manteiga', amount: 20, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-52-7', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-52-8', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-52-9', name: 'Sal', amount: 6, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-52-10', name: 'Pimenta-do-reino', amount: 2, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Corte a carne em tiras finas (patinho, alcatra ou filé mignon) e tempere com sal e pimenta-do-reino na hora de grelhar.',
      'Aqueça bem a panela com a manteiga e sele a carne em fogo alto em duas levas para dourar sem juntar água.',
      'Refogue a cebola e o alho na mesma panela, volte com a carne e acrescente o molho de tomate, o ketchup e a mostarda.',
      'Abaixe o fogo ao mínimo, incorpore o creme de leite mexendo bem e desligue antes de ferver.'
    ],
    tags: ['estrogonofe', 'carne', 'almoço', 'dia a dia']
  }
];
