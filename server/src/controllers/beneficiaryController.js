import {
  createBeneficiary,
  deleteBeneficiary,
  getBeneficiaryById,
  listBeneficiaries,
  updateBeneficiary
} from '../services/beneficiaryService.js';
import { validateBeneficiaryPayload } from '../utils/validation.js';

export async function getBeneficiaries(req, res) {
  const beneficiaries = await listBeneficiaries({
    search: req.query.search || '',
    category: req.query.category || ''
  });

  res.json({ data: beneficiaries });
}

export async function getBeneficiary(req, res) {
  const beneficiary = await getBeneficiaryById(Number(req.params.id));
  res.json({ data: beneficiary });
}

export async function postBeneficiary(req, res) {
  const payload = validateBeneficiaryPayload(req.body);
  const beneficiary = await createBeneficiary(payload);
  res.status(201).json({ data: beneficiary });
}

export async function putBeneficiary(req, res) {
  const payload = validateBeneficiaryPayload(req.body);
  const beneficiary = await updateBeneficiary(Number(req.params.id), payload);
  res.json({ data: beneficiary });
}

export async function removeBeneficiary(req, res) {
  await deleteBeneficiary(Number(req.params.id));
  res.status(204).send();
}
