import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProjects } from '../context/ProjectsContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/Button';
import { Dropzone } from '../components/Dropzone';
import { LoadingState } from '../components/States';
import { CoverImage } from '../components/CoverImage';
import { CATEGORIES, STATUSES } from '../lib/constants';
import { validateProject } from '../lib/validation';

export function ProjectForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { projects, saveProject, uploadFile, deleteFile, loading } = useProjects();
  const toast = useToast();
  const navigate = useNavigate();
  const existing = isEdit ? projects.find((p) => p.id === id) : null;

  const [form, setForm] = useState({
    title: '', description: '', category: '', status: 'draft', link: '',
    coverUrl: '', coverFile: null, attachments: [],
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
        coverFile: existing.coverFile || null,
        attachments: existing.attachments || [],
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
      const uploaded = await uploadFile(file, 'covers', setProgress);
      if (form.coverFile?.id) await deleteFile(form.coverFile);
      setForm((f) => ({ ...f, coverFile: uploaded, coverUrl: '' }));
      toast.success('Cover uploaded');
    } catch (e) {
      toast.error(e.message || 'Upload failed');
    } finally {
      setBusy(false);
      setProgress(0);
    }
  };

  const onAttachments = async (files) => {
    if (!files.length) return;
    setBusy(true);
    try {
      const uploaded = [];
      for (const file of files) uploaded.push(await uploadFile(file, 'attachments'));
      setForm((f) => ({ ...f, attachments: [...(f.attachments || []), ...uploaded] }));
      toast.success(`${uploaded.length} file(s) stored`);
    } catch (e) {
      toast.error(e.message || 'Attachment upload failed');
    } finally {
      setBusy(false);
    }
  };

  const removeAttachment = async (file) => {
    try {
      await deleteFile(file);
      setForm((f) => ({ ...f, attachments: (f.attachments || []).filter((item) => item.id !== file.id && item.path !== file.path) }));
    } catch (e) {
      toast.error(e.message || 'Could not remove file');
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
      <header className="page-header"><h1>{isEdit ? 'Edit project' : 'New project'}</h1></header>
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
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Status
          <select value={form.status} onChange={set('status')}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label>
          External link
          <input type="url" value={form.link} onChange={set('link')} placeholder="https://" />
        </label>
        <div>
          <p>Cover</p>
          {(form.coverFile?.id || form.coverUrl) && <CoverImage file={form.coverFile} src={form.coverUrl} alt="" className="form-cover-preview" />}
          <Dropzone onFiles={onCover} accept="image/*" label="Upload cover image (up to 20 MB)" />
          {progress > 0 && progress < 1 && <div className="progress"><div style={{ width: `${progress * 100}%` }} /></div>}
        </div>
        <div>
          <p>Portfolio files</p>
          <Dropzone onFiles={onAttachments} accept="*/*" multiple label="Add PDFs, images, documents or other files (up to 20 MB each)" />
          {(form.attachments || []).length > 0 && (
            <ul className="attachment-list">
              {form.attachments.map((file) => (
                <li key={file.id || file.path || file.url}>
                  <span>{file.name || 'Portfolio file'}</span>
                  <button type="button" disabled={busy} onClick={() => removeAttachment(file)}>Remove</button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="form-actions">
          <Button type="submit" disabled={busy}>{busy ? 'Saving…' : isEdit ? 'Save changes' : 'Create project'}</Button>
        </div>
      </form>
    </div>
  );
}
