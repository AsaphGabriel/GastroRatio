import { Density } from '../value-objects/Density.js';
import { normalizeIngredientName } from './basic-staples.js';

export const VOLUMETRIC_MEASURES_ML = {
  cup: 240,
  tablespoon: 15,
  teaspoon: 5
} as const;

export interface IngredientDensityRecord {
  readonly canonicalName: string;
  readonly gramsPerMl: number;
  readonly aliases: readonly string[];
}

/**
 * Matriz canônica expandida de densidades físicas reais (g/ml).
 * Mapeada com base em medições culinárias padronizadas (USDA / King Arthur / cozinha brasileira).
 */
export const CANONICAL_DENSITIES: readonly IngredientDensityRecord[] = [
  // Farinhas, Amidos e Grãos
  { canonicalName: 'farinha de trigo', gramsPerMl: 0.50, aliases: ['farinha', 'trigo', 'farinha branca', 'wheat flour'] },
  { canonicalName: 'farinha de trigo integral', gramsPerMl: 0.54, aliases: ['farinha integral', 'whole wheat flour'] },
  { canonicalName: 'farinha de rosca', gramsPerMl: 0.46, aliases: ['panko', 'farinha panko', 'breadcrumbs'] },
  { canonicalName: 'fubá', gramsPerMl: 0.625, aliases: ['fubá mimoso', 'farinha de milho', 'cornmeal'] },
  { canonicalName: 'polvilho doce', gramsPerMl: 0.54, aliases: ['fécula de mandioca', 'polvilho'] },
  { canonicalName: 'polvilho azedo', gramsPerMl: 0.50, aliases: ['sour cassava starch'] },
  { canonicalName: 'farinha de mandioca', gramsPerMl: 0.625, aliases: ['farinha de mesa', 'cassava flour'] },
  { canonicalName: 'aveia em flocos', gramsPerMl: 0.375, aliases: ['aveia', 'rolled oats', 'flocos finos'] },
  { canonicalName: 'amido de milho', gramsPerMl: 0.54, aliases: ['maizena', 'maisena', 'cornstarch'] },
  { canonicalName: 'arroz branco', gramsPerMl: 0.83, aliases: ['arroz', 'arroz cru', 'arroz agulhinha', 'white rice'] },
  { canonicalName: 'arroz para sushi', gramsPerMl: 0.85, aliases: ['arroz japonês', 'arroz japones', 'gohan', 'shari', 'sushi rice'] },
  { canonicalName: 'arroz arbório', gramsPerMl: 0.84, aliases: ['arroz para risoto', 'arroz carnaroli', 'arborio'] },
  { canonicalName: 'feijão carioca', gramsPerMl: 0.79, aliases: ['feijão', 'feijão preto', 'feijao cru'] },
  { canonicalName: 'milho de pipoca', gramsPerMl: 0.85, aliases: ['pipoca', 'popcorn kernels'] },
  { canonicalName: 'sagu de mandioca', gramsPerMl: 0.68, aliases: ['sagu', 'pérolas de mandioca'] },
  { canonicalName: 'coco ralado', gramsPerMl: 0.36, aliases: ['coco seco ralado', 'shredded coconut'] },
  { canonicalName: 'biscoito maisena', gramsPerMl: 0.45, aliases: ['biscoito maizena', 'bolacha maisena', 'biscoito triturado'] },

  // Chocolates e Confeitaria Seca
  { canonicalName: 'cacau em pó', gramsPerMl: 100 / 240, aliases: ['cacau', 'cocoa powder', 'chocolate em pó', 'cacau 100%'] },
  { canonicalName: 'achocolatado', gramsPerMl: 150 / 240, aliases: ['toddy', 'nescau', 'achocolatado em pó'] },
  { canonicalName: 'gotas de chocolate', gramsPerMl: 0.70, aliases: ['chocolate picado', 'chocolate meio amargo', 'chocolate ao leite', 'chocolate em barra', 'chocolate chips'] },
  { canonicalName: 'chocolate granulado', gramsPerMl: 0.65, aliases: ['granulado', 'granulado de chocolate'] },

  // Açúcares e Adoçantes
  { canonicalName: 'açúcar refinado', gramsPerMl: 200 / 240, aliases: ['açúcar', 'açúcar branco', 'sugar'] },
  { canonicalName: 'açúcar cristal', gramsPerMl: 200 / 240, aliases: ['crystal sugar'] },
  { canonicalName: 'açúcar mascavo', gramsPerMl: 220 / 240, aliases: ['mascavo', 'brown sugar'] },
  { canonicalName: 'açúcar demerara', gramsPerMl: 210 / 240, aliases: ['demerara'] },
  { canonicalName: 'açúcar de confeiteiro', gramsPerMl: 120 / 240, aliases: ['glaçúcar', 'açúcar impalpável', 'powdered sugar', 'icing sugar'] },
  { canonicalName: 'mel', gramsPerMl: 1.42, aliases: ['mel de abelha', 'honey'] },
  { canonicalName: 'xarope de groselha', gramsPerMl: 1.32, aliases: ['groselha', 'groselha concentrada'] },

  // Gorduras e Óleos
  { canonicalName: 'óleo vegetal', gramsPerMl: 0.90, aliases: ['óleo', 'óleo de soja', 'óleo de girassol', 'óleo de milho', 'óleo de canola', 'vegetable oil'] },
  { canonicalName: 'azeite', gramsPerMl: 0.90, aliases: ['azeite de oliva', 'azeite extra virgem', 'olive oil'] },
  { canonicalName: 'óleo de gergelim', gramsPerMl: 0.92, aliases: ['gergelim torrado', 'sesame oil'] },
  { canonicalName: 'manteiga', gramsPerMl: 0.945, aliases: ['manteiga sem sal', 'manteiga com sal', 'margarina', 'butter'] },

  // Laticínios e Cremes
  { canonicalName: 'leite condensado', gramsPerMl: 1.30, aliases: ['condensed milk'] },
  { canonicalName: 'creme de leite', gramsPerMl: 1.00, aliases: ['heavy cream', 'nata', 'creme de leite fresco'] },
  { canonicalName: 'requeijão', gramsPerMl: 1.05, aliases: ['requeijão cremoso', 'catupiry'] },
  { canonicalName: 'cream cheese', gramsPerMl: 1.02, aliases: ['queijo cremoso'] },
  { canonicalName: 'iogurte natural', gramsPerMl: 1.04, aliases: ['iogurte', 'yogurt'] },
  { canonicalName: 'queijo parmesão ralado', gramsPerMl: 0.42, aliases: ['queijo parmesão', 'parmesão', 'parmesão ralado'] },
  { canonicalName: 'queijo mussarela', gramsPerMl: 0.48, aliases: ['mussarela', 'muçarela', 'queijo muçarela', 'mussarela ralada'] },
  { canonicalName: 'leite em pó', gramsPerMl: 0.52, aliases: ['leite ninho', 'milk powder'] },

  // Líquidos e Molhos
  { canonicalName: 'água', gramsPerMl: 1.00, aliases: ['água morna', 'água filtrada', 'água gelada', 'água quente', 'water'] },
  { canonicalName: 'leite', gramsPerMl: 1.02, aliases: ['leite integral', 'leite desnatado', 'leite semidesnatado', 'milk'] },
  { canonicalName: 'leite de coco', gramsPerMl: 1.01, aliases: ['coconut milk'] },
  { canonicalName: 'caldo de legumes', gramsPerMl: 1.01, aliases: ['caldo de frango', 'caldo de carne', 'caldo quente', 'caldo'] },
  { canonicalName: 'vinho branco seco', gramsPerMl: 0.99, aliases: ['vinho branco', 'vinho tinto'] },
  { canonicalName: 'suco de limão', gramsPerMl: 1.03, aliases: ['suco de laranja', 'suco de maracujá'] },
  { canonicalName: 'vinagre', gramsPerMl: 1.00, aliases: ['vinagre de álcool', 'vinagre de maçã', 'vinagre branco', 'vinegar'] },
  { canonicalName: 'vinagre de arroz', gramsPerMl: 1.01, aliases: ['rice vinegar'] },
  { canonicalName: 'shoyu', gramsPerMl: 1.16, aliases: ['molho shoyu', 'molho de soja', 'soy sauce'] },
  { canonicalName: 'molho de tomate', gramsPerMl: 1.05, aliases: ['passata de tomate', 'tomate pelado', 'polpa de tomate'] },
  { canonicalName: 'extrato de tomate', gramsPerMl: 1.12, aliases: ['concentrado de tomate', 'tomato paste'] },
  { canonicalName: 'ketchup', gramsPerMl: 1.15, aliases: ['catchup'] },
  { canonicalName: 'mostarda', gramsPerMl: 1.06, aliases: ['mostarda amarela', 'mostarda dijon'] },
  { canonicalName: 'maionese', gramsPerMl: 0.95, aliases: ['mayonnaise'] },
  { canonicalName: 'essência de baunilha', gramsPerMl: 0.98, aliases: ['extrato de baunilha', 'baunilha'] },

  // Temperos e Fermentos
  { canonicalName: 'sal', gramsPerMl: 1.20, aliases: ['sal refinado', 'sal marinho', 'sal fino', 'salt'] },
  { canonicalName: 'fermento químico', gramsPerMl: 14 / 15, aliases: ['fermento para bolo', 'pó royal', 'baking powder'] },
  { canonicalName: 'bicarbonato de sódio', gramsPerMl: 0.95, aliases: ['bicarbonato', 'baking soda'] },
  { canonicalName: 'fermento biológico seco', gramsPerMl: 10 / 15, aliases: ['fermento seco', 'fermento biológico instantâneo', 'instant dry yeast'] },
  { canonicalName: 'fermento biológico fresco', gramsPerMl: 1.05, aliases: ['fermento fresco', 'fresh yeast'] },
  { canonicalName: 'canela em pó', gramsPerMl: 0.53, aliases: ['canela', 'cinnamon'] },
  { canonicalName: 'páprica defumada', gramsPerMl: 0.46, aliases: ['páprica', 'páprica doce', 'paprika'] },
  { canonicalName: 'orégano', gramsPerMl: 0.20, aliases: ['orégano seco', 'oregano'] },
  { canonicalName: 'pimenta-do-reino', gramsPerMl: 0.48, aliases: ['pimenta do reino', 'pimenta preta', 'black pepper'] }
];

