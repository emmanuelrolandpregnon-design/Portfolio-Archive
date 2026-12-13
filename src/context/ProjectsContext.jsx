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
  onSnapshot,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref as storageRef,
  uploadBytesResumable,
} from 'firebase/storage';
import { db, storage, configured } from '../lib/firebase';
import { useAuth } from './AuthContext';

const ProjectsContext = createContext(null);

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

  const removeProject = useCallback(async (id) => {
    if (!db) return;
    await deleteDoc(doc(db, 'projects', id));
  }, []);

  const uploadFile = useCallback(async (file, path, onProgress) => {
    if (!storage) throw new Error('Storage not ready');
    const ref = storageRef(storage, path);
    const task = uploadBytesResumable(ref, file);
    return new Promise((resolve, reject) => {
      task.on(
        'state_changed',
        (s) => onProgress?.(s.bytesTransferred / s.totalBytes),
        reject,
        async () => resolve(await getDownloadURL(task.snapshot.ref))
      );
    });
  }, []);

  const value = useMemo(
    () => ({
      projects,
      loading,
      saveProject,
      removeProject,
      uploadFile,
      active: projects.filter((p) => p.status !== 'archived'),
      archived: projects.filter((p) => p.status === 'archived'),
    }),
    [projects, loading, saveProject, removeProject, uploadFile]
  );

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider');
  return ctx;
}
