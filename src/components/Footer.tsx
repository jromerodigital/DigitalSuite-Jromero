import React from 'react';
import { Cloud, Database, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[#E2E8F0] dark:border-[#1F2937] bg-[#FFFFFF]/70 dark:bg-[#090D1A]/90 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-[#93C5FD]/80">
        <div className="flex items-center gap-2.5">
          <img
            src="https://i.postimg.cc/cC1qG5ZN/badget-jromero.jpg"
            alt="Jorge Romero"
            className="h-6 w-6 rounded-full object-cover ring-1 ring-[#2563EB]/50 dark:ring-[#7C3AED]/60"
            loading="lazy"
          />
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
