import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  RecipeSchema,
  IngredientCategorySchema,
  CalculateBakersPercentageUseCase,
  CalculateFermentationYeastUseCase,
  FindRecipesByPantryUseCase,
  CANONICAL_DENSITIES,
  getIngredientDensity,
  CANONICAL_BASIC_STAPLES,
  isBasicStapleName,
  normalizeIngredientName,
  Recipe
} from '../index.js';
import { SEED_CANONICAL_RECIPES } from '../../data/seed-recipes.js';
import { SEED_CANONICAL_PANTRY } from '../../data/seed-pantry.js';

describe('Basic Staples (Fonte Única de Verdade da Despensa Básica)', () => {
  test('normalizeIngredientName deve remover acentos, caixa alta e espaços extras', () => {
    assert.equal(normalizeIngredientName('  Açúcar  Refinado '), 'acucar refinado');
    assert.equal(normalizeIngredientName('Mailänderli'), 'mailanderli');
    assert.equal(normalizeIngredientName('Massa Sablée'), 'massa sablee');
    assert.equal(normalizeIngredientName('Pimenta-do-Reino'), 'pimenta-do-reino');
  });

  test('isBasicStapleName deve reconhecer todos os básicos canônicos independentemente da categoria', () => {
    assert.ok(CANONICAL_BASIC_STAPLES.length >= 12);
    const expectedStaples = [
      { name: 'Sal', category: 'staple_seasoning' as const },
      { name: 'Sal Refinado', category: 'staple_seasoning' as const },
      { name: 'Água', category: 'liquid' as const },
      { name: 'Agua', category: 'liquid' as const },
      { name: 'Óleo Vegetal', category: 'fat_oil' as const },
      { name: 'Óleo', category: 'fat_oil' as const },
      { name: 'Azeite', category: 'fat_oil' as const },
      { name: 'Azeite de Oliva', category: 'fat_oil' as const },
      { name: 'Açúcar', category: 'sugar_sweetener' as const },
      { name: 'Açúcar Refinado', category: 'sugar_sweetener' as const },
      { name: 'Açúcar Cristal', category: 'sugar_sweetener' as const },
      { name: 'Vinagre', category: 'staple_seasoning' as const },
      { name: 'Vinagre de Álcool', category: 'staple_seasoning' as const },
      { name: 'Alho', category: 'staple_seasoning' as const },
      { name: 'Cebola', category: 'staple_seasoning' as const },
      { name: 'Pimenta-do-reino', category: 'staple_seasoning' as const },
      { name: 'Orégano', category: 'staple_seasoning' as const },
      { name: 'Páprica Defumada', category: 'staple_seasoning' as const },
      { name: 'Shoyu', category: 'liquid' as const }
    ];

    for (const item of expectedStaples) {
      assert.equal(
        isBasicStapleName(item.name, item.category),
        true,
        `${item.name} (${item.category}) deve ser reconhecido como básico`
      );
    }
  });

  test('isBasicStapleName não deve confundir ingredientes especiais ou perecíveis com básicos', () => {
    const nonStaples = [
      { name: 'Salmão', category: 'protein' as const },
      { name: 'Salsa', category: 'vegetable' as const },
      { name: 'Salsicha', category: 'protein' as const },
      { name: 'Peito de Frango', category: 'protein' as const },
      { name: 'Leite Condensado', category: 'dairy' as const },
      { name: 'Açúcar Mascavo', category: 'sugar_sweetener' as const },
      { name: 'Açúcar de Confeiteiro', category: 'sugar_sweetener' as const },
      { name: 'Vinagre de Arroz', category: 'liquid' as const },
      { name: 'Óleo de Gergelim', category: 'fat_oil' as const }
    ];

    for (const item of nonStaples) {
      assert.equal(
        isBasicStapleName(item.name, item.category),
        false,
        `${item.name} (${item.category}) NÃO deve ser tratado como básico automático`
      );
    }
  });
});

