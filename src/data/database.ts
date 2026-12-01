import { Dexie, type Table } from 'dexie';
import {
  Recipe, RecipeSchema,
  PantryItem,
  IngredientCategory,
  CustomSubstitution, CustomSubstitutionSchema
} from '../domain/schemas/recipe.schema.js';
import { isBasicStapleName, normalizeIngredientName } from '../domain/constants/basic-staples.js';
import { SEED_CANONICAL_RECIPES } from './seed-recipes.js';
import { SEED_CANONICAL_PANTRY } from './seed-pantry.js';

export interface AppSetting {
  key: string;
  value: any;
}

const normalizeName = (str: string) => normalizeIngredientName(str);

/**
 * Monta a lista deduplicada da despensa canônica combinando o catálogo base independente
 * (SEED_CANONICAL_PANTRY) com quaisquer ingredientes adicionais das receitas canônicas.
 */
function buildCanonicalPantryItems(assumeBasicStaples: boolean): PantryItem[] {
  const uniqueIngredients = new Map<string, PantryItem>();
  let idCounter = 0;

  for (const baseItem of SEED_CANONICAL_PANTRY) {
    const normalized = normalizeName(baseItem.name);
    if (!uniqueIngredients.has(normalized)) {
      uniqueIngredients.set(normalized, {
        id: `p-seed-${idCounter++}`,
        name: baseItem.name.trim(),
        category: baseItem.category,
        inStock: assumeBasicStaples && isBasicStapleName(baseItem.name, baseItem.category)
      });
    }
  }

  for (const recipe of SEED_CANONICAL_RECIPES) {
    for (const ing of recipe.ingredients) {
      const normalized = normalizeName(ing.name);
      if (!uniqueIngredients.has(normalized)) {
        const category = ing.category || 'vegetable';
        uniqueIngredients.set(normalized, {
          id: `p-seed-${idCounter++}`,
          name: ing.name.trim(),
          category,
          inStock: assumeBasicStaples && isBasicStapleName(ing.name, category)
        });
      }
    }
  }

  return Array.from(uniqueIngredients.values());
}

export class GastroRatioDatabase extends Dexie {
  recipes!: Table<Recipe, string>;
  pantry!: Table<PantryItem, string>;
  settings!: Table<AppSetting, string>;
  custom_substitutions!: Table<CustomSubstitution, string>;

  constructor() {
    super('GastroRatioDB');
    this.version(1).stores({
      recipes: 'id, title, isBakingRecipe, *tags',
      pantry: 'id, name, category, inStock',
      settings: 'key'
    });
    // v2: Adiciona tabela de substituições personalizadas
    this.version(2).stores({
      recipes: 'id, title, isBakingRecipe, *tags',
      pantry: 'id, name, category, inStock',
      settings: 'key',
      custom_substitutions: 'id, originalIngredient, substituteIngredient, source'
    });
  }

