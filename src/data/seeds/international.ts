import { Recipe } from '../../domain/schemas/recipe.schema.js';

/**
 * Módulo de sementes: Massas Italianas, Risotos e Cozinha Asiática.
 * Inclui as receitas pessoais calibradas do acervo (Arroz de Sushi Shari e Risoto Base).
 */
export const SEED_INTERNATIONAL_RECIPES: Recipe[] = [
  {
    id: 'rec-17',
    title: 'Macarrão Alho e Óleo com Calabresa',
    description: 'Massa saborosa e rápida com lâminas de alho douradas e calabresa crocante.',
    baseYield: 3,
    yieldUnit: 'porções',
    prepTimeMinutes: 5,
    cookTimeMinutes: 12,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-17-1', name: 'Macarrão', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-17-2', name: 'Linguiça Calabresa', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-17-3', name: 'Alho', amount: 20, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-17-4', name: 'Óleo Vegetal', amount: 35, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-17-5', name: 'Sal', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Cozinhe o macarrão em água fervente bem salgada até ficar al dente.',
      'Em frigideira larga, frite a calabresa em cubinhos ou rodelas e em seguida doure as lâminas de alho no óleo em fogo baixo.',
      'Junte a massa escorrida diretamente na frigideira com 2 colheres da água do cozimento para emulsionar e dar brilho.'
    ],
    tags: ['macarrão', 'massa', 'calabresa', 'rápido']
  },
  {
    id: 'rec-18',
    title: 'Macarrão com Carne Moída ao Sugo',
    description: 'Clássico macarrão com molho bolonhesa caseiro encorpado.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-18-1', name: 'Macarrão', amount: 350, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-18-2', name: 'Carne Moída', amount: 300, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-18-3', name: 'Molho de Tomate', amount: 200, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-18-4', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-18-5', name: 'Alho', amount: 12, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-18-6', name: 'Sal', amount: 8, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Doure a carne moída em panela quente e junte cebola e alho picados.',
      'Adicione o molho de tomate e o sal, deixando apurar em fogo brando por 15 minutos.',
      'Cozinhe o macarrão al dente e envolva no molho quente antes de servir.'
    ],
    tags: ['macarrão', 'massa', 'carne moída', 'almoço']
  },
  {
    id: 'rec-30',
    title: 'Arroz de Sushi (Shari) e Molho Su',
    description: 'Arroz japonês de grão curto na proporção exata 1:1.2 temperado com molho Su equilibrado.',
    baseYield: 4,
    yieldUnit: 'rolos (~550 g prontos)',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-30-1', name: 'Arroz para Sushi', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-30-2', name: 'Água', amount: 300, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-30-3', name: 'Vinagre de Arroz', amount: 50, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-30-4', name: 'Açúcar', amount: 35, unit: 'g', isStaple: true, category: 'sugar_sweetener' },
      { id: 'ing-30-5', name: 'Sal', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Lave o arroz para sushi de 3 a 5 vezes em água corrente, esfregando suavemente em círculos até a água sair quase translúcida, e escorra bem.',
      'Transfira o arroz e os 300 g de água (proporção 1:1.2) para uma panela de fundo grosso e leve ao fogo alto até levantar fervura.',
      'Abaixe para o fogo mínimo absoluto, tampe bem e cozinhe por 15 minutos sem destampar. Desligue o fogo e deixe descansar tampado por mais 10 minutos.',
      'Prepare o Molho Su: aqueça o vinagre de arroz com o açúcar e o sal em fogo baixo apenas até dissolver, sem deixar ferver.',
      'Passe o arroz quente para uma travessa larga, regue o molho Su aos poucos e misture em movimentos de corte (sem esmagar os grãos) enquanto abana por 2 a 3 minutos para esfriar e dar brilho. Cubra com pano úmido e use em temperatura ambiente.'
    ],
    tags: ['sushi', 'asiática', 'arroz', 'shari', 'japonês']
  },
  {
    id: 'rec-31',
    title: 'Risoto Clássico Base (Mantecatura)',
    description: 'Base canônica de risoto cremoso com arroz arbório, vinho branco seco e emulsão de manteiga gelada.',
    baseYield: 2,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-31-1', name: 'Arroz Arbório', amount: 200, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-31-2', name: 'Caldo de Legumes', amount: 1000, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-31-3', name: 'Vinho Branco Seco', amount: 100, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-31-4', name: 'Azeite', amount: 15, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-31-5', name: 'Cebola', amount: 50, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-31-6', name: 'Manteiga', amount: 40, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-31-7', name: 'Queijo Parmesão', amount: 50, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-31-8', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Mantenha o caldo de legumes bem quente em fogo baixo em uma panela ao lado (caldo frio interrompe o cozimento).',
      'Em panela larga, aqueça o azeite e refogue a cebola bem picadinha até ficar transparente sem dourar.',
      'Adicione o arroz arbório cru (sem lavar) e toste por 2 minutos mexendo sempre. Despeje o vinho branco seco e mexa até o álcool evaporar.',
      'Vá adicionando o caldo quente concha por concha, mexendo suavemente conforme o líquido reduz, por cerca de 18 minutos até o grão ficar al dente.',
      'Desligue o fogo e retire a panela da boca quente. Acrescente a manteiga bem gelada em cubos e o queijo parmesão ralado, mexendo vigorosamente para emulsionar (mantecatura). Acerte o sal e sirva imediatamente.'
    ],
    tags: ['risoto', 'massa', 'italiano', 'jantar']
  },
  {
    id: 'rec-48',
    title: 'Sushi de Rolinho (Hossomaki e Uramaki)',
    description: 'Montagem completa de rolinhos de sushi com shari temperado, alga nori, salmão, pepino e cream cheese.',
    baseYield: 4,
    yieldUnit: 'rolos (32 peças)',
    prepTimeMinutes: 40,
    cookTimeMinutes: 25,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-48-1', name: 'Arroz para Sushi', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-48-2', name: 'Água', amount: 300, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-48-3', name: 'Vinagre de Arroz', amount: 50, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-48-4', name: 'Açúcar', amount: 35, unit: 'g', isStaple: true, category: 'sugar_sweetener' },
      { id: 'ing-48-5', name: 'Sal', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-48-6', name: 'Alga Nori', amount: 12, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-48-7', name: 'Salmão', amount: 180, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-48-8', name: 'Cream Cheese', amount: 80, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-48-9', name: 'Pepino', amount: 80, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-48-10', name: 'Shoyu', amount: 30, unit: 'g', isStaple: true, category: 'liquid' }
    ],
    steps: [
      'Prepare o arroz de sushi (Shari): lave bem, cozinhe 250 g de arroz em 300 g de água por 15 minutos em fogo mínimo tampado, descanse 10 minutos e tempere com o molho Su (vinagre de arroz, açúcar e sal dissolvidos).',
      'Corte o salmão fresco (próprio para consumo cru) e o pepino sem sementes em tiras longas e uniformes.',
      'Forre a esteira de bambu (sudare) com plástico-filme. Disponha uma folha de alga nori com o lado áspero para cima.',
      'Com as mãos umedecidas em água, espalhe uma camada fina de arroz sobre a alga deixando 1,5 cm livre na borda superior para selar. Para uramaki, vire a folha com o arroz para baixo sobre o plástico.',
      'Disponha as tiras de salmão, pepino e cream cheese no centro, enrole pressionando com firmeza e fatie cada rolo em 8 peças com faca bem afiada e úmida. Sirva com shoyu.'
    ],
    tags: ['sushi', 'asiática', 'japonês', 'salmão']
  },
  {
    id: 'rec-49',
    title: 'Yakissoba Tradicional com Legumes',
    description: 'Macarrão oriental salteado em fogo alto com frango, legumes crocantes e molho espesso de shoyu.',
    baseYield: 4,
    yieldUnit: 'porções',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-49-1', name: 'Macarrão para Yakissoba', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-49-2', name: 'Peito de Frango', amount: 250, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-49-3', name: 'Brócolis', amount: 120, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-49-4', name: 'Cenoura', amount: 100, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-49-5', name: 'Repolho', amount: 120, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-49-6', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-49-7', name: 'Alho', amount: 10, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-49-8', name: 'Shoyu', amount: 80, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-49-9', name: 'Água', amount: 150, unit: 'g', isStaple: true, category: 'liquid' },
      { id: 'ing-49-10', name: 'Amido de Milho', amount: 12, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-49-11', name: 'Óleo Vegetal', amount: 25, unit: 'g', isStaple: true, category: 'fat_oil' },
      { id: 'ing-49-12', name: 'Óleo de Gergelim', amount: 10, unit: 'g', isStaple: false, category: 'fat_oil' }
    ],
    steps: [
      'Cozinhe o macarrão para yakissoba por 1 minuto a menos que a embalagem, escorra e misture um fio de óleo para não grudar.',
      'Dissolva o amido de milho na água e misture com o shoyu em uma tigelinha.',
      'Em wok ou frigideira bem larga em fogo alto, sele o frango em tiras no óleo vegetal até dourar e reserve.',
      'Na mesma panela, salteie a cenoura em lâminas finas e o brócolis por 3 minutos, depois junte a cebola, o repolho e o alho por mais 2 minutos mantendo os legumes al dente.',
      'Volte com o frango, adicione o macarrão e despeje a mistura de shoyu com amido mexendo até o molho engrossar e envolver tudo. Finalize com o óleo de gergelim fora do fogo.'
    ],
    tags: ['yakissoba', 'asiática', 'macarrão', 'legumes']
  },
  {
    id: 'rec-50',
    title: 'Lasanha à Bolonhesa com Molho Branco',
    description: 'Camadas fartas de bolonhesa encorpada, molho bechamel cremoso, presunto e queijos gratinados.',
    baseYield: 6,
    yieldUnit: 'porções',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-50-1', name: 'Massa de Lasanha', amount: 250, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-50-2', name: 'Carne Moída', amount: 400, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-50-3', name: 'Molho de Tomate', amount: 340, unit: 'g', isStaple: false, category: 'vegetable' },
      { id: 'ing-50-4', name: 'Leite', amount: 500, unit: 'g', isStaple: false, category: 'liquid' },
      { id: 'ing-50-5', name: 'Farinha de Trigo', amount: 35, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-50-6', name: 'Manteiga', amount: 35, unit: 'g', isStaple: false, category: 'fat_oil' },
      { id: 'ing-50-7', name: 'Queijo Mussarela', amount: 250, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-50-8', name: 'Presunto', amount: 200, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-50-9', name: 'Queijo Parmesão', amount: 40, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-50-10', name: 'Cebola', amount: 80, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-50-11', name: 'Alho', amount: 12, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-50-12', name: 'Noz-moscada', amount: 1, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-50-13', name: 'Sal', amount: 8, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Molho bolonhesa: doure a carne moída, refogue cebola e alho, junte o molho de tomate com metade do sal e apure por 15 minutos.',
      'Molho branco (bechamel): derreta a manteiga, junte a farinha de trigo mexendo por 1 minuto, acrescente o leite aos poucos mexendo com fouet até engrossar e tempere com noz-moscada e o restante do sal.',
      'Em um refratário, monte camadas: molho bolonhesa, massa de lasanha, presunto, mussarela e molho branco. Repita até preencher.',
      'Finalize com molho branco, mussarela e queijo parmesão ralado. Asse a 200 °C por 30 a 35 minutos até borbulhar e gratinar. Aguarde 10 minutos antes de cortar.'
    ],
    tags: ['lasanha', 'massa', 'almoço', 'italiano']
  },
  {
    id: 'rec-51',
    title: 'Macarrão à Carbonara Clássico',
    description: 'Massa envolvida em emulsão sedosa de ovos, queijo parmesão, pimenta-do-reino e bacon crocante.',
    baseYield: 3,
    yieldUnit: 'porções',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    isBakingRecipe: false,
    ingredients: [
      { id: 'ing-51-1', name: 'Macarrão', amount: 300, unit: 'g', isStaple: false, category: 'flour_grain' },
      { id: 'ing-51-2', name: 'Bacon', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-51-3', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
      { id: 'ing-51-4', name: 'Queijo Parmesão', amount: 80, unit: 'g', isStaple: false, category: 'dairy' },
      { id: 'ing-51-5', name: 'Pimenta-do-reino', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' },
      { id: 'ing-51-6', name: 'Sal', amount: 8, unit: 'g', isStaple: true, category: 'staple_seasoning' }
    ],
    steps: [
      'Cozinhe o macarrão em água fervente com sal até ficar al dente, reservando 1 concha (~120 ml) da água rica em amido antes de escorrer.',
      'Em uma tigela, misture os ovos com o queijo parmesão ralado fino e bastante pimenta-do-reino moída na hora até formar uma pasta espessa.',
      'Frite o bacon cortado em cubinhos em fogo médio até ficar bem dourado e crocante na própria gordura. Desligue o fogo da frigideira.',
      'Transfira o macarrão quente diretamente para a frigideira fora do fogo com um pouco da água do cozimento, espere 20 segundos para baixar a temperatura extrema e despeje o creme de ovos mexendo vigorosamente para emulsionar sem coagular. Sirva imediatamente.'
    ],
    tags: ['carbonara', 'macarrão', 'massa', 'italiano', 'rápido']
  }
];
