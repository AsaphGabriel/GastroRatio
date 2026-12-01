import { Recipe, RecipeIngredient } from '../schemas/recipe.schema.js';
import { ConvertUnitsUseCase } from './ConvertUnits.js';

export type FermentationMode = 'ambient' | 'cold_fermentation';
export type BiologicalYeastType = 'dry' | 'fresh';

export interface DetectedBiologicalYeast {
  readonly ingredient: RecipeIngredient;
  readonly yeastType: BiologicalYeastType;
}

export interface FermentationYeastInput {
  readonly flourGrams: number;
  readonly hours: number;
  readonly temperatureC: number;
  readonly yeastType?: BiologicalYeastType;
  readonly ingredients?: readonly RecipeIngredient[];
  readonly isEnrichedDoughOverride?: boolean;
}

export interface FermentationYeastResult {
  readonly yeastGrams: number;
  readonly bakersPercentage: number;
  readonly equivalentDryPercentage: number;
  readonly mode: FermentationMode;
  readonly isEnrichedDough: boolean;
  readonly warning?: string;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Motor determinístico e puro de fermentação biológica por tempo e temperatura.
 * Calibrado para clima neutro de referência (24 °C), regra térmica dos 8 °C,
 * retardo a frio em geladeira (2 °C a 8 °C), massas enriquecidas e conversão seco/fresco.
 */
export class CalculateFermentationYeastUseCase {
  public static isFlourIngredient(ingredient: Pick<RecipeIngredient, 'name' | 'category'>): boolean {
    const norm = normalizeText(ingredient.name);
    return (
      ingredient.category === 'flour_grain' ||
      norm.includes('farinha') ||
      norm.includes('polvilho') ||
      norm.includes('fuba') ||
      norm.includes('semolina')
    );
  }

  public static isBiologicalYeastIngredient(
    ingredient: Pick<RecipeIngredient, 'name' | 'category'>
  ): boolean {
    const norm = normalizeText(ingredient.name);

    // Exclusão explícita de agentes químicos e fermento natural (levain)
    if (
      /\b(quimic\w*|bicarbonato|royal|amoniaco|levain)\b/.test(norm) ||
      norm.includes('po royal') ||
      norm.includes('fermento quimico') ||
      norm.includes('fermento para bolo') ||
      norm.includes('fermento em po') ||
      norm.includes('baking powder') ||
      norm.includes('baking soda') ||
      norm.includes('fermento natural')
    ) {
      return false;
    }

    const hasLeaveningContext =
      ingredient.category === 'leavening' || /\b(fermento|levedura)\b/.test(norm);

    if (!hasLeaveningContext) {
      return false;
    }

    return /\b(biologic\w*|seco|fresco|instantane\w*|tablete|prensado)\b/.test(norm);
  }

  public static detectYeastType(ingredientName: string): BiologicalYeastType {
    const norm = normalizeText(ingredientName);
    return /\b(fresco|tablete|prensado)\b/.test(norm) ? 'fresh' : 'dry';
  }

  public static detectRecipeBiologicalYeast(
    recipe: Pick<Recipe, 'isBakingRecipe' | 'ingredients'>
  ): DetectedBiologicalYeast | null {
    if (!recipe.isBakingRecipe) {
      return null;
    }

    const found = recipe.ingredients.find((ing) => this.isBiologicalYeastIngredient(ing));
    if (!found) {
      return null;
    }

    return {
      ingredient: found,
      yeastType: this.detectYeastType(found.name)
    };
  }

