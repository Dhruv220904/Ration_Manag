import { useEffect, useState } from 'react';
import EmptyState from '../components/EmptyState';
import { FormField } from '../components/FormField';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useApp } from '../hooks/useApp';
import { STOCK_ITEMS } from '../utils/constants';
import { getToday, titleCase, formatWeight } from '../utils/format';
import { validateDistributionForm } from '../utils/validators';

export default function DistributionPage() {
  const { activeMonth, allocations, stock, createDistribution, submitting } = useApp();
  const [form, setForm] = useState({
    beneficiaryId: '',
    item: 'rice',
    quantity: '',
    date: getToday()
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm((current) => ({
      ...current,
      date: getToday()
    }));
  }, [activeMonth]);

  const selectedAllocation = allocations.find(
    (allocation) => allocation.beneficiaryId === Number(form.beneficiaryId)
  );

  const selectedStock = stock.find((entry) => entry.item === form.item);

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateDistributionForm(form, selectedAllocation);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    await createDistribution({
      beneficiaryId: Number(form.beneficiaryId),
      item: form.item,
      quantity: Number(form.quantity),
      date: form.date,
      month: activeMonth
    });

    setForm((current) => ({ ...current, quantity: '' }));
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Issue Counter"
        title="Distribution Console"
        description="Record monthly commodity issuance, validate balance eligibility, and automatically deduct from live stock."
      />

      <div className="distribution-layout">
        <section className="surface-card panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Record Distribution</p>
              <h2>Issue commodity</h2>
            </div>
            <StatusBadge status="healthy">Month {activeMonth}</StatusBadge>
          </div>

          <form className="distribution-form" onSubmit={handleSubmit}>
            <FormField label="Beneficiary" error={errors.beneficiaryId}>
              <select
                className="select-input"
                value={form.beneficiaryId}
                onChange={(event) => setForm((current) => ({ ...current, beneficiaryId: event.target.value }))}
              >
                <option value="">Select beneficiary</option>
                {allocations.map((allocation) => (
                  <option key={allocation.id} value={allocation.beneficiaryId}>
                    {allocation.beneficiaryName} ({allocation.beneficiaryCategory})
                  </option>
                ))}
              </select>
            </FormField>

            <div className="form-grid">
              <FormField label="Commodity" error={errors.item}>
                <select
                  className="select-input"
                  value={form.item}
                  onChange={(event) => setForm((current) => ({ ...current, item: event.target.value }))}
                >
                  {STOCK_ITEMS.map((item) => (
                    <option key={item} value={item}>
                      {titleCase(item)}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Date" error={errors.date}>
                <input
                  className="text-input"
                  type="date"
                  value={form.date}
                  onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
                />
              </FormField>
            </div>

            <FormField label="Quantity (kg)" error={errors.quantity}>
              <input
                className="text-input"
                type="number"
                min="0"
                step="0.1"
                value={form.quantity}
                onChange={(event) => setForm((current) => ({ ...current, quantity: event.target.value }))}
              />
            </FormField>

            <div className="card-actions">
              <button className="secondary-button" type="button" onClick={() => setForm((current) => ({ ...current, quantity: '' }))}>
                Clear quantity
              </button>
              <button className="primary-button" type="submit" disabled={submitting}>
                {submitting ? 'Recording...' : 'Record Distribution'}
              </button>
            </div>
          </form>
        </section>

        <section className="surface-card panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Eligibility Snapshot</p>
              <h2>Balance check</h2>
            </div>
          </div>

          {!selectedAllocation ? (
            <EmptyState
              title="Choose a beneficiary"
              description="Once a beneficiary is selected, the remaining entitlement and stock context will appear here."
              icon="id_card"
            />
          ) : (
            <div className="metric-list">
              <div className="metric-row">
                <span>Rice remaining</span>
                <strong>{formatWeight(selectedAllocation.remaining.rice)}</strong>
              </div>
              <div className="metric-row">
                <span>Wheat remaining</span>
                <strong>{formatWeight(selectedAllocation.remaining.wheat)}</strong>
              </div>
              <div className="metric-row">
                <span>Sugar remaining</span>
                <strong>{formatWeight(selectedAllocation.remaining.sugar)}</strong>
              </div>
              <div className="metric-row highlight">
                <span>Live {titleCase(form.item)} stock</span>
                <strong>{formatWeight(selectedStock?.quantity || 0)}</strong>
              </div>
            </div>
          )}
        </section>
      </div>

      <section className="surface-card panel">
        <div className="panel-header">
          <div>
            <p className="panel-eyebrow">Generated Allocations</p>
            <h2>Eligible households this month</h2>
          </div>
        </div>
        {allocations.length === 0 ? (
          <EmptyState
            title="No allocations available"
            description="Generate monthly allocations first to enable distribution."
            icon="calculate"
          />
        ) : (
          <div className="data-table">
            <div className="table-head">
              <span>Beneficiary</span>
              <span>Rice</span>
              <span>Wheat</span>
              <span>Sugar</span>
            </div>
            {allocations.map((allocation) => (
              <div key={allocation.id} className="table-row">
                <span>{allocation.beneficiaryName}</span>
                <span>{formatWeight(allocation.remaining.rice)}</span>
                <span>{formatWeight(allocation.remaining.wheat)}</span>
                <span>{formatWeight(allocation.remaining.sugar)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
