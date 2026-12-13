import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext';
import { ProjectCard } from '../components/ProjectCard';
import { Button } from '../components/Button';
import { LoadingState, EmptyState } from '../components/States';
import { CATEGORIES } from '../lib/constants';

export function Library() {
  const { active, loading } = useProjects();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');

  const filtered = useMemo(() => {
    return active.filter((p) => {
      const matchQ =
        !q ||
        p.title?.toLowerCase().includes(q.toLowerCase()) ||
        p.description?.toLowerCase().includes(q.toLowerCase());
      const matchC = !cat || p.category === cat;
      return matchQ && matchC;
    });
  }, [active, q, cat]);

  if (loading) return <LoadingState />;

  return (
    <div className="page library">
      <header className="page-header">
        <h1>Library</h1>
        <Button as={Link} to="/new">Add</Button>
      </header>

      <div className="filters">
        <input
          type="search"
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Nothing matches" />
      ) : (
        <div className="project-grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
