import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { useApp } from '../hooks/useApp';
import { formatDate, formatWeight, titleCase } from '../utils/format';

export default function DashboardPage() {
  const { dashboard } = useApp();

  if (!dashboard) {
    return null;
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Command Center"
        title="Dashboard Overview"
        description="Track beneficiary coverage, monitor stock health, and keep monthly disbursement activity visible at a glance."
      />

      <section className="stats-grid">
        <StatCard
          label="Registered Beneficiaries"
          value={dashboard.cards.totalBeneficiaries}
          icon="group"
          hint="Verified household records"
        />
        <StatCard
          label="Monthly Allocation"
          value={dashboard.cards.monthlyAllocations}
          icon="calculate"
          hint="Total entitlement for selected month"
        />
        <StatCard
          label="Monthly Distribution"
          value={dashboard.cards.monthlyDistributed}
          icon="conveyor_belt"
          hint="Stock issued so far"
        />
        <StatCard
          label="Available Stock"
          value={dashboard.cards.totalStock}
          icon="inventory_2"
          hint={`${dashboard.cards.lowStockItems} low stock alerts`}
        />
      </section>

      <section className="two-column-grid">
        <article className="surface-card panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Beneficiary Mix</p>
              <h2>Category distribution</h2>
            </div>
          </div>
          <div className="category-list">
            {dashboard.breakdown.categories.map((category) => (
              <div key={category.category} className="category-row">
                <div>
                  <strong>{category.category}</strong>
                  <span>Eligible households</span>
                </div>
                <span className="big-number">{category.count}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Monthly Commodity Norms</p>
              <h2>Allocation summary</h2>
            </div>
          </div>
          <div className="metric-list">
            {Object.entries(dashboard.breakdown.allocations).map(([item, quantity]) => (
              <div key={item} className="metric-row">
                <span>{titleCase(item)}</span>
                <strong>{formatWeight(quantity)}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="two-column-grid">
        <article className="surface-card panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Inventory Health</p>
              <h2>Current stock posture</h2>
            </div>
          </div>
          <div className="inventory-health">
            {dashboard.stock.map((entry) => (
              <div key={entry.item} className="inventory-card">
                <div className="inventory-card-header">
                  <h3>{titleCase(entry.item)}</h3>
                  <StatusBadge status={entry.status} />
                </div>
                <strong>{formatWeight(entry.quantity)}</strong>
                <p>Live stock for distribution operations.</p>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card panel">
          <div className="panel-header">
            <div>
              <p className="panel-eyebrow">Recent Activity</p>
              <h2>Distribution log</h2>
            </div>
          </div>

          {dashboard.recentDistributions.length === 0 ? (
            <EmptyState
              title="No activity yet"
              description="Distributions recorded this month will appear here."
              icon="history"
            />
          ) : (
            <div className="timeline-list">
              {dashboard.recentDistributions.map((item) => (
                <div key={item.id} className="timeline-row">
                  <div className="timeline-dot" />
                  <div>
                    <strong>{item.beneficiaryName}</strong>
                    <p>
                      {titleCase(item.item)} issued: {formatWeight(item.quantity)}
                    </p>
                  </div>
                  <div className="timeline-meta">
                    <StatusBadge status="healthy">{item.beneficiaryCategory}</StatusBadge>
                    <span>{formatDate(item.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>
    </div>
  );
}
