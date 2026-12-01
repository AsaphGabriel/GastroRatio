import { Recipe, RecipeIngredient } from '../schemas/recipe.schema.js';
import { isBasicStapleName, normalizeIngredientName } from '../constants/basic-staples.js';

export interface RecipePantryMatch {
  readonly recipe: Recipe;
  readonly matchType: 'ready' | 'missing_one' | 'unavailable';
  readonly missingIngredients: readonly RecipeIngredient[];
  readonly totalRequiredPereciveis: number;
  readonly matchedPereciveisCount: number;
}

export interface PantrySearchResult {
  readonly readyToCook: readonly RecipePantryMatch[];
  readonly missingOneIngredient: readonly RecipePantryMatch[];
  readonly totalEvaluated: number;
}

/**
 * Famílias seguras de equivalência culinária para evitar tanto falsos negativos
 * (ex.: "Ovo" vs "Ovos", "Azeite" vs "Azeite de Oliva") quanto falsos positivos por substring
 * (ex.: "Sal" nunca casa com "Salmão"/"Salsa"; "Leite" nunca casa com "Leite Condensado").
 */
const SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ['sal', 'sal refinado', 'sal fino', 'sal marinho', 'sal grosso'],
  ['agua', 'agua morna', 'agua filtrada', 'agua fria', 'agua gelada', 'agua quente', 'agua fervente'],
  ['oleo', 'oleo vegetal', 'oleo de soja', 'oleo de girassol', 'oleo de milho', 'oleo de canola'],
  ['azeite', 'azeite de oliva', 'azeite extra virgem', 'azeite extravirgem'],
  ['acucar', 'acucar refinado', 'acucar cristal', 'acucar branco'],
  ['vinagre', 'vinagre de alcool', 'vinagre de maca', 'vinagre branco', 'vinagre de vinho'],
  ['alho', 'alho picado', 'dente de alho', 'dentes de alho'],
  ['cebola', 'cebola branca', 'cebola amarela', 'cebola roxa', 'cebola picada'],
  ['pimenta-do-reino', 'pimenta do reino', 'pimenta preta', 'pimenta do reino preta'],
  ['oregano', 'oregano seco'],
  ['paprica', 'paprica defumada', 'paprica doce', 'paprica picante'],
  ['shoyu', 'molho shoyu', 'molho de soja'],
  ['ovo', 'ovos', 'ovo inteiro', 'ovos inteiros', 'gema de ovo', 'clara de ovo'],
  ['leite', 'leite integral', 'leite desnatado', 'leite semidesnatado'],
  ['manteiga', 'manteiga sem sal', 'manteiga com sal'],
  ['queijo mussarela', 'mussarela', 'mucarela', 'queijo mucarela', 'mussarela ralada'],
  ['queijo parmesao', 'parmesao', 'queijo parmesao ralado', 'parmesao ralado'],
  ['farinha de trigo', 'farinha branca', 'farinha de trigo branca'],
  ['cacau em po', 'chocolate em po', 'cacau 100%'],
  ['gotas de chocolate', 'chocolate meio amargo', 'chocolate picado', 'chocolate em barra'],
  ['limao', 'limao tahiti', 'limao siciliano', 'suco de limao', 'raspas de limao'],
  ['molho de tomate', 'passata de tomate', 'tomate pelado'],
  ['cheiro-verde', 'cheiro verde', 'salsinha e cebolinha'],
  ['arroz arborio', 'arroz para risoto', 'arroz carnaroli'],
  ['arroz para sushi', 'arroz japones', 'arroz de sushi'],
  ['biscoito maisena', 'biscoito maizena', 'bolacha maisena'],
  ['amido de milho', 'maizena', 'maisena'],
  ['peito de frango', 'file de frango'],
  ['requeijao', 'requeijao cremoso'],
  ['caldo de legumes', 'caldo de frango', 'caldo de carne', 'caldo quente'],
  ['macarrao', 'espaguete', 'macarrao espaguete', 'macarrao penne']
];

