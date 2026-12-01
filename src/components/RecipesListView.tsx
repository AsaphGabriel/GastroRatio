import React, { useState, useMemo } from 'react';
import { Recipe } from '../domain/schemas/recipe.schema.js';
import { normalizeIngredientName } from '../domain/constants/basic-staples.js';
import { Search, Clock, ChefHat, RotateCcw, Tag, Trash2, Edit3, Copy, Plus } from 'lucide-react';
import { RecipeEditorModal } from './RecipeEditorModal.js';
import { WheatDivider } from './WheatDivider.js';
import { generateId } from '../utils/id.js';

interface RecipesListViewProps {
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  onResetToSeed: () => void;
  onDeleteRecipe: (id: string) => void;
  onSaveRecipe: (recipe: Recipe) => Promise<void>;
  onOpenCreateModal?: () => void;
}

type RecipeSectionId =
  | 'all'
  | 'panificacao'
  | 'doces'
  | 'dia_a_dia'
  | 'lanches'
  | 'massas'
  | 'asiatica';

const RECIPE_SECTIONS: readonly { id: RecipeSectionId; label: string; tagKeywords: readonly string[] }[] = [
  { id: 'all', label: 'Todas', tagKeywords: [] },
  { id: 'panificacao', label: 'Panificação', tagKeywords: ['panificacao', 'pao', 'pizza', 'brioche', 'pao de queijo'] },
  { id: 'doces', label: 'Doces e Confeitaria', tagKeywords: ['doce', 'confeitaria', 'sobremesa', 'bolo', 'cookie', 'biscoito', 'pudim', 'brownie', 'brigadeiro', 'beijinho', 'mousse', 'pave', 'sagu', 'sablee', 'mailanderli'] },
  { id: 'dia_a_dia', label: 'Dia a Dia', tagKeywords: ['dia a dia', 'almoco', 'basico', 'acompanhamento', 'sopa', 'aproveitamento'] },
  { id: 'lanches', label: 'Lanches e Salgados', tagKeywords: ['lanche', 'salgado', 'petisco', 'hamburguer', 'coxinha', 'pipoca', 'torta', 'bolinho de chuva'] },
  { id: 'massas', label: 'Massas e Risotos', tagKeywords: ['macarrao', 'massa', 'lasanha', 'carbonara', 'risoto', 'italiano'] },
  { id: 'asiatica', label: 'Asiática', tagKeywords: ['asiatica', 'sushi', 'japones', 'yakissoba', 'shari'] }
];

function matchesSection(recipe: Recipe, sectionId: RecipeSectionId): boolean {
  if (sectionId === 'all') return true;
  const section = RECIPE_SECTIONS.find((s) => s.id === sectionId);
  if (!section) return true;

  const normalizedTags = recipe.tags.map((t) => normalizeIngredientName(t));
  return normalizedTags.some((tag) => section.tagKeywords.includes(tag));
}

