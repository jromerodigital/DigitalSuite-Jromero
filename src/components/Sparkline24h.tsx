import React, { useId } from 'react';
import { ProjectStatus } from '../types/project';

interface Sparkline24hProps {
  metrics: number[];
  status: ProjectStatus;
}

export const Sparkline24h: React.FC<Sparkline24hProps> = ({ metrics, status }) => {
  const gradientId = useId();
  const lineGradientId = useId();

  const points = metrics.length >= 2 ? metrics : [80, 84, 82, 88, 91, 94];
  const width = 108;
  const height = 28;
  const paddingY = 3;

  const minVal = Math.min(...points, 40);
  const maxVal = Math.max(...points, 100);
  const range = Math.max(maxVal - minVal, 12);

  const coordinates = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const normalizedY = (val - minVal) / range;
    const y = height - paddingY - normalizedY * (height - paddingY * 2);
    return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)), val };
  });

  const polylinePath = coordinates
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');

  const areaPath = `${polylinePath} L ${width} ${height} L 0 ${height} Z`;
  const lastPoint = coordinates[coordinates.length - 1];
  const average = (points.reduce((acc, v) => acc + v, 0) / points.length).toFixed(1);

  const palette =
    status === 'Mantenimiento'
      ? { start: '#F59E0B', end: '#D97706', dot: '#F59E0B' }
      : status === 'Beta'
        ? { start: '#3B82F6', end: '#7C3AED', dot: '#3B82F6' }
        : { start: '#2563EB', end: '#7C3AED', dot: '#10B981' };

  return (
    <div
      className="flex flex-col items-end select-none"
      title={`Actividad 24h — Índice operativo promedio: ${average}%`}
    >
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-[10px] uppercase tracking-wider font-medium text-slate-400 dark:text-[#93C5FD]/70">
          Actividad 24h
        </span>
        <span className="font-mono text-[10px] font-semibold text-[#1E40AF] dark:text-[#A5B4FC]">
          {lastPoint.val}%
        </span>
      </div>

      <div className="relative rounded-md bg-slate-50/90 dark:bg-[#090D1A]/75 border border-slate-200/80 dark:border-[#1F2937] px-2 py-1">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="overflow-visible block"
          aria-label="Gráfico de actividad de las últimas 24 horas"
        >
          <defs>
            <linearGradient id={lineGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={palette.start} />
              <stop offset="100%" stopColor={palette.end} />
            </linearGradient>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={palette.end} stopOpacity="0.24" />
              <stop offset="100%" stopColor={palette.start} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Micro-barras de referencia horaria de 0.75px */}
          {coordinates.map((pt, idx) => (
            <line
              key={idx}
              x1={pt.x}
              y1={height}
              x2={pt.x}
              y2={height - Math.max(2, (height - pt.y) * 0.35)}
              stroke="currentColor"
              strokeWidth="0.6"
              className="text-slate-300/70 dark:text-slate-700/60"
            />
          ))}

          {/* Área degradada sutil */}
          <path d={areaPath} fill={`url(#${gradientId})`} />

          {/* Trazo principal fino de alta precisión (0.95px) */}
          <path
            d={polylinePath}
            fill="none"
            stroke={`url(#${lineGradientId})`}
            strokeWidth="0.95"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Punto final activo */}
          <circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="1.8"
            fill={palette.dot}
          />
        </svg>
      </div>
    </div>
  );
};
