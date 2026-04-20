import { createContext, useContext, useEffect, useState } from 'react';
import { rationApi } from '../api/rationApi';
import { getCurrentMonth } from '../utils/format';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [activeMonth, setActiveMonth] = useState(getCurrentMonth());
  const [dashboard, setDashboard] = useState(null);
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [stock, setStock] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [distributions, setDistributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  async function loadAppData(month = activeMonth) {
    setLoading(true);

    try {
      const [dashboardData, beneficiaryData, stockData, allocationData, distributionData] =
        await Promise.all([
          rationApi.getDashboard(month),
          rationApi.getBeneficiaries(),
          rationApi.getStock(),
          rationApi.getAllocations(month),
          rationApi.getDistributions(month)
        ]);

      setDashboard(dashboardData);
      setBeneficiaries(beneficiaryData);
      setStock(stockData);
      setAllocations(allocationData);
      setDistributions(distributionData);
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.message
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppData(activeMonth);
  }, [activeMonth]);

  useEffect(() => {
    if (!notification) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setNotification(null), 4500);
    return () => window.clearTimeout(timeout);
  }, [notification]);

  async function runMutation(action, successMessage) {
    setSubmitting(true);

    try {
      await action();
      await loadAppData(activeMonth);
      setNotification({
        type: 'success',
        message: successMessage
      });
    } catch (error) {
      setNotification({
        type: 'error',
        message: error.message
      });
      throw error;
    } finally {
      setSubmitting(false);
    }
  }

  const value = {
    activeMonth,
    setActiveMonth,
    dashboard,
    beneficiaries,
    stock,
    allocations,
    distributions,
    loading,
    submitting,
    notification,
    clearNotification: () => setNotification(null),
    refresh: () => loadAppData(activeMonth),
    createBeneficiary: (payload) =>
      runMutation(() => rationApi.createBeneficiary(payload), 'Beneficiary created successfully.'),
    updateBeneficiary: (id, payload) =>
      runMutation(() => rationApi.updateBeneficiary(id, payload), 'Beneficiary updated successfully.'),
    deleteBeneficiary: (id) =>
      runMutation(() => rationApi.deleteBeneficiary(id), 'Beneficiary removed successfully.'),
    createStock: (payload) =>
      runMutation(() => rationApi.createStock(payload), 'Stock entry created successfully.'),
    updateStock: (id, payload) =>
      runMutation(() => rationApi.updateStock(id, payload), 'Stock updated successfully.'),
    deleteStock: (id) =>
      runMutation(() => rationApi.deleteStock(id), 'Stock entry removed successfully.'),
    createAllocation: (payload) =>
      runMutation(() => rationApi.createAllocation(payload), 'Allocation generated successfully.'),
    createBulkAllocations: (payload) =>
      runMutation(
        () => rationApi.createBulkAllocations(payload),
        'Allocations generated for all beneficiaries.'
      ),
    createDistribution: (payload) =>
      runMutation(
        () => rationApi.createDistribution(payload),
        'Distribution recorded and stock updated.'
      )
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider.');
  }

  return context;
}
