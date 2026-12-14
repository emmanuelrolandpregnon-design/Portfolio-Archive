import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { db, configured } from '../lib/firebase';
import { useAuth } from './AuthContext';

const ProjectsContext = createContext(null);
const CHUNK_BYTES = 450 * 1024;

function bytesToBase64(bytes) {
  let binary = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    binary += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  return btoa(binary);
}

function base64ToBytes(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function ProjectsProvider({ children }) {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!configured || !db || !user) {
      setProjects([]);
      setLoading(false);
      return;
    }
    const col = collection(db, 'projects');
    const unsub = onSnapshot(
      col,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        setProjects(list);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsub;
  }, [user]);

  const saveProject = useCallback(async (data, id) => {
    if (!db) throw new Error('Firestore not ready');
    const ref = id ? doc(db, 'projects', id) : doc(collection(db, 'projects'));
    const payload = {
      ...data,
      updatedAt: Date.now(),
      createdAt: data.createdAt || Date.now(),
    };
    await setDoc(ref, payload, { merge: true });
    return ref.id;
  }, []);

  const uploadFile = useCallback(async (file, _path, onProgress) => {
    if (!db) throw new Error('Firestore not ready');
    if (file.size > 20 * 1024 * 1024) {
      throw new Error('Each file must be 20 MB or smaller.');
    }

    const fileRef = doc(collection(db, 'files'));
    const chunksRef = collection(db, 'files', fileRef.id, 'chunks');
    const chunkCount = Math.ceil(file.size / CHUNK_BYTES);
    const metadata = {
      id: fileRef.id,
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
      chunkCount,
      createdAt: Date.now(),
      storage: 'firestore',
    };

    try {
      await setDoc(fileRef, metadata);
      for (let index = 0; index < chunkCount; index += 1) {
        const start = index * CHUNK_BYTES;
        const bytes = new Uint8Array(await file.slice(start, start + CHUNK_BYTES).arrayBuffer());
        await setDoc(doc(chunksRef, String(index).padStart(5, '0')), {
          index,
          data: bytesToBase64(bytes),
        });
        onProgress?.((index + 1) / chunkCount);
      }
      return metadata;
    } catch (error) {
      const saved = await getDocs(chunksRef).catch(() => null);
      if (saved) await Promise.all(saved.docs.map((item) => deleteDoc(item.ref)));
      await deleteDoc(fileRef).catch(() => {});
      throw error;
    }
  }, []);

  const downloadFile = useCallback(async (file) => {
    if (file?.url && !file.id) {
      const response = await fetch(file.url);
      if (!response.ok) throw new Error('Could not download this file.');
      return response.blob();
    }
    if (!db || !file?.id) throw new Error('File reference is missing.');
    const chunks = await getDocs(
      query(collection(db, 'files', file.id, 'chunks'), orderBy('index'))
    );
    if (chunks.empty) throw new Error('No stored data was found for this file.');
    const parts = chunks.docs.map((item) => base64ToBytes(item.data().data));
    return new Blob(parts, { type: file.type || 'application/octet-stream' });
  }, []);

  const deleteFile = useCallback(async (file) => {
    if (!db || !file?.id) return;
    const chunks = await getDocs(collection(db, 'files', file.id, 'chunks'));
    await Promise.all(chunks.docs.map((item) => deleteDoc(item.ref)));
    await deleteDoc(doc(db, 'files', file.id));
  }, []);

  const removeProject = useCallback(async (id) => {
    if (!db) return;
    const project = projects.find((item) => item.id === id);
    const files = [
      project?.coverFile,
      ...(project?.attachments || []),
    ].filter((file) => file?.id);
    await Promise.all(files.map((file) => deleteFile(file)));
    await deleteDoc(doc(db, 'projects', id));
  }, [projects, deleteFile]);

  const value = useMemo(
    () => ({
      projects,
      loading,
      saveProject,
      removeProject,
      uploadFile,
      downloadFile,
      deleteFile,
      active: projects.filter((p) => p.status !== 'archived'),
      archived: projects.filter((p) => p.status === 'archived'),
    }),
    [projects, loading, saveProject, removeProject, uploadFile, downloadFile, deleteFile]
  );

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider');
  return ctx;
}
