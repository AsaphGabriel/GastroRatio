import { IngredientCategory } from '../domain/schemas/recipe.schema.js';

export interface CanonicalPantrySeed {
  readonly name: string;
  readonly category: IngredientCategory;
}

/**
 * Catálogo base independente da Despensa Brasileira Canônica.
 * Cobre as 9 categorias funcionais de ingredientes para uso diário na cozinha doméstica,
 * confeitaria, panificação e cozinha asiática básica.
 */
export const SEED_CANONICAL_PANTRY: readonly CanonicalPantrySeed[] = [
  // 1. Temperos e Básicos (staple_seasoning)
  { name: 'Sal', category: 'staple_seasoning' },
  { name: 'Alho', category: 'staple_seasoning' },
  { name: 'Cebola', category: 'staple_seasoning' },
  { name: 'Vinagre', category: 'staple_seasoning' },
  { name: 'Pimenta-do-reino', category: 'staple_seasoning' },
  { name: 'Orégano', category: 'staple_seasoning' },
  { name: 'Páprica Defumada', category: 'staple_seasoning' },
  { name: 'Canela em Pó', category: 'staple_seasoning' },
  { name: 'Noz-moscada', category: 'staple_seasoning' },
  { name: 'Louro', category: 'staple_seasoning' },
  { name: 'Cominho', category: 'staple_seasoning' },
  { name: 'Colorau', category: 'staple_seasoning' },
  { name: 'Erva-doce', category: 'staple_seasoning' },
  { name: 'Essência de Baunilha', category: 'staple_seasoning' },

  // 2. Gorduras e Óleos (fat_oil)
  { name: 'Óleo Vegetal', category: 'fat_oil' },
  { name: 'Azeite', category: 'fat_oil' },
  { name: 'Manteiga', category: 'fat_oil' },
  { name: 'Óleo de Gergelim', category: 'fat_oil' },

  // 3. Líquidos e Molhos (liquid)
  { name: 'Água', category: 'liquid' },
  { name: 'Leite', category: 'liquid' },
  { name: 'Shoyu', category: 'liquid' },
  { name: 'Vinagre de Arroz', category: 'liquid' },
  { name: 'Caldo de Legumes', category: 'liquid' },
  { name: 'Vinho Branco Seco', category: 'liquid' },
  { name: 'Leite de Coco', category: 'liquid' },
  { name: 'Ketchup', category: 'liquid' },
  { name: 'Mostarda', category: 'liquid' },
  { name: 'Maionese', category: 'liquid' },
  { name: 'Suco de Maracujá', category: 'liquid' },

  // 4. Açúcares, Adoçantes e Chocolates (sugar_sweetener)
  { name: 'Açúcar', category: 'sugar_sweetener' },
  { name: 'Açúcar Mascavo', category: 'sugar_sweetener' },
  { name: 'Açúcar de Confeiteiro', category: 'sugar_sweetener' },
  { name: 'Mel', category: 'sugar_sweetener' },
  { name: 'Cacau em Pó', category: 'sugar_sweetener' },
  { name: 'Achocolatado', category: 'sugar_sweetener' },
  { name: 'Gotas de Chocolate', category: 'sugar_sweetener' },
  { name: 'Chocolate Meio Amargo', category: 'sugar_sweetener' },
  { name: 'Chocolate Granulado', category: 'sugar_sweetener' },
  { name: 'Xarope de Groselha', category: 'sugar_sweetener' },

  // 5. Fermentos (leavening)
  { name: 'Fermento Biológico Seco', category: 'leavening' },
  { name: 'Fermento Biológico Fresco', category: 'leavening' },
  { name: 'Fermento Químico', category: 'leavening' },
  { name: 'Bicarbonato de Sódio', category: 'leavening' },

  // 6. Grãos, Farinhas e Massas (flour_grain)
  { name: 'Farinha de Trigo', category: 'flour_grain' },
  { name: 'Farinha de Trigo Integral', category: 'flour_grain' },
  { name: 'Farinha de Rosca', category: 'flour_grain' },
  { name: 'Farinha de Mandioca', category: 'flour_grain' },
  { name: 'Fubá', category: 'flour_grain' },
  { name: 'Polvilho Doce', category: 'flour_grain' },
  { name: 'Polvilho Azedo', category: 'flour_grain' },
  { name: 'Amido de Milho', category: 'flour_grain' },
  { name: 'Aveia em Flocos', category: 'flour_grain' },
  { name: 'Arroz Branco', category: 'flour_grain' },
  { name: 'Arroz para Sushi', category: 'flour_grain' },
  { name: 'Arroz Arbório', category: 'flour_grain' },
  { name: 'Feijão Carioca', category: 'flour_grain' },
  { name: 'Feijão Preto', category: 'flour_grain' },
  { name: 'Macarrão', category: 'flour_grain' },
  { name: 'Macarrão para Yakissoba', category: 'flour_grain' },
  { name: 'Massa de Lasanha', category: 'flour_grain' },
  { name: 'Milho de Pipoca', category: 'flour_grain' },
  { name: 'Biscoito Maisena', category: 'flour_grain' },
  { name: 'Sagu de Mandioca', category: 'flour_grain' },
  { name: 'Coco Ralado', category: 'flour_grain' },

  // 7. Proteínas (protein)
  { name: 'Ovos', category: 'protein' },
  { name: 'Peito de Frango', category: 'protein' },
  { name: 'Carne Moída', category: 'protein' },
  { name: 'Carne Bovina', category: 'protein' },
  { name: 'Bife Bovino', category: 'protein' },
  { name: 'Linguiça Calabresa', category: 'protein' },
  { name: 'Bacon', category: 'protein' },
  { name: 'Presunto', category: 'protein' },
  { name: 'Salmão', category: 'protein' },
  { name: 'Atum em Lata', category: 'protein' },

  // 8. Laticínios (dairy)
  { name: 'Queijo Mussarela', category: 'dairy' },
  { name: 'Queijo Parmesão', category: 'dairy' },
  { name: 'Queijo Cheddar', category: 'dairy' },
  { name: 'Requeijão', category: 'dairy' },
  { name: 'Cream Cheese', category: 'dairy' },
  { name: 'Creme de Leite', category: 'dairy' },
  { name: 'Leite Condensado', category: 'dairy' },
  { name: 'Iogurte Natural', category: 'dairy' },

  // 9. Vegetais, Frutas e Complementos (vegetable)
  { name: 'Tomate', category: 'vegetable' },
  { name: 'Molho de Tomate', category: 'vegetable' },
  { name: 'Batata', category: 'vegetable' },
  { name: 'Cenoura', category: 'vegetable' },
  { name: 'Couve', category: 'vegetable' },
  { name: 'Milho Verde', category: 'vegetable' },
  { name: 'Limão', category: 'vegetable' },
  { name: 'Banana', category: 'vegetable' },
  { name: 'Alface', category: 'vegetable' },
  { name: 'Pepino', category: 'vegetable' },
  { name: 'Brócolis', category: 'vegetable' },
  { name: 'Repolho', category: 'vegetable' },
  { name: 'Pimentão', category: 'vegetable' },
  { name: 'Cheiro-verde', category: 'vegetable' },
  { name: 'Alga Nori', category: 'vegetable' }
];
