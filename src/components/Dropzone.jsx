import { useCallback, useState } from 'react';

/**
 * File drop / click zone for covers and attachments.
 */
export function Dropzone({
  onFiles,
  accept,
  multiple = false,
  label = 'Drop files or click to browse',
  className = '',
}) {
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      const list = Array.from(e.dataTransfer?.files || []);
      if (list.length) onFiles?.(multiple ? list : list.slice(0, 1));
    },
    [onFiles, multiple]
  );

  const handleChange = (e) => {
    const list = Array.from(e.target.files || []);
    if (list.length) onFiles?.(multiple ? list : list.slice(0, 1));
    e.target.value = '';
  };

  return (
    <label
      className={`dropzone ${dragging ? 'dropzone--active' : ''} ${className}`.trim()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input type="file" accept={accept} multiple={multiple} onChange={handleChange} hidden />
      <span className="dropzone__label">{label}</span>
    </label>
  );
}
