import { useState } from 'react';
import EmptyState from '../components/EmptyState';
import { FormField } from '../components/FormField';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useApp } from '../hooks/useApp';
import { CATEGORY_OPTIONS } from '../utils/constants';
import { initials } from '../utils/format';
import { validateBeneficiaryForm } from '../utils/validators';

const emptyForm = {
  name: '',
  aadhaar: '',
  familySize: 1,
  category: 'BPL'
};

export default function BeneficiariesPage() {
  const { beneficiaries, createBeneficiary, updateBeneficiary, deleteBeneficiary, submitting } = useApp();
  const [filters, setFilters] = useState({ search: '', category: 'ALL' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBeneficiary, setEditingBeneficiary] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const filteredBeneficiaries = beneficiaries.filter((beneficiary) => {
    const matchesSearch =
      beneficiary.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      beneficiary.aadhaar.includes(filters.search);
    const matchesCategory = filters.category === 'ALL' || beneficiary.category === filters.category;

    return matchesSearch && matchesCategory;
  });

  function openCreateModal() {
    setEditingBeneficiary(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  }

  function openEditModal(beneficiary) {
    setEditingBeneficiary(beneficiary);
    setForm({
      name: beneficiary.name,
      aadhaar: beneficiary.aadhaar,
      familySize: beneficiary.familySize,
      category: beneficiary.category
    });
    setErrors({});
    setModalOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateBeneficiaryForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      ...form,
      aadhaar: String(form.aadhaar).replace(/\D/g, ''),
      familySize: Number(form.familySize)
    };

    if (editingBeneficiary) {
      await updateBeneficiary(editingBeneficiary.id, payload);
    } else {
      await createBeneficiary(payload);
    }

    setModalOpen(false);
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Registry"
        title="Beneficiary Management"
        description="Register eligible households, maintain Aadhaar-linked records, and keep family category details current."
        actions={
          <button className="primary-button" type="button" onClick={openCreateModal}>
            <span className="material-symbols-outlined">add</span>
            Add Beneficiary
          </button>
        }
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
          value={filters.category}
          onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}
        >
          <option value="ALL">All categories</option>
          {CATEGORY_OPTIONS.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </section>

      {filteredBeneficiaries.length === 0 ? (
        <EmptyState
          title="No beneficiaries match the current filters"
          description="Add a beneficiary or adjust the search criteria to continue."
          icon="group"
        />
      ) : (
        <section className="beneficiary-grid">
          {filteredBeneficiaries.map((beneficiary) => (
            <article key={beneficiary.id} className="surface-card beneficiary-card">
              <div className="beneficiary-avatar">{initials(beneficiary.name)}</div>
              <div className="beneficiary-content">
                <div className="beneficiary-header">
                  <div>
                    <h3>{beneficiary.name}</h3>
                    <p>Aadhaar: {beneficiary.aadhaar}</p>
                  </div>
                  <StatusBadge status="healthy">{beneficiary.category}</StatusBadge>
                </div>
                <div className="beneficiary-meta">
                  <span>{beneficiary.familySize} family members</span>
                  <span>Beneficiary ID #{beneficiary.id}</span>
                </div>
                <div className="card-actions">
                  <button className="secondary-button" type="button" onClick={() => openEditModal(beneficiary)}>
                    Edit
                  </button>
                  <button className="ghost-button danger-text" type="button" onClick={() => deleteBeneficiary(beneficiary.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      <Modal
        open={modalOpen}
        title={editingBeneficiary ? 'Edit beneficiary' : 'Add beneficiary'}
        onClose={() => setModalOpen(false)}
      >
        <form className="modal-form" onSubmit={handleSubmit}>
          <FormField label="Head of family name" error={errors.name}>
            <input
              className="text-input"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
          </FormField>

          <FormField label="Aadhaar number" error={errors.aadhaar}>
            <input
              className="text-input"
              inputMode="numeric"
              maxLength={12}
              value={form.aadhaar}
              onChange={(event) => setForm((current) => ({ ...current, aadhaar: event.target.value }))}
            />
          </FormField>

          <FormField label="Family size" error={errors.familySize}>
            <input
              className="text-input"
              type="number"
              min="1"
              value={form.familySize}
              onChange={(event) => setForm((current) => ({ ...current, familySize: event.target.value }))}
            />
          </FormField>

          <FormField label="Category" error={errors.category}>
            <select
              className="select-input"
              value={form.category}
              onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
            >
              {CATEGORY_OPTIONS.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </FormField>

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button className="primary-button" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : editingBeneficiary ? 'Update Beneficiary' : 'Create Beneficiary'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