describe('FindRecipesByPantryUseCase (NFD, Fronteira de Palavra e Despensa Básica)', () => {
  const edgeRecipes: Recipe[] = [
    {
      id: 'edge-salmao',
      title: 'Salmão Grelhado com Salsa',
      baseYield: 2,
      yieldUnit: 'porções',
      prepTimeMinutes: 10,
      cookTimeMinutes: 15,
      isBakingRecipe: false,
      ingredients: [
        { id: 'e1', name: 'Salmão', amount: 300, unit: 'g', isStaple: false, category: 'protein' },
        { id: 'e2', name: 'Salsa', amount: 15, unit: 'g', isStaple: false, category: 'vegetable' },
        { id: 'e3', name: 'Sal', amount: 4, unit: 'g', isStaple: true, category: 'staple_seasoning' },
        { id: 'e4', name: 'Azeite', amount: 15, unit: 'g', isStaple: true, category: 'fat_oil' }
      ],
      steps: ['Grelhe o salmão com azeite e sal e finalize com salsa.'],
      tags: ['peixe']
    },
    {
      id: 'edge-brigadeiro',
      title: 'Brigadeiro Teste',
      baseYield: 10,
      yieldUnit: 'unidades',
      prepTimeMinutes: 5,
      cookTimeMinutes: 12,
      isBakingRecipe: false,
      ingredients: [
        { id: 'b1', name: 'Leite Condensado', amount: 395, unit: 'g', isStaple: false, category: 'dairy' },
        { id: 'b2', name: 'Manteiga', amount: 20, unit: 'g', isStaple: false, category: 'fat_oil' },
        { id: 'b3', name: 'Cacau em Pó', amount: 30, unit: 'g', isStaple: false, category: 'sugar_sweetener' }
      ],
      steps: ['Cozinhe tudo em fogo baixo até desgrudar do fundo.'],
      tags: ['doce']
    },
    {
      id: 'edge-arroz-basico',
      title: 'Arroz Simples',
      baseYield: 4,
      yieldUnit: 'porções',
      prepTimeMinutes: 5,
      cookTimeMinutes: 15,
      isBakingRecipe: false,
      ingredients: [
        { id: 'a1', name: 'Arroz Branco', amount: 200, unit: 'g', isStaple: false, category: 'flour_grain' },
        { id: 'a2', name: 'Água', amount: 400, unit: 'g', isStaple: false, category: 'liquid' },
        { id: 'a3', name: 'Óleo Vegetal', amount: 15, unit: 'g', isStaple: false, category: 'fat_oil' },
        { id: 'a4', name: 'Alho', amount: 10, unit: 'g', isStaple: false, category: 'staple_seasoning' },
        { id: 'a5', name: 'Sal', amount: 4, unit: 'g', isStaple: false, category: 'staple_seasoning' }
      ],
      steps: ['Refogue o alho no óleo, junte arroz, água e sal.'],
      tags: ['dia a dia']
    }
  ];

  test('Sal não deve dar falso positivo para Salmão ou Salsa; Leite não deve dar falso positivo para Leite Condensado', () => {
    const res = FindRecipesByPantryUseCase.execute(
      edgeRecipes,
      ['Sal', 'Leite', 'Manteiga', 'Cacau em Pó'],
      true
    );

    assert.equal(res.readyToCook.length, 0, 'Nenhuma receita deve ficar pronta por colisão de substring');
    const brigMissing = res.missingOneIngredient.find((r) => r.recipe.id === 'edge-brigadeiro');
    assert.ok(brigMissing, 'Brigadeiro deve aparecer em falta 1 ingrediente (Leite Condensado)');
    assert.equal(brigMissing.missingIngredients[0].name, 'Leite Condensado');
  });

  test('Deve casar ingredientes ignorando acentos (NFD) e respeitar assumeBasicStaples para Água e Óleo', () => {
    const res = FindRecipesByPantryUseCase.execute(
      edgeRecipes,
      ['arroz branco'],
      true
    );

    assert.equal(res.readyToCook.length, 1);
    assert.equal(res.readyToCook[0].recipe.id, 'edge-arroz-basico');

    const resStrict = FindRecipesByPantryUseCase.execute(
      edgeRecipes,
      ['arroz branco'],
      false
    );
    assert.equal(resStrict.readyToCook.length, 0, 'Com básicos desligados, água/óleo/alho/sal faltam');
  });

  test('Deve casar equivalências seguras (Ovo/Ovos, Açúcar/Açúcar Refinado, Azeite/Azeite de Oliva)', () => {
    const recipeWithEggs: Recipe[] = [
      {
        id: 'edge-ovos',
        title: 'Ovos Mexidos',
        baseYield: 1,
        yieldUnit: 'porção',
        prepTimeMinutes: 2,
        cookTimeMinutes: 3,
        isBakingRecipe: false,
        ingredients: [
          { id: 'o1', name: 'Ovos', amount: 150, unit: 'g', isStaple: false, category: 'protein' },
          { id: 'o2', name: 'Azeite de Oliva', amount: 10, unit: 'g', isStaple: false, category: 'fat_oil' }
        ],
        steps: ['Mexa os ovos no azeite.'],
        tags: ['rápido']
      }
    ];

    const res = FindRecipesByPantryUseCase.execute(recipeWithEggs, ['Ovo', 'Azeite'], false);
    assert.equal(res.readyToCook.length, 1);
  });
});

