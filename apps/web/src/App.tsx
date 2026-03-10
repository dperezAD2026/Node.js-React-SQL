import { Navigate, Route, Routes } from 'react-router-dom';

import { FiltrosBar } from './components/layout/filtros';
import { Topbar } from './components/layout/topbar';
import { DashboardPage } from './pages/dashboard';
import { KanbanPage } from './pages/kanban';
import { ListaPage } from './pages/lista';

export default function App(): JSX.Element {
  return (
    <div className="appShell">
      <Topbar />
      <FiltrosBar />
      <div className="appContent">
        <Routes>
          <Route path="/" element={<KanbanPage />} />
          <Route path="/lista" element={<ListaPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
