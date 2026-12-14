import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useProjects } from '../context/ProjectsContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { StatusPill } from '../components/StatusPill';
import { LoadingState } from '../components/States';
import { CoverImage } from '../components/CoverImage';
import { formatDate } from '../lib/utils';

export function ProjectDetail() {
  const { id } = useParams();
  const { projects, saveProject, removeProject, downloadFile, loading } = useProjects();
  const toast = useToast();
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [downloading, setDownloading] = useState('');

  const project = projects.find((p) => p.id === id);
  if (loading) return <LoadingState />;
  if (!project) {
    return <div className="page"><p>Project not found.</p><Button as={Link} to="/library">Back to library</Button></div>;
  }

  const toggleArchive = async () => {
    const next = project.status === 'archived' ? 'active' : 'archived';
    await saveProject({ ...project, status: next }, project.id);
    toast.success(next === 'archived' ? 'Archived' : 'Restored');
  };

  const handleDelete = async () => {
    await removeProject(project.id);
    toast.success('Deleted');
    navigate('/library');
  };

  const handleDownload = async (file) => {
    setDownloading(file.id || file.name);
    try {
      const blob = await downloadFile(file);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = file.name || 'portfolio-file';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      toast.error(error.message || 'Download failed');
    } finally {
      setDownloading('');
    }
  };

  return (
    <div className="page project-detail">
      <header className="page-header">
        <div><h1>{project.title}</h1><StatusPill status={project.status} /></div>
        <div className="actions">
          <Button as={Link} to={`/edit/${project.id}`} variant="ghost">Edit</Button>
          <Button variant="ghost" onClick={toggleArchive}>{project.status === 'archived' ? 'Restore' : 'Archive'}</Button>
          <Button variant="danger" onClick={() => setConfirmDelete(true)}>Delete</Button>
        </div>
      </header>

      {(project.coverFile?.id || project.coverUrl) && <CoverImage file={project.coverFile} src={project.coverUrl} alt="" className="project-detail__cover" />}
      {project.description && <p className="project-detail__desc">{project.description}</p>}

      {(project.attachments || []).length > 0 && (
        <section className="project-attachments">
          <h2>Portfolio files</h2>
          <ul className="attachment-list">
            {project.attachments.map((file) => (
              <li key={file.id || file.path || file.url}>
                <span>{file.name || 'Portfolio file'}</span>
                {file.size ? <span className="muted"> · {(file.size / (1024 * 1024)).toFixed(2)} MB</span> : null}
                <button type="button" disabled={downloading === (file.id || file.name)} onClick={() => handleDownload(file)}>
                  {downloading === (file.id || file.name) ? 'Preparing…' : 'Download'}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <dl className="meta">
        {project.category && <><dt>Category</dt><dd>{project.category}</dd></>}
        {project.link && <><dt>Link</dt><dd><a href={project.link} target="_blank" rel="noreferrer">{project.link}</a></dd></>}
        <dt>Updated</dt><dd>{formatDate(project.updatedAt)}</dd>
      </dl>

      <ConfirmDialog open={confirmDelete} title="Delete permanently?" message="This cannot be undone." confirmLabel="Delete" danger onCancel={() => setConfirmDelete(false)} onConfirm={handleDelete} />
    </div>
  );
}