describe('CANONICAL_DENSITIES Expandida', () => {
  test('Deve conter ao menos 50 entradas calibradas e resolver termos específicos antes de genéricos', () => {
    assert.ok(CANONICAL_DENSITIES.length >= 50, `Esperado >= 50 densidades, obtido ${CANONICAL_DENSITIES.length}`);

    // Leite condensado (~1.30 g/ml) não deve colidir com leite (1.02 g/ml)
    const condensedDensity = getIngredientDensity('Leite Condensado').toNumber();
    assert.ok(condensedDensity >= 1.25 && condensedDensity <= 1.35, `Leite condensado esperado ~1.30, obtido ${condensedDensity}`);

    // Sem acento (NFD)
    const icingSugarDensity = getIngredientDensity('acucar de confeiteiro').toNumber();
    assert.ok(icingSugarDensity >= 0.48 && icingSugarDensity <= 0.56, `Açúcar de confeiteiro esperado ~0.50, obtido ${icingSugarDensity}`);

    // Novos ingredientes essenciais
    assert.ok(getIngredientDensity('Queijo Parmesão Ralado').toNumber() < 0.50);
    assert.ok(getIngredientDensity('Farinha de Rosca').toNumber() < 0.55);
    assert.ok(getIngredientDensity('Shoyu').toNumber() > 1.10);
    assert.ok(getIngredientDensity('Milho de Pipoca').toNumber() > 0.75);
    assert.ok(getIngredientDensity('Bicarbonato de Sódio').toNumber() >= 0.90);
    assert.ok(getIngredientDensity('Fermento Biológico Fresco').toNumber() >= 1.00);
  });
});

describe('SEED_CANONICAL_PANTRY (Catálogo Independente da Despensa Base)', () => {
  test('Deve conter ao menos 80 ingredientes únicos cobrindo todas as 9 categorias e todos os básicos', () => {
    assert.ok(SEED_CANONICAL_PANTRY.length >= 80, `Esperado >= 80 itens, obtido ${SEED_CANONICAL_PANTRY.length}`);

    const seen = new Set<string>();
    const categoriesCovered = new Set<string>();

    for (const item of SEED_CANONICAL_PANTRY) {
      const norm = normalizeIngredientName(item.name);
      assert.ok(!seen.has(norm), `Ingrediente duplicado na despensa base: ${item.name}`);
      seen.add(norm);
      categoriesCovered.add(item.category);
    }

    for (const cat of IngredientCategorySchema.options) {
      assert.ok(categoriesCovered.has(cat), `Categoria ausente na despensa base: ${cat}`);
    }

    const stapleItemsInPantry = SEED_CANONICAL_PANTRY.filter((item) =>
      isBasicStapleName(item.name, item.category)
    );
    assert.ok(stapleItemsInPantry.length >= 12, `Esperado >= 12 básicos na despensa, obtido ${stapleItemsInPantry.length}`);
  });
});

