import React, { useEffect, useMemo, useState } from 'react';
import { FolderSearch, RotateCcw } from 'lucide-react';
import { ControlBar } from './components/ControlBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectCard } from './components/ProjectCard';
import { useProjectsSync } from './hooks/useProjectsSync';
import { useTheme } from './hooks/useTheme';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const {
    projects,
    syncStatus,
    lastSyncedAt,
    sourceMode,
    hasLiveEndpoint,
    errorMessage,
    syncNow,
  } = useProjectsSync();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Soporte de lanzamiento directo por ruta o parámetro (?go=slug o /slug)
  useEffect(() => {
    if (!projects.length) return;
    const params = new URLSearchParams(window.location.search);
    const querySlug = params.get('go')?.trim().toLowerCase();
    const pathSlug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    const targetSlug = querySlug || pathSlug;

    if (!targetSlug) return;
    const matched = projects.find((item) => item.Slug.toLowerCase() === targetSlug);
    if (matched?.URL_Railway) {
      window.location.replace(matched.URL_Railway);
    }
  }, [projects]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.Categoria)));
    return ['Todos', ...unique];
  }, [projects]);

  // Si la categoría activa desaparece tras una sincronización, vuelve a "Todos"
  useEffect(() => {
    if (selectedCategory !== 'Todos' && !categories.includes(selectedCategory)) {
      setSelectedCategory('Todos');
    }
  }, [categories, selectedCategory]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'Todos' || project.Categoria === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.Nombre,
        project.Slug,
        project.Categoria,
        project.Descripcion,
        project.Estado,
        project.Stack.join(' '),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [projects, searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todos');
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F4F6FA] dark:bg-[#090D1A] text-[#0F172A] dark:text-[#F9FAFB] transition-colors duration-300 overflow-x-clip">
      {/* Iluminación Ambiental Ejecutiva Azul + Morado */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 overflow-hidden"
      >
        <div className="mx-auto max-w-6xl h-72 bg-gradient-to-r from-[#2563EB]/12 via-[#4F46E5]/10 to-[#7C3AED]/15 dark:from-[#2563EB]/18 dark:via-[#1D4ED8]/12 dark:to-[#7C3AED]/20 blur-3xl rounded-full -translate-y-1/2" />
      </div>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        syncStatus={syncStatus}
        lastSyncedAt={lastSyncedAt}
        sourceMode={sourceMode}
        hasLiveEndpoint={hasLiveEndpoint}
      />

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ControlBar
          projects={projects}
          filteredCount={filteredProjects.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          syncStatus={syncStatus}
          onSyncNow={syncNow}
        />

        {errorMessage && (
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-700 dark:text-amber-300">
            Aviso de sincronización: {errorMessage} Mostrando datos persistidos en caché local (`Stale-While-Revalidate`).
          </div>
        )}

        {/* Cuadrícula de Proyectos */}
        {filteredProjects.length > 0 ? (
          <section
            aria-label="Directorio de aplicaciones desplegadas"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.ID || project.Slug}
                project={project}
              />
            ))}
          </section>
        ) : (
          <section className="rounded-2xl bg-[#FFFFFF] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1F2937] py-16 px-6 text-center">
            <div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-br from-[#2563EB]/15 to-[#7C3AED]/15 border border-[#2563EB]/25 flex items-center justify-center text-[#2563EB] dark:text-[#93C5FD] mb-4">
              <FolderSearch className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F9FAFB]">
              Sin coincidencias para los filtros seleccionados
            </h3>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-[#93C5FD]/80 max-w-md mx-auto">
              No se encontraron proyectos que coincidan con "{searchQuery}" dentro de la categoría{' '}
              <span className="font-semibold">{selectedCategory}</span>.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restablecer filtros
            </button>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
