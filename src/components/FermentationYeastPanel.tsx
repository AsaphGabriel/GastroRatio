import React, { useState, useEffect, useId } from 'react';
import {
  Clock,
  Thermometer,
  AlertTriangle,
  Snowflake,
  Wheat,
  RotateCcw
} from 'lucide-react';
import {
  BiologicalYeastType,
  CalculateFermentationYeastUseCase,
  FermentationYeastResult
} from '../domain/use-cases/CalculateFermentationYeast.js';

export interface FermentationYeastPanelProps {
  enabled: boolean;
  onToggleEnabled: (enabled: boolean) => void;
  hours: number;
  onChangeHours: (hours: number) => void;
  temperatureC: number;
  onChangeTemperatureC: (tempC: number) => void;
  isEnrichedOverride?: boolean;
  onChangeEnrichedOverride: (override: boolean | undefined) => void;
  autoDetectedEnriched: boolean;
  yeastType: BiologicalYeastType;
  yeastName: string;
  flourGrams: number;
  result: FermentationYeastResult | null;
}

const HOUR_PRESETS: readonly { label: string; value: number }[] = [
  { label: '2.5h Rápida', value: 2.5 },
  { label: '5h', value: 5 },
  { label: '8h', value: 8 },
  { label: '24h', value: 24 }
];

const TEMP_PRESETS: readonly { label: string; value: number; cold?: boolean }[] = [
  { label: 'Geladeira (5 °C)', value: 5, cold: true },
  { label: 'Frio (16 °C)', value: 16 },
  { label: 'Neutro (24 °C)', value: 24 },
  { label: 'Quente (32 °C)', value: 32 }
];

export function formatBakersPercentDisplay(percent: number): string {
  if (!Number.isFinite(percent) || percent <= 0) return '0%';
  if (percent < 0.1) return `${percent.toFixed(3)}%`;
  if (percent < 1) return `${percent.toFixed(2)}%`;
  return `${percent.toFixed(1)}%`;
}

