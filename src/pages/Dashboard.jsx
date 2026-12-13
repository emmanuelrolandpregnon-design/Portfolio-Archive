import { Link } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext';
import { useCountUp } from '../hooks/useCountUp';
import { ProjectCard } from '../components/ProjectCard';
import { Button } from '../components/Button';
import { LoadingState, EmptyState } from '../components/States';

export function Dashboard() {
  const { projects, active, loading } = useProjects();
  const total = useCountUp(projects.length);
  const live = useCountUp(active.length);

  if (loading) return <LoadingState />;

  return (
    <div className="page dashboard">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Your private creative vault</p>
        </div>
        <Button as={Link} to="/new">Add project</Button>
      </header>

      <div className="stats-row">
        <div className="stat glass">
          <span className="stat__value">{total}</span>
          <span className="stat__label">Total</span>
        </div>
        <div className="stat glass">
          <span className="stat__value">{live}</span>
          <span className="stat__label">Active</span>
        </div>
      </div>

      <section>
        <h2>Recently updated</h2>
        {active.length === 0 ? (
          <EmptyState title="No projects yet" description="Start by adding your first draft." />
        ) : (
          <div className="project-grid">
            {active.slice(0, 6).map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
