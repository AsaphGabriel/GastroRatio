import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Recipe, RecipeIngredient, CustomSubstitution } from '../domain/schemas/recipe.schema.js';
import { ScaleRecipeUseCase, ScaleOptions } from '../domain/use-cases/ScaleRecipe.js';
import { ConvertUnitsUseCase } from '../domain/use-cases/ConvertUnits.js';
import { useWakeLock } from '../hooks/useWakeLock.js';
import {
  findChemicalSubstitution,
  FormatDualMeasurementUseCase,
  DisplayMode,
  DualMeasurement,
  CalculateFermentationYeastUseCase
} from '../domain/index.js';
import { FermentationYeastPanel, formatBakersPercentDisplay } from './FermentationYeastPanel.js';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../data/database.js';
import {
  Lock,
  Unlock,
  Minus,
  Plus,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Anchor,
  CheckCircle2,
  Circle,
  FlaskConical,
  Croissant,
  Trash2,
  Scale,
  Droplet,
  Utensils,
  Clock,
  AlertTriangle,
  Wheat
} from 'lucide-react';

interface ScaleViewProps {
  recipe: Recipe;
  onBackToRecipes: () => void;
  onOpenInBakers?: (recipe: Recipe) => void;
  onDeleteRecipe?: () => void;
}

