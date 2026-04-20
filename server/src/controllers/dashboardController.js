import { getDashboardStats } from '../services/dashboardService.js';
import { toMonthKey } from '../utils/month.js';

export async function getStats(req, res) {
  const month = toMonthKey(req.query.month || new Date());
  const stats = await getDashboardStats(month);
  res.json({ data: stats });
}
