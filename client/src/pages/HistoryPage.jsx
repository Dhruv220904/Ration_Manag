import { useState } from 'react';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useApp } from '../hooks/useApp';
import { formatDate, formatWeight, titleCase } from '../utils/format';

export default function HistoryPage() {
  const { distributions } = useApp();
  const [filters, setFilters] = useState({ search: '', item: 'ALL' });

  const filteredRows = distributions.filter((distribution) => {
    const matchesSearch =
      distribution.beneficiaryName.toLowerCase().includes(filters.search.toLowerCase()) ||
      distribution.beneficiaryAadhaar.includes(filters.search);
    const matchesItem = filters.item === 'ALL' || distribution.item === filters.item;

    return matchesSearch && matchesItem;
  });

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Audit Trail"
        title="Transaction History"
        description="Review issued commodities by beneficiary, date, and commodity for transparent monthly reconciliation."
      />

      <section className="surface-card panel filter-bar">
        <input
          className="search-input"
          type="search"
          placeholder="Search by beneficiary name or Aadhaar"
          value={filters.search}
          onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
        />
        <select
          className="select-input"
          value={filters.item}
          onChange={(event) => setFilters((current) => ({ ...current, item: event.target.value }))}
        >
          <option value="ALL">All commodities</option>
          <option value="rice">Rice</option>
          <option value="wheat">Wheat</option>
          <option value="sugar">Sugar</option>
        </select>
      </section>

      {filteredRows.length === 0 ? (
        <EmptyState
          title="No transactions found"
          description="Once commodities are issued, every transaction will appear here."
          icon="history"
        />
      ) : (
        <section className="surface-card panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Distribution Ledger</p>
              <h2>Recorded entries</h2>
            </div>
          </div>
          <div className="data-table">
            <div className="table-head history">
              <span>Beneficiary</span>
              <span>Commodity</span>
              <span>Quantity</span>
              <span>Date</span>
              <span>Category</span>
            </div>
            {filteredRows.map((row) => (
              <div key={row.id} className="table-row history">
                <span>
                  <strong>{row.beneficiaryName}</strong>
                  <small>{row.beneficiaryAadhaar}</small>
                </span>
                <span>{titleCase(row.item)}</span>
                <span>{formatWeight(row.quantity)}</span>
                <span>{formatDate(row.date)}</span>
                <span>
                  <StatusBadge status="healthy">{row.beneficiaryCategory}</StatusBadge>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
