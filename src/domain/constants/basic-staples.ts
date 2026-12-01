import { IngredientCategory } from '../schemas/recipe.schema.js';

export interface CanonicalBasicStaple {
  readonly name: string;
  readonly category: IngredientCategory;
  readonly aliases: readonly string[];
}

/**
 * Normaliza nomes de ingredientes removendo acentos (NFD), caixa alta e espaços duplicados.
 */
export function normalizeIngredientName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Fonte Única de Verdade (Single Source of Truth) para os itens da Despensa Básica.
 * Usada pelo toggle "Assumir itens básicos" (IndexedDB + PantryView) e pelo motor de busca (FindRecipesByPantryUseCase).
 */
export const CANONICAL_BASIC_STAPLES: readonly CanonicalBasicStaple[] = [
  {
    name: 'Sal',
    category: 'staple_seasoning',
    aliases: ['sal', 'sal refinado', 'sal fino', 'sal marinho', 'sal grosso']
  },
  {
    name: 'Água',
    category: 'liquid',
    aliases: ['agua', 'agua morna', 'agua filtrada', 'agua fria', 'agua gelada', 'agua quente', 'agua fervente']
  },
  {
    name: 'Óleo Vegetal',
    category: 'fat_oil',
    aliases: ['oleo', 'oleo vegetal', 'oleo de soja', 'oleo de girassol', 'oleo de milho', 'oleo de canola']
  },
  {
    name: 'Azeite',
    category: 'fat_oil',
    aliases: ['azeite', 'azeite de oliva', 'azeite extra virgem', 'azeite extravirgem']
  },
  {
    name: 'Açúcar',
    category: 'sugar_sweetener',
    aliases: ['acucar', 'acucar refinado', 'acucar cristal', 'acucar branco']
  },
  {
    name: 'Vinagre',
    category: 'staple_seasoning',
    aliases: ['vinagre', 'vinagre de alcool', 'vinagre de maca', 'vinagre branco', 'vinagre de vinho']
  },
  {
    name: 'Alho',
    category: 'staple_seasoning',
    aliases: ['alho', 'alho picado', 'dente de alho', 'dentes de alho', 'alho em po']
  },
  {
    name: 'Cebola',
    category: 'staple_seasoning',
    aliases: ['cebola', 'cebola branca', 'cebola amarela', 'cebola roxa', 'cebola picada']
  },
  {
    name: 'Pimenta-do-reino',
    category: 'staple_seasoning',
    aliases: ['pimenta-do-reino', 'pimenta do reino', 'pimenta preta', 'pimenta do reino preta']
  },
  {
    name: 'Orégano',
    category: 'staple_seasoning',
    aliases: ['oregano', 'oregano seco']
  },
  {
    name: 'Páprica Defumada',
    category: 'staple_seasoning',
    aliases: ['paprica', 'paprica defumada', 'paprica doce', 'paprica picante']
  },
  {
    name: 'Shoyu',
    category: 'liquid',
    aliases: ['shoyu', 'molho shoyu', 'molho de soja']
  }
];

const BASIC_STAPLE_ALIAS_SET = new Set<string>();
for (const staple of CANONICAL_BASIC_STAPLES) {
  BASIC_STAPLE_ALIAS_SET.add(normalizeIngredientName(staple.name));
  for (const alias of staple.aliases) {
    BASIC_STAPLE_ALIAS_SET.add(normalizeIngredientName(alias));
  }
}

/**
 * Verifica de forma determinística se um ingrediente pertence à Despensa Básica assumida.
 * Reconhece tanto itens em staple_seasoning quanto água, óleos neutros, açúcar comum e shoyu,
 * evitando falsos positivos em variantes especiais (ex.: vinagre de arroz, açúcar mascavo, salmão).
 */
export function isBasicStapleName(name: string, category?: IngredientCategory): boolean {
  const normalized = normalizeIngredientName(name);
  if (BASIC_STAPLE_ALIAS_SET.has(normalized)) {
    return true;
  }
  if (category === 'staple_seasoning') {
    return true;
  }
  return false;
}