export const ScaleView: React.FC<ScaleViewProps> = ({ recipe, onBackToRecipes, onOpenInBakers, onDeleteRecipe }) => {
  const [scaleMode, setScaleMode] = useState<'multiplier' | 'anchor'>('multiplier');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('smart');
  const [currentMultiplier, setCurrentMultiplier] = useState<number>(1.0);
  const [anchorId, setAnchorId] = useState<string>(recipe.ingredients[0]?.id || '');
  const [anchorGramsInput, setAnchorGramsInput] = useState<number>(() => {
    const first = recipe.ingredients[0];
    if (!first) return 100;
    return ConvertUnitsUseCase.execute(first.name, first.amount, first.unit).grams.toNumber();
  });

  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [expandedSubId, setExpandedSubId] = useState<string | null>(null);
  // activeSubs: por ingrediente id, guarda { multiplier, newName, liquidDeltaRatio } da substituição ativa
  const [activeSubs, setActiveSubs] = useState<Record<string, { multiplier: number, newName: string, liquidDeltaRatio?: number }>>({});
  const [dynamicYeastEnabled, setDynamicYeastEnabled] = useState<boolean>(false);
  const [fermentationHours, setFermentationHours] = useState<number>(5);
  const [fermentationTempC, setFermentationTempC] = useState<number>(24);
  const [enrichedOverride, setEnrichedOverride] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    setEnrichedOverride(undefined);
  }, [recipe.id]);

  // Tipo unificado que normaliza ChemicalSubstitution canônica e CustomSubstitution do banco
  type UnifiedSub = {
    substitute: string;
    multiplier?: number;
    overrideName?: string;
    ratio: string;
    physicalFunction: string;
    explanation: string;
    waterAdjustmentAlert?: string;
    liquidDeltaRatio?: number;
    source: 'canonical' | 'user' | 'ai';
  };

  // Carrega substituições customizadas do IndexedDB reativamente
  const customSubs = useLiveQuery(() => db.custom_substitutions.toArray(), [], []) as CustomSubstitution[];

  // Mapa normName → UnifiedSub[] (custom + canônica, custom tem prioridade de exibição)
  const subsByIngredient = useMemo(() => {
    const normFn = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const map = new Map<string, UnifiedSub[]>();
    for (const cs of customSubs || []) {
      const key = normFn(cs.originalIngredient);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push({
        substitute: cs.substituteIngredient,
        multiplier: cs.multiplier,
        overrideName: cs.substituteIngredient,
        ratio: cs.ratio,
        physicalFunction: cs.physicalFunction,
        explanation: cs.explanation,
        waterAdjustmentAlert: cs.waterAdjustmentAlert,
        liquidDeltaRatio: cs.liquidDeltaRatio,
        source: cs.source === 'ai' ? 'ai' : 'user',
      });
    }
    return map;
  }, [customSubs]);

  // Retorna o array unificado de substituições para um dado ingrediente (custom + canônica se houver)
  const getSubsForIngredient = (ingName: string, isBaking: boolean): UnifiedSub[] => {
    const normFn = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const customs = subsByIngredient.get(normFn(ingName)) || [];
    const canonical = findChemicalSubstitution(ingName, isBaking);
    const canonicalUnified: UnifiedSub[] = canonical ? [{
      substitute: canonical.substitute,
      multiplier: canonical.multiplier,
      overrideName: canonical.overrideName,
      ratio: canonical.ratio,
      physicalFunction: canonical.physicalFunction,
      explanation: canonical.explanation,
      waterAdjustmentAlert: canonical.waterAdjustmentAlert,
      liquidDeltaRatio: canonical.liquidDeltaRatio,
      source: 'canonical',
    }] : [];

    // Filtra duplicatas óbvias (ex: IA sugeriu "Mel" e já existe "Mel de abelha" canônico)
    const filteredCustoms = customs.filter(c => {
      if (!canonical) return true;
      const normA = normFn(c.substitute);
      const normB = normFn(canonical.substitute);
      return !(normA.includes(normB) || normB.includes(normA));
    });

    return [...filteredCustoms, ...canonicalUnified];
  };
  
  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - endX;
    if (diff > 50) setActiveStepIndex((prev) => Math.min(recipe.steps.length - 1, prev + 1));
    else if (diff < -50) setActiveStepIndex((prev) => Math.max(0, prev - 1));
    touchStartX.current = null;
  };

  const patchedRecipe = useMemo(() => {
    let totalLiquidDelta = 0;
    
    // 1. Aplica substituições e soma o delta hídrico
    const baseIngredients = recipe.ingredients.map(ing => {
      const sub = activeSubs[ing.id];
      if (sub) {
        const newAmount = ing.amount * sub.multiplier;
        if (sub.liquidDeltaRatio) {
          // Ex: 75g de mel * -0.18 = -13.5g (abater 13.5g de água)
          // Ex: 3g de bic  * -2.0  = -6.0g  (abater 6g de água devido ao suco de limão)
          totalLiquidDelta += (newAmount * sub.liquidDeltaRatio);
        }
        return { ...ing, name: sub.newName, amount: newAmount };
      }
      return ing;
    });

    // 2. Se houver delta, aplica no líquido principal da receita
    if (Math.abs(totalLiquidDelta) >= 1) {
      const liquids = baseIngredients.filter(i => i.category === 'liquid' || /água|agua|leite|suco/i.test(i.name));
      if (liquids.length > 0) {
        liquids.sort((a, b) => b.amount - a.amount);
        const targetIdx = baseIngredients.findIndex(i => i.id === liquids[0].id);
        if (targetIdx !== -1) {
          const originalLiqAmt = baseIngredients[targetIdx].amount;
          const adjustedLiqAmt = Math.max(0, originalLiqAmt + totalLiquidDelta);
          const diff = Math.round(adjustedLiqAmt - originalLiqAmt);
          
          if (diff !== 0) {
            baseIngredients[targetIdx] = {
              ...baseIngredients[targetIdx],
              amount: adjustedLiqAmt,
              name: `${baseIngredients[targetIdx].name} (Ajuste hídrico: ${diff > 0 ? '+' : ''}${diff}g/ml)`
            };
          }
        }
      }
    }

    return {
      ...recipe,
      ingredients: baseIngredients
    };
  }, [recipe, activeSubs]);

  // Screen Wake Lock API (RNF-06 / ADR-07)
  const { isSupported: wakeLockSupported, isActive: wakeLockActive, requestLock, releaseLock } = useWakeLock();

  useEffect(() => {
    requestLock();
    return () => {
      releaseLock();
    };
  }, [requestLock, releaseLock]);

  // Recálculo determinístico via ScaleRecipeUseCase
  const scaleOptions = useMemo<ScaleOptions>(() => {
    if (scaleMode === 'anchor' && anchorId) {
      return {
        type: 'anchor',
        anchorIngredientId: anchorId,
        targetAmountGrams: anchorGramsInput || 1
      };
    }
    return {
      type: 'multiplier',
      factor: currentMultiplier
    };
  }, [scaleMode, currentMultiplier, anchorId, anchorGramsInput]);

  const scaledResult = useMemo(() => {
    return ScaleRecipeUseCase.execute(patchedRecipe, scaleOptions);
  }, [patchedRecipe, scaleOptions]);

  const detectedYeast = useMemo(() => {
    return CalculateFermentationYeastUseCase.detectRecipeBiologicalYeast(patchedRecipe);
  }, [patchedRecipe]);

  const autoDetectedEnriched = useMemo(() => {
    return CalculateFermentationYeastUseCase.detectEnrichedDough(patchedRecipe.ingredients);
  }, [patchedRecipe]);

  // Peso exato de farinha escalada da tela atual
  const scaledFlourGrams = useMemo(() => {
    return scaledResult.scaledIngredients
      .filter((ing) => CalculateFermentationYeastUseCase.isFlourIngredient(ing))
      .reduce((sum, ing) => {
        const conv = ConvertUnitsUseCase.execute(ing.name, ing.amount, ing.unit);
        return sum + conv.grams.toNumber();
      }, 0);
  }, [scaledResult.scaledIngredients]);

  const fermentationResult = useMemo(() => {
    if (!detectedYeast || scaledFlourGrams <= 0) return null;
    return CalculateFermentationYeastUseCase.execute({
      flourGrams: scaledFlourGrams,
      hours: fermentationHours,
      temperatureC: fermentationTempC,
      yeastType: detectedYeast.yeastType,
      ingredients: patchedRecipe.ingredients,
      isEnrichedDoughOverride: enrichedOverride
    });
  }, [
    detectedYeast,
    scaledFlourGrams,
    fermentationHours,
    fermentationTempC,
    patchedRecipe.ingredients,
    enrichedOverride
  ]);

  const displayedIngredients = useMemo(() => {
    if (!dynamicYeastEnabled || !detectedYeast || !fermentationResult) {
      return scaledResult.scaledIngredients;
    }
    return scaledResult.scaledIngredients.map((ing) => {
      if (ing.id !== detectedYeast.ingredient.id) return ing;
      return {
        ...ing,
        amount: Math.round(fermentationResult.yeastGrams * 100) / 100,
        unit: 'g' as const,
        bakersPercentage: Math.round(fermentationResult.bakersPercentage * 100) / 100
      };
    });
  }, [scaledResult.scaledIngredients, dynamicYeastEnabled, detectedYeast, fermentationResult]);

  // Peso total e por porção (para exibir na header, eliminando ambiguidade de rendimento)
  const totalWeightGrams = useMemo(() => {
    return displayedIngredients.reduce((sum, ing) => {
      const conv = ConvertUnitsUseCase.execute(ing.name, ing.amount, ing.unit);
      return sum + conv.grams.toNumber();
    }, 0);
  }, [displayedIngredients]);

  const weightPerPortionGrams = useMemo(() => {
    const portions = scaledResult.recipe.baseYield;
    if (!portions || portions <= 0) return null;
    return Math.round(totalWeightGrams / portions);
  }, [totalWeightGrams, scaledResult.recipe.baseYield]);

  const handleToggleChecked = (id: string) => {
    setCheckedIngredients((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleQuickMultiplier = (factor: number) => {
    setScaleMode('multiplier');
    setCurrentMultiplier(factor);
  };

  const handleIncrementPortions = (delta: number) => {
    setScaleMode('multiplier');
    const newPortions = Math.max(0.5, scaledResult.recipe.baseYield + delta);
    setCurrentMultiplier(newPortions / recipe.baseYield);
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
      {/* 1. Barra Superior com Retorno e Wake Lock */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onBackToRecipes}
          className="flex items-center text-xs font-semibold text-theme-muted hover:text-theme-main transition touch-target"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5 shrink-0" />
          <span>Voltar às Receitas</span>
        </button>

        {/* Trava de Tela (Wake Lock) */}
        {wakeLockSupported && (
          <button
            onClick={() => (wakeLockActive ? releaseLock() : requestLock())}
            className={`flex items-center text-xs px-3 py-1.5 rounded-full border transition touch-target ${
              wakeLockActive
                ? 'bg-amber-500/15 border-amber-500/50 text-theme-brand-text dark:text-amber-300 font-bold'
                : 'bg-theme-card border-theme-subtle text-theme-muted hover:text-theme-main'
            }`}
          >
            {wakeLockActive ? (
              <>
                <Lock className="w-3.5 h-3.5 mr-1.5 text-theme-brand-text dark:text-amber-400 shrink-0" />
                <span>Tela Sempre Ativa</span>
              </>
            ) : (
              <>
                <Unlock className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                <span>Manter Tela Ativa</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* 2. Cabeçalho da Receita com Controles de Escala */}
      <div className="bg-theme-card border border-theme-subtle rounded-sm p-4 sm:p-5 card-shadow space-y-4 relative overflow-hidden notebook-paper">
        <div className="vichy-ribbon-thick absolute top-0 left-0 right-0 z-0" />
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 relative z-10 mt-1">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] px-2.5 py-0.5 rounded-full bg-theme-brand-subtle text-theme-brand font-bold uppercase tracking-wider">
                Modo Cozinha
              </span>
              {recipe.mode === 'advanced' || recipe.isBakingRecipe ? (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold border border-amber-500/20">
                  Técnico
                </span>
              ) : (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-500/20">
                  Prático
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black text-theme-main mt-2 leading-tight">
              {recipe.title}
            </h1>
            <p className="text-sm text-theme-muted mt-1 leading-relaxed font-serif italic">
              {recipe.description}
            </p>
            {/* Peso total e por porção */}
            {totalWeightGrams > 0 && (
              <p className="text-[11px] text-theme-dim mt-1.5 font-medium">
                Peso total: ~{Math.round(totalWeightGrams)}g
                {weightPerPortionGrams !== null && (
                  <span>
                    {' · ~'}{weightPerPortionGrams}g por {
                      recipe.yieldUnit === 'porções' ? 'porção' :
                      recipe.yieldUnit === 'unidades' ? 'unidade' :
                      recipe.yieldUnit === 'fatias' ? 'fatia' :
                      recipe.yieldUnit === 'pedaços' ? 'pedaço' :
                      recipe.yieldUnit.replace(/s$/, '')
                    }
                  </span>
                )}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onDeleteRecipe && (
              <button
                onClick={() => {
                  if (confirm(`Excluir receita "${recipe.title}"? Ela será removida da sua lista local.`)) {
                    onDeleteRecipe();
                  }
                }}
                className="bg-transparent hover:bg-rose-500/10 text-theme-dim hover:text-rose-500 px-2.5 py-2 rounded-sm transition touch-target flex items-center justify-center border border-transparent hover:border-rose-500/30 self-start shrink-0"
                title="Excluir receita"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            {recipe.isBakingRecipe && onOpenInBakers && (
              <button
                onClick={() => onOpenInBakers(recipe)}
                className="bg-amber-500/15 hover:bg-amber-500/25 text-theme-brand-text dark:text-amber-300 border border-amber-500/30 px-3.5 py-2 rounded-sm text-xs font-bold transition touch-target flex items-center shrink-0 self-start"
              >
                <Croissant className="w-4 h-4 mr-1.5" />
                <span>Modo Padeiro →</span>
              </button>
            )}
          </div>
        </div>

        {/* Painel de Redimensionamento Proporcional */}
        <div className="pt-3 border-t border-theme-subtle space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Seletor de Porções */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-theme-muted font-medium shrink-0">Rendimento:</span>
              <div className="flex items-center bg-theme-card-subtle border border-theme-subtle rounded-sm p-1">
                <button
                  onClick={() => handleIncrementPortions(-1)}
                  className="w-9 h-9 rounded-sm bg-theme-card hover:bg-theme-card-hover border border-theme-subtle flex items-center justify-center text-theme-main transition touch-target"
                  title="Diminuir porção"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="px-3 text-center min-w-[70px]">
                  <span className="text-base font-black text-theme-main scale-number">
                    {scaledResult.recipe.baseYield}
                  </span>
                  <span className="text-[10px] text-theme-dim block leading-none">{recipe.yieldUnit}</span>
                </div>
                <button
                  onClick={() => handleIncrementPortions(1)}
                  className="w-9 h-9 rounded-sm bg-theme-card hover:bg-theme-card-hover border border-theme-subtle flex items-center justify-center text-theme-main transition touch-target"
                  title="Aumentar porção"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Atalhos de Fator Multiplicador */}
            <div className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto pb-1 no-scrollbar">
              {[0.5, 1, 1.5, 2, 3].map((f) => (
                <button
                  key={f}
                  onClick={() => handleQuickMultiplier(f)}
                  className={`text-xs px-3 py-2 rounded-sm font-bold transition touch-target touch-press shrink-0 ${
                    scaleMode === 'multiplier' && Math.abs(currentMultiplier - f) < 0.05
                      ? 'bg-theme-brand text-white shadow-sm'
                      : 'bg-theme-card-subtle border border-theme-subtle text-theme-muted hover:text-theme-main'
                  }`}
                >
                  {f}x
                </button>
              ))}
            </div>
          </div>

          {/* Ajustar a partir de uma sobra ou embalagem fechada */}
          <div className="bg-theme-card-subtle border border-theme-subtle rounded-sm p-3 flex flex-col gap-2">
            <div className="flex items-center space-x-2">
              <Anchor className="w-4 h-4 text-theme-brand shrink-0" />
              <div>
                <span className="text-xs font-semibold text-theme-main">Tenho uma quantidade específica</span>
                <p className="text-[11px] text-theme-muted leading-snug">Ex: tenho apenas 350g de frango. A receita inteira se ajusta.</p>
              </div>
            </div>

            <div className="flex items-center space-x-2 flex-wrap gap-2">
              <select
                value={anchorId}
                onChange={(e) => {
                  setAnchorId(e.target.value);
                  setScaleMode('anchor');
                  const found = recipe.ingredients.find((i) => i.id === e.target.value);
                  if (found) {
                    const conv = ConvertUnitsUseCase.execute(found.name, found.amount, found.unit);
                    setAnchorGramsInput(conv.grams.toNumber());
                  }
                }}
                className="bg-theme-card border border-theme-subtle rounded-sm px-2.5 py-1.5 text-xs text-theme-main focus:outline-none focus:border-theme-brand"
              >
                {recipe.ingredients.map((ing) => (
                  <option key={ing.id} value={ing.id}>
                    {ing.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center bg-theme-card border border-theme-subtle rounded-sm px-2.5 py-1">
                <input
                  type="number"
                  value={anchorGramsInput}
                  onChange={(e) => {
                    setScaleMode('anchor');
                    setAnchorGramsInput(parseFloat(e.target.value) || 0);
                  }}
                  className="w-16 bg-transparent text-xs text-theme-main text-right focus:outline-none scale-number font-black"
                />
                <span className="text-xs text-theme-dim font-bold ml-1">g</span>
              </div>
            </div>
          </div>

          {/* Calculador Dinâmico de Fermento Biológico (exclusivo p/ receitas de panificação com fermento biológico) */}
          {detectedYeast && scaledFlourGrams > 0 && (
            <FermentationYeastPanel
              enabled={dynamicYeastEnabled}
              onToggleEnabled={setDynamicYeastEnabled}
              hours={fermentationHours}
              onChangeHours={setFermentationHours}
              temperatureC={fermentationTempC}
              onChangeTemperatureC={setFermentationTempC}
              isEnrichedOverride={enrichedOverride}
              onChangeEnrichedOverride={setEnrichedOverride}
              autoDetectedEnriched={autoDetectedEnriched}
              yeastType={detectedYeast.yeastType}
              yeastName={detectedYeast.ingredient.name}
              flourGrams={scaledFlourGrams}
              result={fermentationResult}
            />
          )}
        </div>
      </div>

      {/* 3. Tabela de Pesagem na Balança Digital */}
      <section className="bg-theme-card border border-theme-subtle rounded-sm p-4 sm:p-5 space-y-3 card-shadow relative overflow-hidden notebook-paper">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-theme-subtle border-dashed relative z-10">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-theme-main">Ingredientes e Medidas</h2>
            <p className="text-[11px] sm:text-xs text-theme-muted font-serif italic mt-0.5">Zere a balança (Tara) a cada ingrediente pesado:</p>
          </div>
          
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 no-scrollbar shrink-0">
            <button
              onClick={() => setDisplayMode('precision')}
              className={`flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-sm font-bold transition touch-target touch-press shrink-0 border ${
                displayMode === 'precision'
                  ? 'bg-theme-brand border-theme-brand text-white shadow-sm'
                  : 'bg-theme-card-subtle border-theme-subtle text-theme-muted hover:text-theme-main'
              }`}
            >
              <Scale className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>g / kg</span>
            </button>
            <button
              onClick={() => setDisplayMode('smart')}
              className={`flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-sm font-bold transition touch-target touch-press shrink-0 border ${
                displayMode === 'smart'
                  ? 'bg-theme-brand border-theme-brand text-white shadow-sm'
                  : 'bg-theme-card-subtle border-theme-subtle text-theme-muted hover:text-theme-main'
              }`}
            >
              <Droplet className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Misto Inteligente</span>
            </button>
            <button
              onClick={() => setDisplayMode('household')}
              className={`flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-sm font-bold transition touch-target touch-press shrink-0 border ${
                displayMode === 'household'
                  ? 'bg-theme-brand border-theme-brand text-white shadow-sm'
                  : 'bg-theme-card-subtle border-theme-subtle text-theme-muted hover:text-theme-main'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Medidas Caseiras</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {displayedIngredients.map((ing: RecipeIngredient) => {
            const isDone = !!checkedIngredients[ing.id];
            const originalIng = recipe.ingredients.find(o => o.id === ing.id) || ing;
            const fixedScaledIng = scaledResult.scaledIngredients.find(s => s.id === ing.id);
            const subs = getSubsForIngredient(originalIng.name, recipe.isBakingRecipe);
            const isSubOpen = expandedSubId === ing.id;
            const measurement: DualMeasurement = FormatDualMeasurementUseCase.execute(ing, displayMode);
            const activeSubForIng = activeSubs[ing.id];
            const isDynamicYeast = Boolean(
              dynamicYeastEnabled &&
                detectedYeast &&
                fermentationResult &&
                ing.id === detectedYeast.ingredient.id
            );

            return (
              <div
                key={ing.id}
                className={`p-3 sm:p-3.5 rounded-sm border transition ${
                  isDone
                    ? 'bg-theme-card-subtle border-theme-subtle opacity-60'
                    : isDynamicYeast
                    ? 'bg-theme-brand-subtle/40 border-theme-brand border-l-4 hover:border-theme-brand'
                    : 'bg-theme-card border-theme-subtle hover:border-theme-strong'
                }`}
              >
                <div
                  onClick={() => handleToggleChecked(ing.id)}
                  className="flex items-center justify-between cursor-pointer select-none touch-target gap-2"
                >
                  <div className="flex items-center space-x-2.5 sm:space-x-3 min-w-0">
                    <div className="shrink-0 text-theme-muted">
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-theme-dim" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center flex-wrap gap-1.5">
                        <span className={`text-xs sm:text-sm font-bold text-theme-main truncate ${isDone ? 'line-through text-theme-dim' : ''}`}>
                          {ing.name}
                        </span>
                        {ing.isStaple && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-theme-card-subtle text-theme-dim border border-theme-subtle">
                            Despensa
                          </span>
                        )}
                        {isDynamicYeast && fermentationResult && (
                          <>
                            <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-theme-brand text-white font-bold">
                              <Clock className="w-2.5 h-2.5 shrink-0" />
                              <span>Dinâmico · {formatBakersPercentDisplay(fermentationResult.bakersPercentage)}</span>
                            </span>
                            {fermentationResult.isEnrichedDough && (
                              <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 font-semibold">
                                <Wheat className="w-2.5 h-2.5 shrink-0" />
                                <span>Massa enriquecida</span>
                              </span>
                            )}
                            {fermentationResult.warning && (
                              <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/40 font-bold">
                                <AlertTriangle className="w-2.5 h-2.5 shrink-0" />
                                <span>
                                  {fermentationResult.equivalentDryPercentage > 2.0
                                    ? 'Teto > 2%'
                                    : 'Piso < 0,05%'}
                                </span>
                              </span>
                            )}
                          </>
                        )}
                        {activeSubForIng && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-semibold">
                            Substituído
                          </span>
                        )}
                        {subs.length > 0 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedSubId(isSubOpen ? null : ing.id);
                            }}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-theme-brand-text dark:text-amber-300 font-bold hover:bg-amber-500/25 flex items-center transition"
                            title="Ver substituições físico-químicas"
                          >
                            <FlaskConical className="w-3 h-3 mr-1 text-theme-brand-text dark:text-amber-400" />
                            {subs.length > 1 ? `${subs.length} Substitutos` : 'Substituição'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 flex flex-col items-end justify-center">
                    <div className="flex items-baseline justify-end">
                      <span
                        className={`text-base sm:text-xl font-black text-theme-brand scale-number font-serif ${isDone ? 'line-through text-theme-dim' : ''}`}
                        title={`${isDynamicYeast && fermentationResult ? CalculateFermentationYeastUseCase.formatYeastGrams(fermentationResult.yeastGrams) : Math.round(ing.amount)} g`}
                      >
                        {isDynamicYeast && fermentationResult
                          ? CalculateFermentationYeastUseCase.formatYeastGrams(
                              fermentationResult.yeastGrams
                            )
                          : measurement.primaryAmount}
                      </span>
                      <span className="text-xs text-theme-dim ml-1 font-bold font-serif">
                        {isDynamicYeast ? 'g' : measurement.primaryUnit}
                      </span>
                    </div>
                    {isDynamicYeast && fermentationResult ? (
                      <span className={`text-[10px] sm:text-[11px] text-theme-muted font-serif italic ${isDone ? 'line-through opacity-60' : ''}`}>
                        {formatBakersPercentDisplay(fermentationResult.bakersPercentage)} de padeiro
                        {fixedScaledIng ? ` (fixo: ${fixedScaledIng.amount} ${fixedScaledIng.unit})` : ''}
                      </span>
                    ) : (
                      measurement.secondaryText && (
                        <span className={`text-[10px] sm:text-[11px] text-theme-muted font-serif italic ${isDone ? 'line-through opacity-60' : ''}`}>
                          {measurement.secondaryText}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Bloco de Substituições Expandido — suporta múltiplas */}
                {subs.length > 0 && isSubOpen && (
                  <div className="mt-3 pt-3 border-t border-amber-500/20 space-y-3">
                    {subs.map((sub, idx) => {
                      const isActive = activeSubForIng?.newName === (sub.overrideName || sub.substitute);
                      const sourceLabel = sub.source === 'ai' ? 'IA' : sub.source === 'canonical' ? 'Canônico' : 'Manual';
                      const sourceBadgeClass = sub.source === 'ai'
                        ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30'
                        : sub.source === 'canonical'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                        : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30';

                      return (
                        <div key={idx} className="bg-amber-500/5 border border-amber-500/20 p-3 rounded-sm text-xs space-y-1.5 text-theme-main">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-theme-brand-text dark:text-amber-200 font-bold">
                              <FlaskConical className="w-3.5 h-3.5 text-theme-brand-text dark:text-amber-400 shrink-0" />
                              <span>{sub.substitute}</span>
                            </div>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${sourceBadgeClass}`}>{sourceLabel}</span>
                          </div>
                          {sub.ratio && (
                            <p className="text-[11px] text-theme-muted">
                              <strong className="text-theme-main">Proporção:</strong> {sub.ratio}
                            </p>
                          )}
                          {sub.physicalFunction && (
                            <p className="text-[11px] text-theme-muted">
                              <strong className="text-theme-main">Função Química:</strong> {sub.physicalFunction}
                            </p>
                          )}
                          {sub.explanation && (
                            <p className="text-[11px] text-theme-muted leading-relaxed">{sub.explanation}</p>
                          )}
                          {sub.waterAdjustmentAlert && (
                            <div className="p-2.5 rounded-sm bg-amber-500/15 border border-amber-500/30 text-theme-brand-text dark:text-amber-200 text-[11px] mt-1 font-mono font-medium">
                              {sub.waterAdjustmentAlert}
                            </div>
                          )}
                          {/* Botão Aplicar/Reverter */}
                          {sub.multiplier && (sub.overrideName || sub.substitute) && !isActive && !activeSubForIng && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSubs(prev => ({ ...prev, [ing.id]: { multiplier: sub.multiplier!, newName: sub.overrideName || sub.substitute, liquidDeltaRatio: sub.liquidDeltaRatio } }));
                                setExpandedSubId(null);
                              }}
                              className="mt-2 w-full bg-theme-brand hover:bg-theme-brand-hover text-white px-3 py-2 rounded-sm text-xs font-bold shadow-sm transition touch-target flex items-center justify-center"
                            >
                              Aplicar — Substituir por {sub.substitute}
                            </button>
                          )}
                        </div>
                      );
                    })}
                    {/* Reverter sempre visível se há substituição ativa */}
                    {activeSubForIng && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveSubs(prev => {
                            const clone = { ...prev };
                            delete clone[ing.id];
                            return clone;
                          });
                        }}
                        className="w-full bg-theme-card border border-theme-subtle text-theme-main px-3 py-2 rounded-sm text-xs font-bold shadow-sm transition touch-target flex items-center justify-center"
                      >
                        Reverter para {originalIng.name} (Original)
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Modo de Preparo Fatiado em Etapas (Lei de Miller) */}
      <section className="bg-theme-card border border-theme-subtle rounded-sm p-4 sm:p-5 space-y-3 card-shadow relative overflow-hidden notebook-paper">
        <div className="flex items-center justify-between relative z-10">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-theme-main">
            Modo de Preparo — Etapa {activeStepIndex + 1} de {recipe.steps.length}
          </h2>
          <div className="flex space-x-1">
            {recipe.steps.map((_, i) => (
              <div
                key={i}
                className={`w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full transition ${
                  i === activeStepIndex ? 'bg-theme-brand' : 'bg-theme-card-subtle border border-theme-subtle'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Cartão da Etapa Ativa */}
        <div 
          onTouchStart={handleTouchStart} 
          onTouchEnd={handleTouchEnd}
          className="bg-theme-card-subtle border border-theme-subtle rounded-sm p-4 sm:p-6 min-h-[110px] flex items-center select-none"
        >
          <p className="text-base sm:text-lg text-theme-main font-medium leading-relaxed">
            {recipe.steps[activeStepIndex]}
          </p>
        </div>

        {/* Navegação Entre Etapas */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
            disabled={activeStepIndex === 0}
            className="flex items-center px-3.5 py-2 rounded-sm bg-theme-card border border-theme-subtle hover:bg-theme-card-hover disabled:opacity-30 disabled:cursor-not-allowed text-xs font-semibold text-theme-main transition touch-target"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Anterior
          </button>

          <button
            onClick={() => setActiveStepIndex((prev) => Math.min(recipe.steps.length - 1, prev + 1))}
            disabled={activeStepIndex === recipe.steps.length - 1}
            className="flex items-center px-4 py-2 rounded-sm bg-theme-brand hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold text-white shadow-sm transition touch-target"
          >
            Próxima
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </section>
    </div>
  );
};
