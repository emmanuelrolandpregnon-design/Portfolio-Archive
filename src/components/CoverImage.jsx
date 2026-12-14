import { useEffect, useState } from 'react';
import { useProjects } from '../context/ProjectsContext';

export function CoverImage({ file, src, alt = '', className = '', loading }) {
  const { downloadFile } = useProjects();
  const [objectUrl, setObjectUrl] = useState('');

  useEffect(() => {
    let active = true;
    let createdUrl = '';
    if (!file?.id) {
      setObjectUrl('');
      return undefined;
    }
    downloadFile(file)
      .then((blob) => {
        if (!active) return;
        createdUrl = URL.createObjectURL(blob);
        setObjectUrl(createdUrl);
      })
      .catch(() => {
        if (active) setObjectUrl('');
      });
    return () => {
      active = false;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [file?.id, downloadFile]);

  const imageSrc = file?.id ? objectUrl : src;
  if (!imageSrc) return null;
  return <img src={imageSrc} alt={alt} className={className} loading={loading} />;
}