// Mapeamento Hash O(1) normalizado (NFD) para busca rápida
const DENSITY_HASH_MAP = new Map<string, number>();

for (const record of CANONICAL_DENSITIES) {
  DENSITY_HASH_MAP.set(normalizeIngredientName(record.canonicalName), record.gramsPerMl);
  for (const alias of record.aliases) {
    DENSITY_HASH_MAP.set(normalizeIngredientName(alias), record.gramsPerMl);
  }
}

// Ordena chaves por comprimento decrescente para priorizar termos específicos
// (ex.: "leite condensado" antes de "leite", "açúcar de confeiteiro" antes de "açúcar")
const SORTED_DENSITY_ENTRIES = Array.from(DENSITY_HASH_MAP.entries()).sort(
  (a, b) => b[0].length - a[0].length
);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Localiza a densidade física de um ingrediente com busca exata NFD O(1) ou por fronteira de palavra
 * priorizando chaves mais específicas. Fallback padrão: 1.0 g/ml (densidade da água).
 */
export function getIngredientDensity(ingredientName: string): Density {
  const normalized = normalizeIngredientName(ingredientName);

  // 1. Busca direta no mapa Hash NFD
  const exact = DENSITY_HASH_MAP.get(normalized);
  if (exact !== undefined) {
    return Density.of(exact);
  }

  // 2. Busca por fronteira de palavra priorizando termos mais longos/específicos
  for (const [key, density] of SORTED_DENSITY_ENTRIES) {
    const boundaryRegex = new RegExp(`(^|[\\s,-])${escapeRegex(key)}($|[\\s,-])`);
    if (boundaryRegex.test(normalized)) {
      return Density.of(density);
    }
  }

  // 3. Fallback neutro (densidade unitária da água)
  return Density.of(1.0);
}