export const FermentationYeastPanel: React.FC<FermentationYeastPanelProps> = ({
  enabled,
  onToggleEnabled,
  hours,
  onChangeHours,
  temperatureC,
  onChangeTemperatureC,
  isEnrichedOverride,
  onChangeEnrichedOverride,
  autoDetectedEnriched,
  yeastType,
  yeastName,
  flourGrams,
  result
}) => {
  const baseId = useId();
  const hoursSliderId = `${baseId}-hours-slider`;
  const hoursInputId = `${baseId}-hours-input`;
  const tempSliderId = `${baseId}-temp-slider`;
  const tempInputId = `${baseId}-temp-input`;

  const [hoursDraft, setHoursDraft] = useState<string>(() => String(hours));
  const [tempDraft, setTempDraft] = useState<string>(() => String(temperatureC));

  useEffect(() => {
    setHoursDraft(String(hours));
  }, [hours]);

  useEffect(() => {
    setTempDraft(String(temperatureC));
  }, [temperatureC]);

  const sliderHoursVal = Math.min(48, Math.max(1, hours));
  const hoursProgress = ((sliderHoursVal - 1) / (48 - 1)) * 100;

  const sliderTempVal = Math.min(35, Math.max(4, temperatureC));
  const tempProgress = ((sliderTempVal - 4) / (35 - 4)) * 100;

  const handleHoursSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseFloat(e.target.value);
    if (!Number.isFinite(raw)) return;
    const snapped = raw <= 12 ? Math.round(raw * 2) / 2 : Math.round(raw);
    const clamped = Math.min(48, Math.max(1, snapped));
    onChangeHours(clamped);
  };

  const handleHoursInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setHoursDraft(text);
    const parsed = parseFloat(text.replace(',', '.'));
    if (Number.isFinite(parsed) && parsed >= 0.5 && parsed <= 72) {
      onChangeHours(parsed);
    }
  };

  const handleHoursInputBlur = () => {
    const parsed = parseFloat(hoursDraft.replace(',', '.'));
    if (!Number.isFinite(parsed)) {
      setHoursDraft(String(hours));
      return;
    }
    const clamped = Math.min(72, Math.max(1, Math.round(parsed * 2) / 2));
    onChangeHours(clamped);
    setHoursDraft(String(clamped));
  };

  const handleTempSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseFloat(e.target.value);
    if (!Number.isFinite(raw)) return;
    const clamped = Math.min(35, Math.max(4, Math.round(raw)));
    onChangeTemperatureC(clamped);
  };

  const handleTempInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setTempDraft(text);
    const parsed = parseFloat(text.replace(',', '.'));
    if (Number.isFinite(parsed) && parsed >= 2 && parsed <= 40) {
      onChangeTemperatureC(parsed);
    }
  };

  const handleTempInputBlur = () => {
    const parsed = parseFloat(tempDraft.replace(',', '.'));
    if (!Number.isFinite(parsed)) {
      setTempDraft(String(temperatureC));
      return;
    }
    const clamped = Math.min(35, Math.max(2, Math.round(parsed * 2) / 2));
    onChangeTemperatureC(clamped);
    setTempDraft(String(clamped));
  };

  const effectiveEnriched =
    isEnrichedOverride !== undefined ? isEnrichedOverride : autoDetectedEnriched;

  return (
    <div className="bg-theme-card-subtle border border-theme-subtle rounded-sm p-3.5 sm:p-4 space-y-3.5 relative z-10 transition-colors">
      {/* Cabeçalho com alternador opcional */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-theme-brand-subtle border border-theme-subtle flex items-center justify-center shrink-0 mt-0.5">
            <Clock className="w-4 h-4 text-theme-brand" strokeWidth={1.85} />
          </div>
          <div className="min-w-0">
            <span className="text-xs sm:text-sm font-serif font-bold text-theme-main block leading-snug">
              Ajustar fermento pelo tempo/temperatura
            </span>
            <span className="text-[11px] text-theme-muted block leading-snug mt-0.5">
              {enabled
                ? `Calculando sobre ${Math.round(flourGrams)} g de farinha (${yeastType === 'fresh' ? 'fermento fresco 3x' : 'fermento seco'})`
                : `Mantendo proporção fixa original de ${yeastName.toLowerCase()}`}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
          {enabled && result && (
            <div className="px-2.5 py-1 rounded-sm bg-theme-card border border-theme-strong/60 text-right">
              <span className="text-xs sm:text-sm font-bold text-theme-brand scale-number">
                {CalculateFermentationYeastUseCase.formatYeastGrams(result.yeastGrams)} g
              </span>
              <span className="text-[10px] text-theme-muted ml-1.5 scale-number">
                ({formatBakersPercentDisplay(result.bakersPercentage)})
              </span>
            </div>
          )}

          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Ajustar fermento pelo tempo/temperatura"
            onClick={() => onToggleEnabled(!enabled)}
            className={`relative inline-flex items-center px-3 py-2 rounded-sm text-xs font-bold font-serif border transition touch-target touch-press cursor-pointer ${
              enabled
                ? 'bg-theme-brand border-theme-brand text-white shadow-sm'
                : 'bg-theme-card border-theme-strong text-theme-main hover:bg-theme-card-hover'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full mr-2 shrink-0 ${
                enabled ? 'bg-amber-300' : 'bg-theme-segmented-track border border-theme-strong'
              }`}
            />
            <span>{enabled ? 'Cálculo dinâmico' : 'Ativar cálculo'}</span>
          </button>
        </div>
      </div>

      {/* Painel expandido de controles sincronizados */}
      {enabled && (
        <div className="pt-3 border-t border-theme-subtle border-dashed space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* 1. Controle de Horas de Fermentação */}
            <div className="bg-theme-card border border-theme-subtle rounded-sm p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={hoursSliderId}
                  className="flex items-center gap-1.5 text-xs font-bold font-serif text-theme-main"
                >
                  <Clock className="w-3.5 h-3.5 text-theme-brand shrink-0" strokeWidth={1.85} />
                  <span>Tempo total de fermentação</span>
                </label>

                <div className="flex items-center bg-theme-card-subtle border border-theme-strong/60 rounded-sm px-2 py-1">
                  <input
                    id={hoursInputId}
                    type="number"
                    min={1}
                    max={72}
                    step={hours <= 12 ? 0.5 : 1}
                    value={hoursDraft}
                    onChange={handleHoursInputChange}
                    onBlur={handleHoursInputBlur}
                    aria-label="Horas de fermentação"
                    className="w-12 bg-transparent text-xs sm:text-sm font-black text-theme-main text-right focus:outline-none scale-number"
                  />
                  <span className="text-[11px] font-bold text-theme-muted ml-1">h</span>
                </div>
              </div>

              <input
                id={hoursSliderId}
                type="range"
                min={1}
                max={48}
                step={hours <= 12 ? 0.5 : 1}
                value={sliderHoursVal}
                aria-valuetext={`${hours} horas de fermentação`}
                onChange={handleHoursSliderChange}
                style={{ '--slider-progress': `${hoursProgress}%` } as React.CSSProperties}
                className="patisserie-slider"
              />

              <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                {HOUR_PRESETS.map((preset) => {
                  const isSelected = Math.abs(hours - preset.value) < 0.05;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => onChangeHours(preset.value)}
                      className={`px-1.5 py-2 rounded-sm text-[11px] font-bold transition touch-target touch-press border text-center leading-tight cursor-pointer ${
                        isSelected
                          ? 'bg-theme-brand border-theme-brand text-white shadow-sm'
                          : 'bg-theme-card-subtle border-theme-subtle text-theme-muted hover:text-theme-main'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Controle de Temperatura de Descanso */}
            <div className="bg-theme-card border border-theme-subtle rounded-sm p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={tempSliderId}
                  className="flex items-center gap-1.5 text-xs font-bold font-serif text-theme-main"
                >
                  <Thermometer
                    className="w-3.5 h-3.5 text-theme-brand shrink-0"
                    strokeWidth={1.85}
                  />
                  <span>Temperatura de descanso</span>
                </label>

                <div className="flex items-center bg-theme-card-subtle border border-theme-strong/60 rounded-sm px-2 py-1">
                  <input
                    id={tempInputId}
                    type="number"
                    min={2}
                    max={35}
                    step={1}
                    value={tempDraft}
                    onChange={handleTempInputChange}
                    onBlur={handleTempInputBlur}
                    aria-label="Temperatura de descanso em graus Celsius"
                    className="w-11 bg-transparent text-xs sm:text-sm font-black text-theme-main text-right focus:outline-none scale-number"
                  />
                  <span className="text-[11px] font-bold text-theme-muted ml-1">°C</span>
                </div>
              </div>

              <input
                id={tempSliderId}
                type="range"
                min={4}
                max={35}
                step={1}
                value={sliderTempVal}
                aria-valuetext={`${temperatureC} graus Celsius`}
                onChange={handleTempSliderChange}
                style={
                  {
                    '--slider-progress': `${tempProgress}%`,
                    '--slider-fill-color':
                      temperatureC <= 8 ? '#0369a1' : 'var(--brand-main)'
                  } as React.CSSProperties
                }
                className="patisserie-slider"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-0.5">
                {TEMP_PRESETS.map((preset) => {
                  const isSelected = Math.abs(temperatureC - preset.value) < 0.25;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => {
                        onChangeTemperatureC(preset.value);
                        if (preset.cold && hours < 12) {
                          onChangeHours(24);
                        }
                      }}
                      className={`px-1.5 py-2 rounded-sm text-[11px] font-bold transition touch-target touch-press border text-center leading-tight cursor-pointer flex items-center justify-center gap-1 ${
                        isSelected
                          ? preset.cold
                            ? 'bg-sky-700 border-sky-700 text-white shadow-sm'
                            : 'bg-theme-brand border-theme-brand text-white shadow-sm'
                          : 'bg-theme-card-subtle border-theme-subtle text-theme-muted hover:text-theme-main'
                      }`}
                    >
                      {preset.cold && <Snowflake className="w-3 h-3 shrink-0" />}
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Faixa de diagnóstico físico-químico + override de massa enriquecida */}
          {result && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                {result.mode === 'cold_fermentation' ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-sky-500/15 text-sky-800 dark:text-sky-300 border border-sky-500/30 font-semibold">
                    <Snowflake className="w-3 h-3 shrink-0" />
                    <span>Maturação fria em geladeira</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-theme-card text-theme-muted border border-theme-subtle font-medium">
                    <Thermometer className="w-3 h-3 shrink-0" />
                    <span>Fermentação ambiente (Regra dos 8 °C)</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => onChangeEnrichedOverride(!effectiveEnriched)}
                  title="Alternar manualmente entre massa magra e massa enriquecida (>8% açúcar + gordura)"
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border font-semibold transition cursor-pointer ${
                    effectiveEnriched
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
                      : 'bg-theme-card text-theme-muted border-theme-subtle hover:text-theme-main'
                  }`}
                >
                  <Wheat className="w-3 h-3 shrink-0" />
                  <span>
                    {effectiveEnriched ? 'Massa enriquecida (+35%)' : 'Massa magra (padrão)'}
                  </span>
                </button>

                {isEnrichedOverride !== undefined && (
                  <button
                    type="button"
                    onClick={() => onChangeEnrichedOverride(undefined)}
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-theme-muted hover:text-theme-main underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Auto</span>
                  </button>
                )}
              </div>

              <span className="text-theme-dim scale-number">
                Equiv. seco: {formatBakersPercentDisplay(result.equivalentDryPercentage)}
              </span>
            </div>
          )}

          {/* Alerta não-bloqueante de teto (> 2.0%) ou piso (< 0.05%) */}
          {result?.warning && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 rounded-sm bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs leading-relaxed"
            >
              <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>{result.warning}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