  public static detectEnrichedDough(ingredients: readonly RecipeIngredient[]): boolean {
    if (ingredients.length === 0) {
      return false;
    }

    let totalFlourGrams = 0;
    let totalSugarAndFatGrams = 0;

    for (const ing of ingredients) {
      const grams = ConvertUnitsUseCase.execute(ing.name, ing.amount, ing.unit).grams.toNumber();
      const norm = normalizeText(ing.name);

      if (this.isFlourIngredient(ing)) {
        totalFlourGrams += grams;
        continue;
      }

      const isSugar =
        ing.category === 'sugar_sweetener' ||
        /\b(acucar|mel|melado|mascavo|demerara|cristal|glicose|glucose|xarope|leite condensado)\b/.test(norm);

      const isFat =
        ing.category === 'fat_oil' ||
        /\b(manteiga|margarina|oleo|azeite|banha|gordura)\b/.test(norm);

      if (isSugar || isFat) {
        totalSugarAndFatGrams += grams;
      }
    }

    if (totalFlourGrams <= 0) {
      return false;
    }

    return totalSugarAndFatGrams / totalFlourGrams > 0.08;
  }

  public static formatYeastGrams(grams: number): string {
    if (!Number.isFinite(grams) || grams <= 0) {
      return '0.1';
    }
    if (grams < 0.1) {
      return grams.toFixed(2);
    }
    if (grams < 10) {
      return grams.toFixed(1);
    }
    return Math.round(grams).toString();
  }

  public static execute(input: FermentationYeastInput): FermentationYeastResult {
    const { flourGrams, hours, temperatureC, ingredients, isEnrichedDoughOverride } = input;

    if (!Number.isFinite(flourGrams) || flourGrams <= 0) {
      throw new Error(`[FermentationYeast] Peso de farinha inválido: ${flourGrams}`);
    }
    if (!Number.isFinite(hours) || hours <= 0) {
      throw new Error(`[FermentationYeast] Tempo de fermentação deve ser positivo: ${hours}`);
    }
    if (!Number.isFinite(temperatureC)) {
      throw new Error(`[FermentationYeast] Temperatura inválida: ${temperatureC}`);
    }

    const detectedYeastIng = ingredients?.find((i) => this.isBiologicalYeastIngredient(i));
    const yeastType: BiologicalYeastType =
      input.yeastType ?? (detectedYeastIng ? this.detectYeastType(detectedYeastIng.name) : 'dry');

    const isEnrichedDough =
      isEnrichedDoughOverride !== undefined
        ? isEnrichedDoughOverride
        : ingredients
        ? this.detectEnrichedDough(ingredients)
        : false;

    const safeTemp = Math.min(60, Math.max(-10, temperatureC));

    let mode: FermentationMode;
    let rawDryPercent: number;

    if (safeTemp <= 8) {
      mode = 'cold_fermentation';
      // Curva de fermentação fria calibrada para 12h a 72h (24h em 5 °C ~= 0.44% de fermento seco)
      const coldBasePercent = 4.8 / Math.pow(hours, 0.75);
      const coldTempFactor = Math.pow(2, (5 - safeTemp) / 12);
      rawDryPercent = coldBasePercent * coldTempFactor;
    } else {
      mode = 'ambient';
      // Clima neutro (24 °C) + Regra térmica dos 8 °C
      const basePercent = 4.5 / Math.pow(hours, 1.35);
      const tempFactor = Math.pow(2, (24 - safeTemp) / 8);
      rawDryPercent = basePercent * tempFactor;
    }

    const equivalentDryPercentage = isEnrichedDough ? rawDryPercent * 1.35 : rawDryPercent;
    const freshMultiplier = yeastType === 'fresh' ? 3 : 1;
    const bakersPercentage = equivalentDryPercentage * freshMultiplier;
    const yeastGrams = (bakersPercentage / 100) * flourGrams;

    let warning: string | undefined;
    if (equivalentDryPercentage > 2.0) {
      warning =
        'Acima de 2,0% (equivalente seco): risco de sabor residual forte de fermento. Considere ampliar o tempo de fermentação ou descansar a massa em local mais fresco.';
    } else if (equivalentDryPercentage < 0.05) {
      warning =
        'Abaixo de 0,05% (equivalente seco): difícil de pesar em balança doméstica de 1 g. Use balança de precisão (0,01 g) ou dilua 1 g de fermento na água e utilize a fração correspondente.';
    }

    return {
      yeastGrams,
      bakersPercentage,
      equivalentDryPercentage,
      mode,
      isEnrichedDough,
      ...(warning ? { warning } : {})
    };
  }
}