export const RecipesListView: React.FC<RecipesListViewProps> = ({
  recipes,
  onSelectRecipe,
  onResetToSeed,
  onDeleteRecipe,
  onSaveRecipe,
  onOpenCreateModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<RecipeSectionId>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const handleDuplicate = async (recipe: Recipe) => {
    const duplicated: Recipe = {
      ...recipe,
      id: generateId('rec-dup'),
      title: `${recipe.title} (Cópia)`
    };
    await onSaveRecipe(duplicated);
  };

  const allTags = useMemo(() => {
    const set = new Set<string>();
    recipes.forEach((r) => r.tags.forEach((t) => set.add(t)));
    return ['all', ...Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'))];
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    const query = normalizeIngredientName(searchTerm);
    return recipes.filter((r) => {
      const matchSearch =
        !query ||
        normalizeIngredientName(r.title).includes(query) ||
        (r.description ? normalizeIngredientName(r.description).includes(query) : false) ||
        r.ingredients.some((i) => normalizeIngredientName(i.name).includes(query)) ||
        r.tags.some((t) => normalizeIngredientName(t).includes(query));

      const matchSection = matchesSection(r, selectedSection);
      const matchTag = selectedTag === 'all' || r.tags.includes(selectedTag);

      return matchSearch && matchSection && matchTag;
    });
  }, [recipes, searchTerm, selectedSection, selectedTag]);

  const isFiltered = searchTerm.trim().length > 0 || selectedSection !== 'all' || selectedTag !== 'all';

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
      {/* Topo com Título, Botão de Criação e Restauração */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-serif font-black text-theme-main">Caderno de Receitas</h1>
            <WheatDivider className="w-16 h-4 text-theme-wheat hidden sm:inline" />
          </div>
          <p className="text-xs text-theme-muted mt-0.5">
            {isFiltered
              ? `Mostrando ${filteredRecipes.length} de ${recipes.length} receitas`
              : `${recipes.length} receitas culinárias salvas no seu aparelho`}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => (onOpenCreateModal ? onOpenCreateModal() : setIsCreatingNew(true))}
            className="flex items-center text-xs px-3.5 py-2 rounded-xl bg-theme-brand hover:opacity-90 text-white font-bold transition touch-target shadow-sm"
            title="Criar nova receita manualmente"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5 shrink-0" />
            Nova Receita
          </button>

          <button
            type="button"
            onClick={() => {
              if (confirm('Deseja restaurar todas as receitas para a versão original de fábrica?')) {
                onResetToSeed();
              }
            }}
            className="flex items-center text-xs px-3 py-2 rounded-xl bg-theme-card hover:bg-theme-card-hover text-theme-muted border border-theme-subtle transition touch-target shadow-sm"
            title="Restaurar catálogo inicial"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1.5 shrink-0" />
            Restaurar
          </button>
        </div>
      </div>

      {/* Barra de Busca NFD e Filtros por Seção */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-theme-dim absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar receita ou ingrediente (ex: sablee, mailanderli, cookie, risoto, sushi)..."
            className="w-full bg-theme-card border border-theme-subtle rounded-xl pl-10 pr-4 py-2.5 text-xs text-theme-main placeholder:text-theme-dim focus:outline-none focus:border-theme-brand transition card-shadow"
          />
        </div>

        {/* Chips de Seções Principais */}
        <div className="flex space-x-2 overflow-x-auto pb-1 no-scrollbar">
          {RECIPE_SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setSelectedSection(section.id)}
              className={`shrink-0 text-xs px-3.5 py-1.5 rounded-sm border transition whitespace-nowrap font-serif touch-target touch-press ${
                selectedSection === section.id
                  ? 'bg-theme-brand text-white border-theme-brand shadow-sm font-bold'
                  : 'bg-theme-card text-theme-muted hover:text-theme-main border-theme-subtle'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        {/* Filtro fino por Tag */}
        <div className="relative">
          <div className="flex items-center bg-theme-card border border-theme-subtle rounded-xl px-3 py-2.5 card-shadow transition hover:border-theme-strong">
            <Tag className="w-4 h-4 text-theme-dim shrink-0 mr-2" />
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="w-full bg-transparent text-xs text-theme-main font-medium focus:outline-none appearance-none cursor-pointer"
            >
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag === 'all' ? 'Todas as Tags' : tag}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-theme-dim">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Grade de Receitas ou Estado Vazio de Filtro */}
      {filteredRecipes.length === 0 ? (
        <div className="bg-theme-card border border-dashed border-theme-strong rounded-sm p-8 text-center space-y-3 card-shadow">
          <p className="text-sm font-serif font-bold text-theme-main">
            Nenhuma receita encontrada com esses filtros.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSelectedSection('all');
              setSelectedTag('all');
            }}
            className="text-xs font-serif font-bold px-4 py-2 rounded-sm bg-theme-brand text-white hover:bg-theme-brand-dark transition touch-target touch-press"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-theme-card border border-theme-strong rounded-lg flex flex-col justify-between card-shadow hover:shadow-md transition overflow-hidden relative"
            >
              {/* Fita Xadrez Tartã no topo do Card */}
              <div className="vichy-ribbon-thick" />

              <div
                className="p-4 sm:p-5 flex flex-col justify-between space-y-3.5 flex-1 bg-theme-card"
                style={{
                  backgroundImage: 'linear-gradient(var(--border-subtle) 1px, transparent 1px)',
                  backgroundSize: '100% 1.5rem',
                  backgroundPosition: '0 0.5rem'
                }}
              >
                <div className="bg-theme-card/80 backdrop-blur-sm -m-2 p-2 rounded-lg">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] px-2 py-0.5 rounded-sm bg-theme-app text-theme-dim font-bold uppercase border border-theme-subtle shadow-sm">
                        {recipe.yieldUnit}: {recipe.baseYield}
                      </span>
                      {recipe.mode === 'advanced' || recipe.isBakingRecipe ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-sm bg-theme-wheat-subtle text-theme-wheat font-bold border border-theme-wheat/20 shadow-sm">
                          Técnica
                        </span>
                      ) : (
                        <span className="text-[10px] px-2 py-0.5 rounded-sm bg-theme-app text-theme-muted font-bold border border-theme-subtle shadow-sm">
                          Prática
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-xs text-theme-muted font-medium bg-theme-app px-2 py-0.5 rounded-sm border border-theme-subtle shadow-sm">
                      <Clock className="w-3.5 h-3.5 mr-1 text-theme-dim" />
                      <span>{recipe.prepTimeMinutes + recipe.cookTimeMinutes}m</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-theme-main mt-3 leading-tight">{recipe.title}</h3>
                  <p className="text-sm text-theme-muted mt-1 line-clamp-2 leading-relaxed font-serif italic">
                    {recipe.description}
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between gap-2 mt-auto">
                  <span className="text-xs text-theme-dim bg-theme-app px-2 py-1 rounded-sm border border-theme-subtle shadow-sm">
                    {recipe.ingredients.length} ingr.
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingRecipe(recipe)}
                      className="bg-theme-app hover:bg-theme-card-hover text-theme-muted hover:text-theme-main p-2 rounded-sm border border-theme-subtle shadow-sm transition touch-target touch-press flex items-center justify-center"
                      title="Editar receita"
                    >
                      <Edit3 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDuplicate(recipe)}
                      className="bg-theme-app hover:bg-theme-card-hover text-theme-muted hover:text-theme-main p-2 rounded-sm border border-theme-subtle shadow-sm transition touch-target touch-press flex items-center justify-center"
                      title="Duplicar receita"
                    >
                      <Copy className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Excluir receita "${recipe.title}"? Ela será removida da sua lista local.`)) {
                          onDeleteRecipe(recipe.id);
                        }
                      }}
                      className="bg-theme-app hover:bg-rose-50 dark:hover:bg-rose-950/40 text-theme-dim hover:text-rose-600 dark:hover:text-rose-300 p-2 rounded-sm border border-theme-subtle shadow-sm transition touch-target touch-press flex items-center justify-center"
                      title="Excluir receita"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectRecipe(recipe)}
                      className="bg-theme-brand hover:bg-theme-brand-dark text-white px-3.5 py-2 rounded-sm font-bold font-serif transition touch-target touch-press flex items-center justify-center shadow-sm"
                      title="Abrir receita no Modo Cozinha"
                    >
                      <ChefHat className="w-4 h-4 mr-1.5" strokeWidth={1.75} />
                      <span>Preparar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de Edição ou Criação */}
      {(editingRecipe || isCreatingNew) && (
        <RecipeEditorModal
          isOpen={!!editingRecipe || isCreatingNew}
          recipe={editingRecipe}
          onClose={() => {
            setEditingRecipe(null);
            setIsCreatingNew(false);
          }}
          onSave={async (rec) => {
            await onSaveRecipe(rec);
            setEditingRecipe(null);
            setIsCreatingNew(false);
          }}
        />
      )}
    </div>
  );
};
