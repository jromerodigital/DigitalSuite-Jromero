import React, { useEffect, useRef } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Layers,
  RefreshCw,
  Search,
  Server,
  X,
} from 'lucide-react';
import { Project, SyncStatus } from '../types/project';

interface ControlBarProps {
  projects: Project[];
  filteredCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  syncStatus: SyncStatus;
  onSyncNow: () => void;
}

export const ControlBar: React.FC<ControlBarProps> = ({
  projects,
  filteredCount,
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onSelectCategory,
  syncStatus,
  onSyncNow,
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Atajo global Cmd + K / Ctrl + K para enfocar búsqueda rápida, y Escape para limpiar
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (
        event.key === 'Escape' &&
        document.activeElement === searchInputRef.current
      ) {
        if (searchQuery) {
          onSearchChange('');
        } else {
          searchInputRef.current?.blur();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchQuery, onSearchChange]);

  const activeCount = projects.filter((p) => p.Estado === 'Activo').length;
  const avgOperationalIndex = React.useMemo(() => {
    if (!projects.length) return '99.2';
    const allValues = projects.flatMap((p) => p.Metricas);
    if (!allValues.length) return '99.2';
    const avg = allValues.reduce((acc, n) => acc + n, 0) / allValues.length;
    return avg.toFixed(1);
  }, [projects]);

  const renderSyncLabel = () => {
    if (syncStatus === 'syncing') return 'Sincronizando...';
    if (syncStatus === 'updated') return 'Actualizado';
    if (syncStatus === 'error') return 'Reintentar';
    return 'Sincronizar';
  };

  return (
    <section className="space-y-5 mb-8">
      {/* Franja Ejecutiva de Telemetría Global */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] px-4 py-3.5 flex items-center justify-between transition-colors duration-300">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#93C5FD]/75">
              Ecosistema Desplegado
            </p>
            <p className="mt-1 text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB]">
              {projects.length}{' '}
              <span className="text-xs font-medium text-slate-500 dark:text-[#A5B4FC]">
                aplicaciones desplegadas
              </span>
            </p>
          </div>
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#2563EB]/15 to-[#7C3AED]/15 border border-[#2563EB]/25 flex items-center justify-center text-[#2563EB] dark:text-[#93C5FD]">
            <Server className="w-4 h-4" />
          </div>
        </div>

        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] px-4 py-3.5 flex items-center justify-between transition-colors duration-300">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#93C5FD]/75">
              Disponibilidad Operativa
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB]">
                {activeCount}/{projects.length}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/12 px-2 py-0.5 text-[11px] font-semibold text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                En Producción
              </span>
            </div>
          </div>
          <div className="h-9 w-9 rounded-lg bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center text-[#10B981]">
            <Layers className="w-4 h-4" />
          </div>
        </div>

        <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] px-4 py-3.5 flex items-center justify-between transition-colors duration-300">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#93C5FD]/75">
              Índice de Actividad 24h
            </p>
            <p className="mt-1 text-xl font-bold font-mono text-[#0F172A] dark:text-[#F9FAFB]">
              {avgOperationalIndex}%{' '}
              <span className="font-sans text-xs font-medium text-[#1E40AF] dark:text-[#A5B4FC]">
                rendimiento medio
              </span>
            </p>
          </div>
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#2563EB]/15 to-[#7C3AED]/15 border border-[#7C3AED]/25 flex items-center justify-center text-[#7C3AED] dark:text-[#A5B4FC]">
            <Activity className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Buscador Predictivo + Botón de Sincronización */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1 group">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#2563EB] dark:group-focus-within:text-[#93C5FD] transition-colors" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar proyecto por nombre, slug, tecnología o categoría..."
            className="w-full h-11 pl-10 pr-24 rounded-xl bg-[#FFFFFF] dark:bg-[#111827] text-sm text-[#0F172A] dark:text-[#F9FAFB] placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-[#E2E8F0] dark:border-[#1F2937] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#7C3AED] focus:ring-2 focus:ring-[#2563EB]/20 dark:focus:ring-[#7C3AED]/25 transition-all duration-200"
          />

          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Limpiar búsqueda"
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <kbd className="inline-flex items-center gap-0.5 rounded-md border border-[#E2E8F0] dark:border-[#1F2937] bg-[#F4F6FA] dark:bg-[#090D1A] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1E40AF] dark:text-[#93C5FD]">
              ⌘ K
            </kbd>
          </div>
        </div>

        {/* Botón Sincronizar con estados animados */}
        <button
          type="button"
          onClick={onSyncNow}
          disabled={syncStatus === 'syncing'}
          className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-300 border cursor-pointer disabled:opacity-80 ${
            syncStatus === 'updated'
              ? 'bg-[#10B981]/15 border-[#10B981]/40 text-[#059669] dark:text-[#10B981]'
              : syncStatus === 'error'
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                : 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:from-[#1D4ED8] hover:to-[#6D28D9] border-transparent text-white shadow-md hover:shadow-brand-glow'
          }`}
        >
          {syncStatus === 'updated' ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : syncStatus === 'error' ? (
            <AlertCircle className="w-4 h-4" />
          ) : (
            <RefreshCw
              className={`w-4 h-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
            />
          )}
          <span>{renderSyncLabel()}</span>
        </button>
      </div>

      {/* Pestañas de Categorías Tipo Chip con Degradado Activo (deslizables en móvil) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap"
          role="tablist"
          aria-label="Filtrar por categoría"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === 'Todos'
                ? projects.length
                : projects.filter((p) => p.Categoria === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category)}
                className={`flex-shrink-0 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white shadow-sm shadow-[#2563EB]/25'
                    : 'bg-[#FFFFFF] dark:bg-[#111827] text-[#0F172A] dark:text-[#A5B4FC] border border-[#E2E8F0] dark:border-[#1F2937] hover:border-[#2563EB]/50 dark:hover:border-[#7C3AED]/50'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#F4F6FA] dark:bg-[#090D1A] text-[#1E40AF] dark:text-[#93C5FD]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="hidden sm:block text-xs font-medium text-slate-500 dark:text-[#93C5FD]/75 flex-shrink-0">
          Mostrando <span className="font-mono font-semibold text-[#0F172A] dark:text-[#F9FAFB]">{filteredCount}</span> de{' '}
          <span className="font-mono font-semibold text-[#0F172A] dark:text-[#F9FAFB]">{projects.length}</span> proyectos
        </p>
      </div>
    </section>
  );
};
