import { Recipe } from '../domain/schemas/recipe.schema.js';
import { SEED_BAKING_RECIPES } from './seeds/baking.js';
import { SEED_SWEETS_RECIPES } from './seeds/sweets.js';
import { SEED_DAILY_RECIPES } from './seeds/daily.js';
import { SEED_SNACKS_RECIPES } from './seeds/snacks.js';
import { SEED_INTERNATIONAL_RECIPES } from './seeds/international.js';

/**
 * Carga semente canônica oficial do GastroRatio (52 receitas calibradas em gramas).
 * Agregada a partir dos módulos temáticos em src/data/seeds/ mantendo ordem canônica por ID.
 */
export const SEED_CANONICAL_RECIPES: Recipe[] = [
  ...SEED_BAKING_RECIPES,
  ...SEED_SWEETS_RECIPES,
  ...SEED_DAILY_RECIPES,
  ...SEED_SNACKS_RECIPES,
  ...SEED_INTERNATIONAL_RECIPES
].sort((a, b) => {
  const numA = parseInt(a.id.replace(/\D/g, ''), 10) || 0;
  const numB = parseInt(b.id.replace(/\D/g, ''), 10) || 0;
  return numA - numB;
});

export {
  SEED_BAKING_RECIPES,
  SEED_SWEETS_RECIPES,
  SEED_DAILY_RECIPES,
  SEED_SNACKS_RECIPES,
  SEED_INTERNATIONAL_RECIPES
};
