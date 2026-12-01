import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { Project, ProjectStatus } from '../types/project';
import { Sparkline24h } from './Sparkline24h';

interface ProjectCardProps {
  project: Project;
}

const STATUS_STYLES: Record<
  ProjectStatus,
  {
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    dotColor: string;
    pulse: boolean;
  }
> = {
  Activo: {
    badgeBg: 'bg-[#10B981]/10 dark:bg-[#10B981]/12',
    badgeBorder: 'border-[#10B981]/30',
    badgeText: 'text-[#059669] dark:text-[#10B981]',
    dotColor: 'bg-[#10B981]',
    pulse: true,
  },
  Beta: {
    badgeBg: 'bg-[#3B82F6]/10 dark:bg-[#3B82F6]/15',
    badgeBorder: 'border-[#3B82F6]/30',
    badgeText: 'text-[#2563EB] dark:text-[#60A5FA]',
    dotColor: 'bg-[#3B82F6]',
    pulse: true,
  },
  Mantenimiento: {
    badgeBg: 'bg-[#F59E0B]/10 dark:bg-[#F59E0B]/15',
    badgeBorder: 'border-[#F59E0B]/30',
    badgeText: 'text-[#D97706] dark:text-[#FBBF24]',
    dotColor: 'bg-[#F59E0B]',
    pulse: false,
  },
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyLink = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(project.URL_Railway);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = project.URL_Railway;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }

    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1900);
  };

  const statusConfig = STATUS_STYLES[project.Estado] ?? STATUS_STYLES.Activo;

  return (
    <a
      href={project.URL_Railway}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir ${project.Nombre} en Railway`}
      className="group relative block rounded-2xl p-[1px] bg-[#E2E8F0] dark:bg-[#1F2937] hover:bg-gradient-to-br hover:from-[#2563EB] hover:via-[#4F46E5] hover:to-[#7C3AED] transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-glow-light dark:hover:shadow-brand-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
    >
      {/* Halo difuminado en hover (Blur Glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#2563EB]/25 to-[#7C3AED]/25 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Superficie Principal de la Tarjeta */}
      <article className="relative h-full rounded-[15px] bg-[#FFFFFF] dark:bg-[#111827] p-3.5 sm:p-6 flex flex-col justify-between transition-colors duration-300">
        <div>
          {/* Fila Superior: Chip de Categoría + Estado + Sparkline 24h */}
          <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {/* Chip de Categoría con tinte sutil que mantiene contraste en hover */}
              <span className="inline-flex items-center rounded-md px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold tracking-wide bg-[#2563EB]/8 group-hover:bg-[#2563EB]/14 dark:bg-[#2563EB]/15 dark:group-hover:bg-[#7C3AED]/25 text-[#1E40AF] dark:text-[#93C5FD] border border-[#2563EB]/20 dark:border-[#7C3AED]/30 transition-colors duration-200">
                {project.Categoria}
              </span>

              {/* Indicador de Estado Vibrante */}
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold border ${statusConfig.badgeBg} ${statusConfig.badgeBorder} ${statusConfig.badgeText}`}
              >
                <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                  {statusConfig.pulse && (
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${statusConfig.dotColor}`}
                    />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 ${
                      project.Estado === 'Activo' ? 'animate-pulse' : ''
                    } ${statusConfig.dotColor}`}
                  />
                </span>
                {project.Estado}
              </span>
            </div>

            {/* Gráfico de Actividad 24h en Esquina (oculto en móviles estrechos para mantener 2 columnas limpias) */}
            <div className="hidden sm:block">
              <Sparkline24h metrics={project.Metricas} status={project.Estado} />
            </div>
          </div>

          {/* Nombre del Proyecto + Icono de Lanzamiento */}
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-sm sm:text-lg font-bold tracking-tight leading-snug text-[#0F172A] dark:text-[#F9FAFB] group-hover:text-[#2563EB] dark:group-hover:text-[#93C5FD] transition-colors duration-200">
              {project.Nombre}
            </h2>
            <span className="mt-0.5 flex-shrink-0 inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-[#F4F6FA] dark:bg-[#090D1A] border border-[#E2E8F0] dark:border-[#1F2937] text-slate-500 dark:text-[#A5B4FC] group-hover:bg-gradient-to-br group-hover:from-[#2563EB] group-hover:to-[#7C3AED] group-hover:text-white group-hover:border-transparent transition-all duration-300">
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </span>
          </div>

          {/* Descripción Ejecutiva (2 líneas en móvil, 3 en escritorio para lectura ágil) */}
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300/90 line-clamp-2 sm:line-clamp-3">
            {project.Descripcion}
          </p>

          {/* Etiquetas de Stack Tecnológico */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-1 sm:gap-1.5">
            {project.Stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-md bg-[#F4F6FA] dark:bg-[#090D1A]/80 border border-[#E2E8F0] dark:border-[#1F2937] px-1.5 sm:px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-medium text-[#0F172A]/80 dark:text-[#A5B4FC]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Barra Inferior de Acción Ejecutiva + Botón Copiar (sin exponer URL) */}
        <div className="mt-4 sm:mt-6 pt-3 sm:pt-3.5 border-t border-[#E2E8F0] dark:border-[#1F2937] flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#1E40AF] dark:text-[#93C5FD] group-hover:text-[#2563EB] dark:group-hover:text-white transition-colors duration-200">
            <span>Abrir</span>
            <span className="hidden sm:inline">aplicación</span>
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </span>

          {/* Botón Flotante Interno Copiar con Confirmación Flash */}
          <button
            type="button"
            onClick={handleCopyLink}
            title="Copiar enlace del proyecto"
            className={`relative z-10 flex-shrink-0 inline-flex items-center gap-1 sm:gap-1.5 rounded-lg px-2 sm:px-2.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold border transition-all duration-200 cursor-pointer ${
              copied
                ? 'bg-[#10B981]/15 border-[#10B981]/40 text-[#059669] dark:text-[#10B981] scale-[1.03]'
                : 'bg-[#FFFFFF] dark:bg-[#090D1A] border-[#E2E8F0] dark:border-[#1F2937] text-[#0F172A] dark:text-[#A5B4FC] hover:border-[#2563EB] dark:hover:border-[#7C3AED] hover:text-[#2563EB] dark:hover:text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Copiar enlace</span>
                <span className="sm:hidden">Copiar</span>
              </>
            )}
          </button>
        </div>
      </article>
    </a>
  );
};
