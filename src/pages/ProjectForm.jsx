import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/Button';
import { Dropzone } from '../components/Dropzone';
import { LoadingState } from '../components/States';
import { CATEGORIES, STATUSES } from '../lib/constants';
import { validateProject } from '../lib/validation';

export function ProjectForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { projects, saveProject, uploadFile, loading } = useProjects();
  const toast = useToast();
  const navigate = useNavigate();

  const existing = isEdit ? projects.find((p) => p.id === id) : null;

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    status: 'draft',
    link: '',
    coverUrl: '',
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (existing) {
      setForm({
        title: existing.title || '',
        description: existing.description || '',
        category: existing.category || '',
        status: existing.status || 'draft',
        link: existing.link || '',
        coverUrl: existing.coverUrl || '',
      });
    }
  }, [existing]);

  if (loading && isEdit) return <LoadingState />;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onCover = async (files) => {
    const file = files[0];
    if (!file) return;
    setBusy(true);
    try {
      const url = await uploadFile(file, `covers/${Date.now()}_${file.name}`, setProgress);
      setForm((f) => ({ ...f, coverUrl: url }));
      toast.success('Cover uploaded');
    } catch (e) {
      toast.error(e.message || 'Upload failed');
    } finally {
      setBusy(false);
      setProgress(0);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validateProject(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      const newId = await saveProject(form, id);
      toast.success(isEdit ? 'Saved' : 'Created');
      navigate(`/project/${newId || id}`);
    } catch (err) {
      toast.error(err.message || 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page project-form">
      <header className="page-header">
        <h1>{isEdit ? 'Edit project' : 'New project'}</h1>
      </header>

      <form onSubmit={onSubmit} className="form glass">
        <label>
          Title
          <input value={form.title} onChange={set('title')} required />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </label>

        <label>
          Description
          <textarea value={form.description} onChange={set('description')} rows={5} />
        </label>

        <label>
          Category
          <select value={form.category} onChange={set('category')}>
            <option value="">—</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select value={form.status} onChange={set('status')}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <label>
          External link
          <input type="url" value={form.link} onChange={set('link')} placeholder="https://" />
        </label>

        <div>
          <p>Cover</p>
          {form.coverUrl && <img src={form.coverUrl} alt="" className="form-cover-preview" />}
          <Dropzone onFiles={onCover} accept="image/*" label="Upload cover image" />
          {progress > 0 && progress < 1 && (
            <div className="progress"><div style={{ width: `${progress * 100}%` }} /></div>
          )}
        </div>

        <div className="form-actions">
          <Button type="submit" disabled={busy}>
            {busy ? 'Saving…' : isEdit ? 'Save changes' : 'Create project'}
          </Button>
        </div>
      </form>
    </div>
  );
}
