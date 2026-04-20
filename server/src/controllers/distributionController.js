import { createDistribution, listDistributions } from '../services/distributionService.js';
import { toMonthKey } from '../utils/month.js';
import { validateDistributionPayload } from '../utils/validation.js';

export async function getDistributions(req, res) {
  const month = toMonthKey(req.query.month || new Date());
  const distributions = await listDistributions({
    month,
    search: req.query.search || '',
    item: req.query.item || ''
  });

  res.json({ data: distributions });
}

export async function postDistribution(req, res) {
  const payload = validateDistributionPayload(req.body);
  const distribution = await createDistribution(payload);
  res.status(201).json({ data: distribution });
}
