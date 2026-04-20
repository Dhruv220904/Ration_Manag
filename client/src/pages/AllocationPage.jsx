import PageHeader from '../components/PageHeader';
import EmptyState from '../components/EmptyState';
import MonthPicker from '../components/MonthPicker';
import StatusBadge from '../components/StatusBadge';
import { useApp } from '../hooks/useApp';
import { formatMonthLabel, formatWeight } from '../utils/format';

export default function AllocationPage() {
  const { activeMonth, setActiveMonth, allocations, beneficiaries, createAllocation, createBulkAllocations, submitting } =
    useApp();

  const totals = allocations.reduce(
    (accumulator, allocation) => {
      accumulator.rice += allocation.riceQty;
      accumulator.wheat += allocation.wheatQty;
      accumulator.sugar += allocation.sugarQty;
      return accumulator;
    },
    { rice: 0, wheat: 0, sugar: 0 }
  );

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Entitlement Engine"
        title="Allocation Registry"
        description="Generate monthly commodity entitlement automatically from beneficiary family size and category rules."
        actions={<MonthPicker value={activeMonth} onChange={setActiveMonth} />}
      />

      <section className="summary-banner surface-card">
        <div>
          <p className="page-eyebrow">Current cycle</p>
          <h2>{formatMonthLabel(activeMonth)}</h2>
          <p className="page-description">Allocations are recalculated using the latest household records.</p>
        </div>
        <button
          className="primary-button"
          type="button"
          disabled={submitting || beneficiaries.length === 0}
          onClick={() => createBulkAllocations({ month: activeMonth })}
        >
          <span className="material-symbols-outlined">calculate</span>
          {submitting ? 'Generating...' : 'Generate for all beneficiaries'}
        </button>
      </section>

      <section className="stats-grid compact">
        <article className="surface-card mini-stat">
          <span>Rice</span>
          <strong>{formatWeight(totals.rice)}</strong>
        </article>
        <article className="surface-card mini-stat">
          <span>Wheat</span>
          <strong>{formatWeight(totals.wheat)}</strong>
        </article>
        <article className="surface-card mini-stat">
          <span>Sugar</span>
          <strong>{formatWeight(totals.sugar)}</strong>
        </article>
      </section>

      {beneficiaries.length === 0 ? (
        <EmptyState
          title="No beneficiaries available"
          description="Create beneficiaries before generating monthly allocations."
          icon="calculate"
        />
      ) : (
        <section className="allocation-grid">
          {beneficiaries.map((beneficiary) => {
            const allocation = allocations.find((item) => item.beneficiaryId === beneficiary.id);

            return (
              <article key={beneficiary.id} className="surface-card allocation-card">
                <div className="allocation-card-header">
                  <div>
                    <h3>{beneficiary.name}</h3>
                    <p>{beneficiary.category} household • {beneficiary.familySize} members</p>
                  </div>
                  <StatusBadge status={allocation ? 'healthy' : 'warning'}>
                    {allocation ? 'Generated' : 'Pending'}
                  </StatusBadge>
                </div>

                {allocation ? (
                  <div className="metric-list">
                    <div className="metric-row">
                      <span>Rice</span>
                      <strong>{formatWeight(allocation.riceQty)}</strong>
                    </div>
                    <div className="metric-row">
                      <span>Wheat</span>
                      <strong>{formatWeight(allocation.wheatQty)}</strong>
                    </div>
                    <div className="metric-row">
                      <span>Sugar</span>
                      <strong>{formatWeight(allocation.sugarQty)}</strong>
                    </div>
                  </div>
                ) : (
                  <p className="muted-text">No allocation generated yet for this month.</p>
                )}

                <div className="card-actions">
                  <button
                    className="secondary-button"
                    type="button"
                    disabled={submitting}
                    onClick={() => createAllocation({ beneficiaryId: beneficiary.id, month: activeMonth })}
                  >
                    {allocation ? 'Regenerate Allocation' : 'Generate Allocation'}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
