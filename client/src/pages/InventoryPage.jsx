import { useState } from 'react';
import EmptyState from '../components/EmptyState';
import { FormField } from '../components/FormField';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useApp } from '../hooks/useApp';
import { STOCK_ITEMS } from '../utils/constants';
import { formatWeight, titleCase } from '../utils/format';
import { validateStockForm } from '../utils/validators';

const defaultStockForm = {
  item: 'rice',
  quantity: 0
};

export default function InventoryPage() {
  const { stock, createStock, updateStock, deleteStock, submitting } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStock, setEditingStock] = useState(null);
  const [form, setForm] = useState(defaultStockForm);
  const [errors, setErrors] = useState({});

  function openCreate() {
    setEditingStock(null);
    setForm(defaultStockForm);
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditingStock(item);
    setForm({
      item: item.item,
      quantity: item.quantity
    });
    setErrors({});
    setModalOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateStockForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      item: form.item,
      quantity: Number(form.quantity)
    };

    if (editingStock) {
      await updateStock(editingStock.id, payload);
    } else {
      await createStock(payload);
    }

    setModalOpen(false);
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Warehouse"
        title="Inventory Status"
        description="Maintain accurate stock counts, flag shortages early, and keep every commodity ready for issue."
        actions={
          <button className="primary-button" type="button" onClick={openCreate}>
            <span className="material-symbols-outlined">add_box</span>
            Add Stock Entry
          </button>
        }
      />

      {stock.length === 0 ? (
        <EmptyState
          title="No stock entries available"
          description="Create a commodity record to begin monitoring stock health."
          icon="inventory_2"
        />
      ) : (
        <>
          <section className="inventory-health">
            {stock.map((item) => (
              <article key={item.id} className="surface-card inventory-card">
                <div className="inventory-card-header">
                  <div>
                    <p className="panel-eyebrow">{titleCase(item.item)}</p>
                    <h3>{formatWeight(item.quantity)}</h3>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
                <p>Available for immediate ration issue operations.</p>
                <div className="card-actions">
                  <button className="secondary-button" type="button" onClick={() => openEdit(item)}>
                    Update
                  </button>
                  <button className="ghost-button danger-text" type="button" onClick={() => deleteStock(item.id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </section>

          <section className="surface-card panel">
            <div className="panel-header">
              <div>
                <p className="panel-eyebrow">Stock Table</p>
                <h2>Operational inventory list</h2>
              </div>
            </div>
            <div className="data-table">
              <div className="table-head">
                <span>Commodity</span>
                <span>Quantity</span>
                <span>Status</span>
              </div>
              {stock.map((item) => (
                <div key={item.id} className="table-row">
                  <span>{titleCase(item.item)}</span>
                  <span>{formatWeight(item.quantity)}</span>
                  <span>
                    <StatusBadge status={item.status} />
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <Modal open={modalOpen} title={editingStock ? 'Update stock' : 'Add stock entry'} onClose={() => setModalOpen(false)}>
        <form className="modal-form" onSubmit={handleSubmit}>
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

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button className="primary-button" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : editingStock ? 'Update Stock' : 'Create Stock'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
