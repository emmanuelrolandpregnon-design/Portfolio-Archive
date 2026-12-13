import { Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ProjectsProvider } from './context/ProjectsContext';
import { Ambient } from './components/Ambient';
import { BootIntro } from './components/BootIntro';
import { AppShell } from './layout/AppShell';
import { RequireAuth } from './layout/RequireAuth';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Library } from './pages/Library';
import { Archive } from './pages/Archive';
import { ProjectDetail } from './pages/ProjectDetail';
import { ProjectForm } from './pages/ProjectForm';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ProjectsProvider>
          <Ambient />
          <BootIntro />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<RequireAuth />}> 
              <Route element={<AppShell />}> 
                <Route path="/" element={<Dashboard />} />
                <Route path="/library" element={<Library />} />
                <Route path="/archive" element={<Archive />} />
                <Route path="/project/:id" element={<ProjectDetail />} />
                <Route path="/new" element={<ProjectForm />} />
                <Route path="/edit/:id" element={<ProjectForm />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ProjectsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