  /**
   * Inicializa o banco de dados local com o catálogo oficial de 52 receitas canônicas
   * e a despensa base brasileira. Executado em transação ACID atômica e não-destrutiva.
   */
  async initializeDatabase(): Promise<void> {
    await this.transaction('rw', [this.recipes, this.pantry, this.settings], async () => {
      const count = await this.recipes.count();
      if (count === 0) {
        // Validação estrita Zod de cada receita da carga semente
        for (const recipe of SEED_CANONICAL_RECIPES) {
          RecipeSchema.parse(recipe);
        }
        await this.recipes.bulkAdd(SEED_CANONICAL_RECIPES);

        // Despensa base canônica com itens básicos pré-marcados para refletir o toggle ON
        const canonicalPantry = buildCanonicalPantryItems(true);
        await this.pantry.bulkAdd(canonicalPantry);

        // Preferência padrão: Despensa Básica Assumida = ON
        await this.settings.put({ key: 'assume_basic_staples', value: true });
        await this.settings.put({ key: 'pantry_clean_default_v3', value: true });
        await this.settings.put({ key: 'pantry_category_fix_v4', value: true });
        await this.settings.put({ key: 'seed_pizza_60_v5', value: true });
        await this.settings.put({ key: 'seed_pizza_60_steps_v6', value: true });
        await this.settings.put({ key: 'seed_official_catalog_v7', value: true });
      } else {
        // Migração: limpar seleções prévias indesejadas em bancos locais existentes
        const isCleaned = await this.settings.get('pantry_clean_default_v3');
        if (!isCleaned) {
          const allItems = await this.pantry.toArray();
          for (const item of allItems) {
            if (item.inStock) {
              await this.pantry.update(item.id, { inStock: false });
            }
          }
          await this.settings.put({ key: 'pantry_clean_default_v3', value: true });
        }

        // Migração: corrigir categorias hardcoded antigas
        const isCategoriesFixed = await this.settings.get('pantry_category_fix_v4');
        if (!isCategoriesFixed) {
          const allRecipes = await this.recipes.toArray();
          const categoryMap = new Map<string, string>();
          for (const recipe of allRecipes) {
            for (const ing of recipe.ingredients) {
              const norm = normalizeName(ing.name);
              if (!categoryMap.has(norm)) {
                categoryMap.set(norm, ing.category || 'vegetable');
              }
            }
          }
          const allPantry = await this.pantry.toArray();
          for (const item of allPantry) {
            const norm = normalizeName(item.name);
            const correctCategory = categoryMap.get(norm) as IngredientCategory | undefined;
            if (correctCategory && item.category !== correctCategory) {
              await this.pantry.update(item.id, { category: correctCategory });
            }
          }
          await this.settings.put({ key: 'pantry_category_fix_v4', value: true });
        }

        // Migração: adicionar receita canônica Massa de Pizza de Forno (Hidratação 60%) em bancos existentes
        const hasPizza60 = await this.settings.get('seed_pizza_60_v5');
        if (!hasPizza60) {
          const pizzaSeed = SEED_CANONICAL_RECIPES.find((r) => r.id === 'rec-26');
          if (pizzaSeed) {
            const existing = await this.recipes.get('rec-26');
            if (!existing) {
              RecipeSchema.parse(pizzaSeed);
              await this.recipes.add(pizzaSeed);
            }
          }
          await this.settings.put({ key: 'seed_pizza_60_v5', value: true });
        }

        // Migração: atualizar modo de preparo genérico da Massa de Pizza de Forno (rec-26)
        const hasPizzaStepsV6 = await this.settings.get('seed_pizza_60_steps_v6');
        if (!hasPizzaStepsV6) {
          const pizzaSeed = SEED_CANONICAL_RECIPES.find((r) => r.id === 'rec-26');
          if (pizzaSeed) {
            const existing = await this.recipes.get('rec-26');
            if (existing) {
              await this.recipes.update('rec-26', {
                description: pizzaSeed.description,
                steps: pizzaSeed.steps
              });
            }
          }
          await this.settings.put({ key: 'seed_pizza_60_steps_v6', value: true });
        }

        // Migração v7: oficialização do catálogo de 52 receitas, despensa base expandida e básicos corrigidos
        const hasOfficialCatalogV7 = await this.settings.get('seed_official_catalog_v7');
        if (!hasOfficialCatalogV7) {
          const stapleSetting = await this.settings.get('assume_basic_staples');
          const assumeBasic = stapleSetting ? Boolean(stapleSetting.value) : true;

          // 1. Inserir novas receitas canônicas sem sobrescrever criações do usuário
          for (const seedRecipe of SEED_CANONICAL_RECIPES) {
            RecipeSchema.parse(seedRecipe);
            const existing = await this.recipes.get(seedRecipe.id);
            if (!existing) {
              await this.recipes.add(seedRecipe);
            } else if (seedRecipe.id === 'rec-05') {
              // Correção cirúrgica: Achocolatado estava como flour_grain no Bolo de Cenoura
              const hasBrokenCategory = existing.ingredients.some(
                (i) => normalizeName(i.name).includes('achocolatado') && i.category === 'flour_grain'
              );
              if (hasBrokenCategory) {
                await this.recipes.put(seedRecipe);
              }
            } else if (seedRecipe.id === 'rec-24') {
              const hasTypo = existing.steps.some((s) => s.includes('casi macios'));
              if (hasTypo) {
                await this.recipes.update('rec-24', { steps: seedRecipe.steps });
              }
            }
          }

          // 2. Mesclar despensa base expandida sem duplicar itens já existentes (NFD)
          const existingPantry = await this.pantry.toArray();
          const existingByNorm = new Map<string, PantryItem>();
          for (const item of existingPantry) {
            existingByNorm.set(normalizeName(item.name), item);
          }

          // Corrigir categoria antiga de Achocolatado na despensa existente
          const existingAchocolatado = existingByNorm.get(normalizeName('Achocolatado'));
          if (existingAchocolatado && existingAchocolatado.category === 'flour_grain') {
            await this.pantry.update(existingAchocolatado.id, { category: 'sugar_sweetener' });
            existingAchocolatado.category = 'sugar_sweetener';
          }

          // Adicionar itens novos da despensa canônica
          const canonicalPantry = buildCanonicalPantryItems(assumeBasic);
          const toInsert: PantryItem[] = [];
          let suffix = 0;
          for (const candidate of canonicalPantry) {
            const norm = normalizeName(candidate.name);
            if (!existingByNorm.has(norm)) {
              const newItem: PantryItem = {
                ...candidate,
                id: `p-v7-${Date.now()}-${suffix++}`
              };
              toInsert.push(newItem);
              existingByNorm.set(norm, newItem);
            }
          }

          if (toInsert.length > 0) {
            await this.pantry.bulkAdd(toInsert);
          }

          // 3. Sincronizar seleção dos itens básicos canônicos quando o toggle estiver ativo
          if (assumeBasic) {
            for (const item of existingPantry) {
              if (isBasicStapleName(item.name, item.category) && !item.inStock) {
                await this.pantry.update(item.id, { inStock: true });
              }
            }
          }

          await this.settings.put({ key: 'seed_official_catalog_v7', value: true });
        }
      }
    });
  }

