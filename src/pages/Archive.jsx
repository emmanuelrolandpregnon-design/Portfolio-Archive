import { useProjects } from '../context/ProjectsContext';
import { ProjectCard } from '../components/ProjectCard';
import { LoadingState, EmptyState } from '../components/States';

export function Archive() {
  const { archived, loading } = useProjects();

  if (loading) return <LoadingState />;

  return (
    <div className="page archive">
      <header className="page-header">
        <h1>Archive</h1>
      </header>
      {archived.length === 0 ? (
        <EmptyState title="Archive is empty" description="Archived projects will appear here." />
      ) : (
        <div className="project-grid">
          {archived.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
