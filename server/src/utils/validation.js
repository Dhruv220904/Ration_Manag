import { AppError } from './errors.js';
import { CATEGORY_RULES, normalizeCategory, normalizeItem } from './allocationRules.js';
import { toIsoDate, toMonthKey } from './month.js';

const ITEMS = ['rice', 'wheat', 'sugar'];

function assert(condition, message, details) {
  if (!condition) {
    throw new AppError(400, message, details);
  }
}

export function validateBeneficiaryPayload(payload) {
  const name = String(payload?.name || '').trim();
  const aadhaar = String(payload?.aadhaar || '').replace(/\D/g, '');
  const familySize = Number(payload?.familySize);
  const category = normalizeCategory(payload?.category);

  assert(name.length >= 3, 'Beneficiary name must be at least 3 characters long.');
  assert(/^\d{12}$/.test(aadhaar), 'Aadhaar number must contain exactly 12 digits.');
  assert(Number.isInteger(familySize) && familySize > 0, 'Family size must be a positive whole number.');
  assert(Boolean(CATEGORY_RULES[category]), 'Category must be one of AAY, BPL, or APL.');

  return { name, aadhaar, familySize, category };
}

export function validateStockPayload(payload) {
  const item = normalizeItem(payload?.item);
  const quantity = Number(payload?.quantity);

  assert(ITEMS.includes(item), 'Stock item must be rice, wheat, or sugar.');
  assert(Number.isFinite(quantity) && quantity >= 0, 'Stock quantity must be a non-negative number.');

  return {
    item,
    quantity: Math.round(quantity * 10) / 10
  };
}

export function validateAllocationPayload(payload) {
  const beneficiaryId = Number(payload?.beneficiaryId);
  const month = toMonthKey(payload?.month || new Date());

  assert(Number.isInteger(beneficiaryId) && beneficiaryId > 0, 'A valid beneficiary is required.');

  return { beneficiaryId, month };
}

export function validateBulkAllocationPayload(payload) {
  return {
    month: toMonthKey(payload?.month || new Date())
  };
}

export function validateDistributionPayload(payload) {
  const beneficiaryId = Number(payload?.beneficiaryId);
  const item = normalizeItem(payload?.item);
  const quantity = Number(payload?.quantity);
  const date = toIsoDate(payload?.date || new Date());
  const month = toMonthKey(payload?.month || date);

  assert(Number.isInteger(beneficiaryId) && beneficiaryId > 0, 'A valid beneficiary is required.');
  assert(ITEMS.includes(item), 'Distributed item must be rice, wheat, or sugar.');
  assert(Number.isFinite(quantity) && quantity > 0, 'Distribution quantity must be greater than zero.');

  return {
    beneficiaryId,
    item,
    quantity: Math.round(quantity * 10) / 10,
    date,
    month
  };
}
