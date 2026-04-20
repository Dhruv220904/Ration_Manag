import { CATEGORY_OPTIONS, STOCK_ITEMS } from './constants';

export function validateBeneficiaryForm(values) {
  const errors = {};

  if (!values.name?.trim() || values.name.trim().length < 3) {
    errors.name = 'Enter a valid beneficiary name.';
  }

  const aadhaar = String(values.aadhaar || '').replace(/\D/g, '');
  if (!/^\d{12}$/.test(aadhaar)) {
    errors.aadhaar = 'Aadhaar must contain exactly 12 digits.';
  }

  const familySize = Number(values.familySize);
  if (!Number.isInteger(familySize) || familySize < 1) {
    errors.familySize = 'Family size must be a positive whole number.';
  }

  if (!CATEGORY_OPTIONS.includes(values.category)) {
    errors.category = 'Choose a valid category.';
  }

  return errors;
}

export function validateStockForm(values) {
  const errors = {};

  if (!STOCK_ITEMS.includes(values.item)) {
    errors.item = 'Choose a valid stock item.';
  }

  if (Number(values.quantity) < 0 || Number.isNaN(Number(values.quantity))) {
    errors.quantity = 'Quantity must be zero or greater.';
  }

  return errors;
}

export function validateDistributionForm(values, selectedAllocation) {
  const errors = {};

  if (!values.beneficiaryId) {
    errors.beneficiaryId = 'Select a beneficiary first.';
  }

  if (!STOCK_ITEMS.includes(values.item)) {
    errors.item = 'Choose a valid commodity.';
  }

  const quantity = Number(values.quantity);
  if (!(quantity > 0)) {
    errors.quantity = 'Quantity must be greater than zero.';
  }

  if (!values.date) {
    errors.date = 'Choose a distribution date.';
  }

  if (selectedAllocation) {
    const remaining = Number(selectedAllocation.remaining?.[values.item] || 0);
    if (quantity > remaining) {
      errors.quantity = `Only ${remaining} kg remaining for this item this month.`;
    }
  }

  return errors;
}
