import { useCallback, useState } from 'react';

export function Dropzone({ onFiles, accept, multiple = false, label = 'Drop files or click' }) {
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files || []);
    if (files.length) onFiles?.(multiple ? files : files.slice(0, 1));
  }, [onFiles, multiple]);

  const handleChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length) onFiles?.(multiple ? files : files.slice(0, 1));
  };

  return (
    <label
      className={`dropzone ${dragging ? 'dropzone--active' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input type="file" accept={accept} multiple={multiple} onChange={handleChange} hidden />
      <span>{label}</span>
    </label>
  );
}
