import React from 'react';
import { Database, Moon, Sun, Wifi } from 'lucide-react';
import { DataSourceMode, SyncStatus, ThemeMode } from '../types/project';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  syncStatus: SyncStatus;
  lastSyncedAt: string;
  sourceMode: DataSourceMode;
  hasLiveEndpoint: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  syncStatus,
  lastSyncedAt,
  hasLiveEndpoint,
}) => {
  const formattedTime = React.useMemo(() => {
    try {
      return new Intl.DateTimeFormat('es-CO', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(new Date(lastSyncedAt));
    } catch {
      return '--:--';
    }
  }, [lastSyncedAt]);

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#F4F6FA]/85 dark:bg-[#090D1A]/85 border-b border-[#E2E8F0] dark:border-[#1F2937] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Identidad Ejecutiva */}
        <div className="flex items-center gap-4">
          <div className="group relative flex-shrink-0">
            {/* Resplandor perimetral Azul -> Morado */}
            <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] opacity-80 group-hover:opacity-100 blur-[3px] transition-all duration-300" />
            <div className="relative h-12 w-12 rounded-full overflow-hidden bg-[#FFFFFF] dark:bg-[#111827] border-2 border-[#2563EB]/50 dark:border-[#7C3AED]/60 shadow-sm">
              <img
                src="https://i.postimg.cc/cC1qG5ZN/badget-jromero.jpg"
                alt="Jorge Romero"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="eager"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F9FAFB]">
                JORGE ROMERO
              </h1>
              <span className="hidden sm:inline-block h-4 w-[1px] bg-[#CBD5E1] dark:bg-[#1F2937]" />
              <span className="hidden sm:inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-mono font-medium bg-[#2563EB]/10 text-[#1E40AF] dark:bg-[#2563EB]/15 dark:text-[#93C5FD] border border-[#2563EB]/20 dark:border-[#7C3AED]/30">
                DIGITAL SUITE
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#1E40AF]/85 dark:text-[#93C5FD]">
              Suite de Aplicaciones y Analítica Comercial
            </p>
          </div>
        </div>

        {/* Estado de Conexión y Conmutador Claro / Oscuro */}
        <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
          {/* Indicador de Sincronización */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] text-xs text-slate-600 dark:text-[#A5B4FC]">
            <Wifi className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#93C5FD]" />
            <span>
              {syncStatus === 'syncing'
                ? 'Revalidando datos...'
                : `Sincronizado ${formattedTime}`}
            </span>
          </div>

          {/* Etiqueta Conectado con Google Sheets */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] shadow-2xs"
            title={
              hasLiveEndpoint
                ? 'Conectado en vivo al endpoint REST de Google Apps Script'
                : 'Caché Stale-While-Revalidate activo. Configura VITE_APPS_SCRIPT_URL en .env para lectura remota en vivo.'
            }
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <Database className="w-3.5 h-3.5 text-[#1E40AF] dark:text-[#93C5FD]" />
            <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F9FAFB]">
              Conectado con Google Sheets
            </span>
          </div>

          {/* Interruptor Deslizante Claro / Oscuro */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            }
            className="group relative inline-flex h-9 w-[72px] items-center rounded-full p-1 bg-[#E2E8F0] dark:bg-[#111827] border border-slate-300/80 dark:border-[#1F2937] hover:border-[#2563EB]/60 dark:hover:border-[#7C3AED]/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span className="sr-only">Alternar tema visual</span>
            <span className="flex w-full items-center justify-between px-1.5 text-slate-500 dark:text-slate-400">
              <Sun className="w-3.5 h-3.5 text-amber-500/80 dark:text-slate-500 transition-colors duration-300" />
              <Moon className="w-3.5 h-3.5 text-slate-400 dark:text-[#A5B4FC] transition-colors duration-300" />
            </span>
            <span
              className={`absolute left-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white shadow-md transform transition-all duration-300 ${
                theme === 'dark' ? 'translate-x-8' : 'translate-x-0'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="w-3.5 h-3.5" />
              ) : (
                <Sun className="w-3.5 h-3.5" />
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