  /**
   * Atualização atômica ACID de receita com validação de schema e sincronização deduplicada na Despensa.
   * Impacto: deduplicação NFD previne criação de cartões duplicados por acentuação ou caixa.
   */
  async saveRecipeTransaction(recipe: Recipe): Promise<void> {
    RecipeSchema.parse(recipe);
    await this.transaction('rw', [this.recipes, this.pantry, this.settings], async () => {
      await this.recipes.put(recipe);

      const stapleSetting = await this.settings.get('assume_basic_staples');
      const assumeBasic = stapleSetting ? Boolean(stapleSetting.value) : true;

      const existingPantry = await this.pantry.toArray();
      const existingNames = new Set(existingPantry.map((i) => normalizeName(i.name)));

      const newPantryItems: PantryItem[] = [];
      for (const ingredient of recipe.ingredients) {
        const name = ingredient.name.trim();
        const normalized = normalizeName(name);

        if (!existingNames.has(normalized)) {
          existingNames.add(normalized);
          const category = ingredient.category || 'vegetable';
          const isBasicStaple = ingredient.isStaple || isBasicStapleName(name, category);
          newPantryItems.push({
            id: `p-import-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            name: name.charAt(0).toUpperCase() + name.slice(1),
            category,
            inStock: assumeBasic && isBasicStaple
          });
        }
      }

      if (newPantryItems.length > 0) {
        await this.pantry.bulkAdd(newPantryItems);
      }
    });
  }

  /**
   * Exclui atomicamente uma receita do catálogo.
   * Impacto: NÃO remove itens da despensa (ingredientes de outras receitas permanecem ativos).
   */
  async deleteRecipeTransaction(id: string): Promise<void> {
    await this.transaction('rw', [this.recipes], async () => {
      await this.recipes.delete(id);
    });
  }

  /**
   * Adiciona um novo item manual ou reativa um existente se os nomes colidirem (ignorando acentos e maiúsculas).
   * Impacto: Utilizado pelo input rápido de despensa. Não cria duplicatas.
   */
  async addOrUpdatePantryItem(name: string, category: IngredientCategory): Promise<void> {
    await this.transaction('rw', this.pantry, async () => {
      const all = await this.pantry.toArray();
      const targetNormalized = normalizeName(name);
      const existing = all.find((item) => normalizeName(item.name) === targetNormalized);

      if (existing) {
        await this.pantry.update(existing.id, {
          inStock: true,
          category: category !== 'vegetable' ? category : existing.category
        });
      } else {
        await this.pantry.put({
          id: `p-manual-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          name: name.charAt(0).toUpperCase() + name.slice(1),
          category,
          inStock: true
        });
      }
    });
  }

  /**
   * Edita nome e categoria de um item existente na despensa.
   * Verifica se o novo nome colide com outro item (NFD). Se colidir, rejeita.
   * Impacto: Não afeta receitas nem substituições existentes.
   */
  async editPantryItem(id: string, newName: string, newCategory: IngredientCategory): Promise<{ ok: boolean; error?: string }> {
    const all = await this.pantry.toArray();
    const targetNormalized = normalizeName(newName);
    const collision = all.find((item) => normalizeName(item.name) === targetNormalized && item.id !== id);
    if (collision) {
      return { ok: false, error: `Já existe um ingrediente chamado "${collision.name}".` };
    }
    await this.pantry.update(id, {
      name: newName.trim().charAt(0).toUpperCase() + newName.trim().slice(1),
      category: newCategory
    });
    return { ok: true };
  }

  /**
   * Exclui um item da despensa. Também remove substituições vinculadas a esse ingrediente.
   * Impacto: Pode tornar substituições de ScaleView inaplicáveis se o original for deletado.
   */
  async deletePantryItem(id: string): Promise<void> {
    const item = await this.pantry.get(id);
    if (!item) return;
    const nameNorm = normalizeName(item.name);
    await this.transaction('rw', [this.pantry, this.custom_substitutions], async () => {
      await this.pantry.delete(id);
      const subs = await this.custom_substitutions.toArray();
      for (const s of subs) {
        if (normalizeName(s.originalIngredient) === nameNorm || normalizeName(s.substituteIngredient) === nameNorm) {
          await this.custom_substitutions.delete(s.id);
        }
      }
    });
  }

  // CRUD de Substituições Personalizadas

  /**
   * Salva uma substituição personalizada. Valida duplicidade (originalIngredient + substituteIngredient).
   */
  async saveCustomSubstitution(sub: CustomSubstitution): Promise<{ ok: boolean; error?: string }> {
    CustomSubstitutionSchema.parse(sub);
    const all = await this.custom_substitutions.toArray();
    const collision = all.find(
      (s) =>
        s.id !== sub.id &&
        normalizeName(s.originalIngredient) === normalizeName(sub.originalIngredient) &&
        normalizeName(s.substituteIngredient) === normalizeName(sub.substituteIngredient)
    );
    if (collision) {
      return { ok: false, error: `Substituição ${sub.originalIngredient} -> ${sub.substituteIngredient} já existe.` };
    }
    await this.custom_substitutions.put(sub);
    return { ok: true };
  }

  /**
   * Remove uma substituição personalizada pelo id.
   */
  async deleteCustomSubstitution(id: string): Promise<void> {
    await this.custom_substitutions.delete(id);
  }

  /**
   * Retorna substituições (custom) para um dado nome de ingrediente.
   */
  async getSubstitutionsForIngredient(ingredientName: string): Promise<CustomSubstitution[]> {
    const norm = normalizeName(ingredientName);
    return this.custom_substitutions
      .filter((s) => normalizeName(s.originalIngredient) === norm)
      .toArray();
  }

  // Reset e Sincronização

  /**
   * Restaura o banco de receitas e a despensa para a carga canônica oficial (52 receitas + despensa base).
   * Também limpa substituições customizadas.
   * Impacto: Destrói dados do usuário exceto settings (API Key preservada).
   */
  async resetToSeed(): Promise<void> {
    await this.transaction('rw', [this.recipes, this.pantry, this.custom_substitutions, this.settings], async () => {
      const stapleSetting = await this.settings.get('assume_basic_staples');
      const assumeBasic = stapleSetting ? Boolean(stapleSetting.value) : true;

      await this.recipes.clear();
      await this.pantry.clear();
      await this.custom_substitutions.clear();

      await this.recipes.bulkAdd(SEED_CANONICAL_RECIPES);

      const canonicalPantry = buildCanonicalPantryItems(assumeBasic);
      await this.pantry.bulkAdd(canonicalPantry);

      await this.settings.put({ key: 'seed_official_catalog_v7', value: true });
    });
  }

  /**
   * Desmarca todos os itens da bancada de uma só vez.
   */
  async clearAllPantryStock(): Promise<void> {
    await this.transaction('rw', this.pantry, async () => {
      const all = await this.pantry.toArray();
      for (const item of all) {
        if (item.inStock) {
          await this.pantry.update(item.id, { inStock: false });
        }
      }
    });
  }

  /**
   * Marca todos os itens da bancada.
   */
  async selectAllPantryStock(): Promise<void> {
    await this.transaction('rw', this.pantry, async () => {
      const all = await this.pantry.toArray();
      for (const item of all) {
        if (!item.inStock) {
          await this.pantry.update(item.id, { inStock: true });
        }
      }
    });
  }

  /**
   * Altera inStock para TODOS os itens da Despensa Básica canônica (sal, água, óleo, azeite,
   * açúcar, vinagre, alho, cebola, pimenta-do-reino, orégano, páprica, shoyu e temperos secos).
   */
  async setBasicStaplesStock(inStockStatus: boolean): Promise<void> {
    await this.transaction('rw', this.pantry, async () => {
      const all = await this.pantry.toArray();
      for (const item of all) {
        if (isBasicStapleName(item.name, item.category) && item.inStock !== inStockStatus) {
          await this.pantry.update(item.id, { inStock: inStockStatus });
        }
      }
    });
  }
}

export const db = new GastroRatioDatabase();