const CANONICAL_GROUP_MAP = new Map<string, string>();
SYNONYM_GROUPS.forEach((group, idx) => {
  const groupKey = `group:${idx}`;
  for (const term of group) {
    CANONICAL_GROUP_MAP.set(normalizeIngredientName(term), groupKey);
  }
});

function toSingularBase(norm: string): string {
  if (norm.endsWith('oes') && norm.length > 4) {
    return norm.slice(0, -3) + 'ao';
  }
  if (norm.endsWith('s') && norm.length > 3 && !norm.endsWith('ss') && !norm.endsWith('is')) {
    return norm.slice(0, -1);
  }
  return norm;
}

function toCanonicalMatchKey(rawName: string): string {
  const norm = normalizeIngredientName(rawName);
  const grouped = CANONICAL_GROUP_MAP.get(norm);
  if (grouped) return grouped;

  const singular = toSingularBase(norm);
  const groupedSingular = CANONICAL_GROUP_MAP.get(singular);
  if (groupedSingular) return groupedSingular;

  return singular;
}

/**
 * Caso de uso: Filtrador de Receitas por Disponibilidade de Despensa (RF-03).
 * Implementa o Axioma da Despensa Básica Assumida (RF-02 / ADR-01) com normalização NFD,
 * chaveamento semântico O(1) e proteção contra colisões de substring.
 */
export class FindRecipesByPantryUseCase {
  public static execute(
    recipes: readonly Recipe[],
    userAvailableItemNames: readonly string[],
    assumeBasicStaples: boolean = true
  ): PantrySearchResult {
    // Normalizar insumos do usuário em Sets O(1) (exato NFD + chave de equivalência segura)
    const userExactSet = new Set<string>();
    const userCanonicalKeySet = new Set<string>();

    for (const name of userAvailableItemNames) {
      const norm = normalizeIngredientName(name);
      if (!norm) continue;
      userExactSet.add(norm);
      userCanonicalKeySet.add(toCanonicalMatchKey(norm));
    }

    const readyToCook: RecipePantryMatch[] = [];
    const missingOneIngredient: RecipePantryMatch[] = [];

    for (const recipe of recipes) {
      const missing: RecipeIngredient[] = [];
      let totalPereciveis = 0;
      let matchedPereciveis = 0;

      for (const ingredient of recipe.ingredients) {
        // Se a despensa básica estiver assumida e o item for básico canônico, pula
        if (
          assumeBasicStaples &&
          (ingredient.isStaple || isBasicStapleName(ingredient.name, ingredient.category))
        ) {
          continue;
        }

        totalPereciveis++;
        const ingNorm = normalizeIngredientName(ingredient.name);
        const ingKey = toCanonicalMatchKey(ingNorm);

        const isPresent = userExactSet.has(ingNorm) || userCanonicalKeySet.has(ingKey);

        if (isPresent) {
          matchedPereciveis++;
        } else {
          missing.push(ingredient);
        }
      }

      if (missing.length === 0) {
        readyToCook.push({
          recipe,
          matchType: 'ready',
          missingIngredients: [],
          totalRequiredPereciveis: totalPereciveis,
          matchedPereciveisCount: matchedPereciveis
        });
      } else if (missing.length === 1) {
        missingOneIngredient.push({
          recipe,
          matchType: 'missing_one',
          missingIngredients: missing,
          totalRequiredPereciveis: totalPereciveis,
          matchedPereciveisCount: matchedPereciveis
        });
      }
    }

    // Ordenar resultados por maior relevância (menor tempo de preparo / maior afinidade)
    readyToCook.sort(
      (a, b) =>
        a.recipe.prepTimeMinutes +
        a.recipe.cookTimeMinutes -
        (b.recipe.prepTimeMinutes + b.recipe.cookTimeMinutes)
    );

    return {
      readyToCook,
      missingOneIngredient,
      totalEvaluated: recipes.length
    };
  }
}
