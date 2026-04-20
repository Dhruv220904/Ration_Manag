import {
  createAllocationsForAll,
  createOrUpdateAllocation,
  getAllocationBalance,
  listAllocations
} from '../services/allocationService.js';
import { toMonthKey } from '../utils/month.js';
import { validateAllocationPayload, validateBulkAllocationPayload } from '../utils/validation.js';

export async function getAllocations(req, res) {
  const month = toMonthKey(req.query.month || new Date());
  const allocations = await listAllocations(month);
  res.json({ data: allocations });
}

export async function postAllocation(req, res) {
  const payload = validateAllocationPayload(req.body);
  const allocation = await createOrUpdateAllocation(payload);
  res.status(201).json({ data: allocation });
}

export async function postBulkAllocations(req, res) {
  const payload = validateBulkAllocationPayload(req.body);
  const allocations = await createAllocationsForAll(payload.month);
  res.status(201).json({ data: allocations });
}

export async function getAllocationByBeneficiary(req, res) {
  const month = toMonthKey(req.query.month || new Date());
  const allocation = await getAllocationBalance(Number(req.params.beneficiaryId), month);
  res.json({ data: allocation });
}