describe('SEED_CANONICAL_RECIPES (Integridade do Catálogo Oficial >= 52 Receitas)', () => {
  test('Todas as receitas devem passar no RecipeSchema, ter IDs únicos e sem travessões ou emojis', () => {
    assert.ok(SEED_CANONICAL_RECIPES.length >= 52, `Esperado >= 52 receitas, obtido ${SEED_CANONICAL_RECIPES.length}`);

    const recipeIds = new Set<string>();
    const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

    for (const recipe of SEED_CANONICAL_RECIPES) {
      RecipeSchema.parse(recipe);
      assert.ok(!recipeIds.has(recipe.id), `ID de receita duplicado: ${recipe.id}`);
      recipeIds.add(recipe.id);

      assert.ok(!recipe.title.includes('—'), `Travessão encontrado no título de ${recipe.id}`);
      assert.ok(!emojiRegex.test(recipe.title), `Emoji encontrado no título de ${recipe.id}`);

      const ingIds = new Set<string>();
      for (const ing of recipe.ingredients) {
        assert.ok(!ingIds.has(ing.id), `ID de ingrediente duplicado em ${recipe.id}: ${ing.id}`);
        ingIds.add(ing.id);
        assert.ok(!ing.name.includes('—'), `Travessão no ingrediente ${ing.name} de ${recipe.id}`);
      }

      for (const step of recipe.steps) {
        assert.ok(!step.includes('—'), `Travessão no passo de ${recipe.id}: ${step}`);
        assert.ok(!emojiRegex.test(step), `Emoji no passo de ${recipe.id}: ${step}`);
      }
    }
  });

  test('Todas as receitas com isBakingRecipe=true devem passar no CalculateBakersPercentageUseCase', () => {
    const bakingRecipes = SEED_CANONICAL_RECIPES.filter((r) => r.isBakingRecipe);
    assert.ok(bakingRecipes.length >= 14, `Esperado >= 14 receitas de panificação/confeitaria, obtido ${bakingRecipes.length}`);

    for (const recipe of bakingRecipes) {
      const result = CalculateBakersPercentageUseCase.execute(recipe.ingredients);
      assert.ok(result.totalFlourGrams.toNumber() > 0, `Farinha total <= 0 em ${recipe.id}`);
      assert.ok(Number.isFinite(result.hydrationPercentage.toNumber()), `Hidratação inválida em ${recipe.id}`);
    }

    // Bug corrigido em rec-05 (Bolo de Cenoura): Achocolatado não pode ser flour_grain
    const carrotCake = SEED_CANONICAL_RECIPES.find((r) => r.id === 'rec-05')!;
    const achocolatado = carrotCake.ingredients.find((i) => normalizeIngredientName(i.name).includes('achocolatado') || normalizeIngredientName(i.name).includes('cacau'));
    assert.ok(achocolatado, 'Bolo de cenoura deve conter achocolatado ou cacau');
    assert.notEqual(achocolatado.category, 'flour_grain', 'Achocolatado não deve inflar o total de farinha na Porcentagem de Padeiro');
  });

  test('Gatilho de fermento biológico deve ativar nas massas fermentadas e ficar desligado em bolos e cookies', () => {
    const expectedBioYeastIds = ['rec-01', 'rec-02', 'rec-26', 'rec-43', 'rec-46'];
    for (const id of expectedBioYeastIds) {
      const rec = SEED_CANONICAL_RECIPES.find((r) => r.id === id);
      assert.ok(rec, `Receita ${id} deve existir no catálogo`);
      const detected = CalculateFermentationYeastUseCase.detectRecipeBiologicalYeast(rec);
      assert.ok(detected, `Receita ${id} (${rec.title}) deveria acionar o calculador de fermento biológico`);
    }

    const expectedNoBioYeastIds = ['rec-04', 'rec-05', 'rec-06', 'rec-27', 'rec-28', 'rec-29', 'rec-35', 'rec-37', 'rec-39', 'rec-47'];
    for (const id of expectedNoBioYeastIds) {
      const rec = SEED_CANONICAL_RECIPES.find((r) => r.id === id);
      assert.ok(rec, `Receita ${id} deve existir no catálogo`);
      assert.equal(
        CalculateFermentationYeastUseCase.detectRecipeBiologicalYeast(rec),
        null,
        `Receita ${id} (${rec.title}) NÃO deve acionar fermento biológico`
      );
    }
  });

  test('As 6 receitas pessoais do vault devem estar incorporadas no catálogo oficial', () => {
    const personalChecks = [
      { id: 'rec-27', keyword: 'sablee' },
      { id: 'rec-28', keyword: 'cookie' },
      { id: 'rec-29', keyword: 'mailanderli' },
      { id: 'rec-30', keyword: 'sushi' },
      { id: 'rec-31', keyword: 'risoto' },
      { id: 'rec-32', keyword: 'sagu' }
    ];

    for (const check of personalChecks) {
      const rec = SEED_CANONICAL_RECIPES.find((r) => r.id === check.id);
      assert.ok(rec, `Receita pessoal ${check.id} ausente`);
      assert.ok(
        normalizeIngredientName(rec.title).includes(check.keyword),
        `Receita ${check.id} deveria conter "${check.keyword}" no título (obtido: ${rec.title})`
      );
    }
  });

  test('Todos os ingredientes das 52 receitas canônicas devem existir no catálogo base da despensa sem divergência de grafia', () => {
    const pantryNormSet = new Set(
      SEED_CANONICAL_PANTRY.map((item) => normalizeIngredientName(item.name))
    );
    const missing: string[] = [];

    for (const recipe of SEED_CANONICAL_RECIPES) {
      for (const ing of recipe.ingredients) {
        const norm = normalizeIngredientName(ing.name);
        if (!pantryNormSet.has(norm)) {
          missing.push(`${recipe.id}: ${ing.name}`);
        }
      }
    }

    assert.deepEqual(
      missing,
      [],
      `Ingredientes de receitas ausentes em SEED_CANONICAL_PANTRY: ${missing.join(', ')}`
    );
  });

  test('Brioche (rec-43) deve ser detectado como massa enriquecida e Pão Francês (rec-46) como massa magra', () => {
    const brioche = SEED_CANONICAL_RECIPES.find((r) => r.id === 'rec-43')!;
    const frenchBread = SEED_CANONICAL_RECIPES.find((r) => r.id === 'rec-46')!;

    const briocheCalc = CalculateFermentationYeastUseCase.execute({
      flourGrams: 500,
      hours: 4,
      temperatureC: 24,
      ingredients: brioche.ingredients
    });
    const frenchCalc = CalculateFermentationYeastUseCase.execute({
      flourGrams: 500,
      hours: 4,
      temperatureC: 24,
      ingredients: frenchBread.ingredients
    });

    assert.equal(briocheCalc.isEnrichedDough, true);
    assert.equal(frenchCalc.isEnrichedDough, false);
  });
});
