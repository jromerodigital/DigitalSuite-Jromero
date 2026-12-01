import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../types/project';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
}) => {
  const [imgError, setImgError] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#F4F6FA]/85 dark:bg-[#090D1A]/85 border-b border-[#E2E8F0] dark:border-[#1F2937] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
        {/* Identidad Ejecutiva */}
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="flex-shrink-0 h-11 w-11 sm:h-12 sm:w-12 rounded-xl overflow-hidden bg-[#FFFFFF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] shadow-sm flex items-center justify-center">
            {!imgError ? (
              <img
                src="https://i.postimg.cc/cC1qG5ZN/badget-jromero.jpg"
                alt="Jorge Romero"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
                loading="eager"
              />
            ) : (
              <span className="font-mono text-sm sm:text-base font-bold tracking-tight bg-gradient-to-br from-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                JR
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h1 className="truncate text-base sm:text-xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F9FAFB]">
                JORGE ROMERO
              </h1>
              <span className="hidden sm:inline-block h-4 w-[1px] bg-[#CBD5E1] dark:bg-[#1F2937]" />
              <span className="hidden sm:inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-mono font-medium bg-[#2563EB]/10 text-[#1E40AF] dark:bg-[#2563EB]/15 dark:text-[#93C5FD] border border-[#2563EB]/20 dark:border-[#7C3AED]/30">
                DIGITAL SUITE
              </span>
            </div>
            <p className="truncate text-xs sm:text-sm font-medium text-[#1E40AF]/85 dark:text-[#93C5FD]">
              Suite de Aplicaciones y Analítica Comercial
            </p>
          </div>
        </div>

        {/* Conmutador Claro / Oscuro */}
        <div className="flex-shrink-0 flex items-center">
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
