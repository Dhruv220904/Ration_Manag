import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './layout/AppShell';
import DashboardPage from './pages/DashboardPage';
import BeneficiariesPage from './pages/BeneficiariesPage';
import AllocationPage from './pages/AllocationPage';
import DistributionPage from './pages/DistributionPage';
import InventoryPage from './pages/InventoryPage';
import HistoryPage from './pages/HistoryPage';

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/beneficiaries" element={<BeneficiariesPage />} />
        <Route path="/allocation" element={<AllocationPage />} />
        <Route path="/distribution" element={<DistributionPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </AppShell>
  );
}
