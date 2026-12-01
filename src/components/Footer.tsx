import React from 'react';
import { Cloud, Database, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const [imgError, setImgError] = React.useState(false);

  return (
    <footer className="mt-16 border-t border-[#E2E8F0] dark:border-[#1F2937] bg-[#FFFFFF]/70 dark:bg-[#090D1A]/90 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-[#93C5FD]/80">
        <div className="flex items-center gap-2.5">
          {!imgError ? (
            <img
              src="https://i.postimg.cc/cC1qG5ZN/badget-jromero.jpg"
              alt="Jorge Romero"
              onError={() => setImgError(true)}
              className="h-6 w-6 rounded-md object-cover ring-1 ring-[#E2E8F0] dark:ring-[#1F2937]"
              loading="lazy"
            />
          ) : (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#2563EB] to-[#7C3AED] font-mono text-[10px] font-bold text-white">
              JR
            </span>
          )}
          <span className="font-medium text-[#0F172A] dark:text-[#F9FAFB]">
            © {year} Jorge Romero — Digital Suite.
          </span>
          <span className="hidden md:inline text-slate-400 dark:text-slate-500">
            Todos los derechos reservados.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F4F6FA] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] px-2.5 py-1 font-medium text-[#1E40AF] dark:text-[#93C5FD]">
            <Database className="w-3.5 h-3.5 text-[#2563EB]" />
            Google Sheets REST API
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F4F6FA] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] px-2.5 py-1 font-medium text-[#0F172A] dark:text-[#A5B4FC]">
            <Cloud className="w-3.5 h-3.5 text-[#7C3AED]" />
            Railway Cloud Infrastructure
          </span>

          <span className="hidden lg:inline-flex items-center gap-1.5 rounded-md bg-[#F4F6FA] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] px-2.5 py-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
            SWR Local Cache
          </span>
        </div>
      </div>
    </footer>
  );
};
