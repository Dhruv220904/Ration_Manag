import { getDb } from '../config/db.js';
import { getStockStatus } from '../utils/allocationRules.js';

export async function getDashboardStats(month) {
  const db = await getDb();

  const [beneficiaryCounts, categoryBreakdown, stockRows, allocationTotals, distributionTotals, recentDistributions] =
    await Promise.all([
      db.get('SELECT COUNT(*) AS total FROM beneficiaries'),
      db.all(
        `
          SELECT category, COUNT(*) AS count
          FROM beneficiaries
          GROUP BY category
          ORDER BY count DESC
        `
      ),
      db.all('SELECT item, quantity FROM ration_stock ORDER BY item ASC'),
      db.get(
        `
          SELECT
            COUNT(*) AS allocationCount,
            COALESCE(SUM(riceQty + wheatQty + sugarQty), 0) AS totalAllocated,
            COALESCE(SUM(riceQty), 0) AS riceAllocated,
            COALESCE(SUM(wheatQty), 0) AS wheatAllocated,
            COALESCE(SUM(sugarQty), 0) AS sugarAllocated
          FROM allocations
          WHERE month = ?
        `,
        month
      ),
      db.get(
        `
          SELECT
            COUNT(*) AS distributionCount,
            COUNT(DISTINCT beneficiaryId) AS householdsServed,
            COALESCE(SUM(quantity), 0) AS totalDistributed
          FROM distributions
          WHERE month = ?
        `,
        month
      ),
      db.all(
        `
          SELECT
            d.id,
            d.item,
            d.quantity,
            d.date,
            b.name AS beneficiaryName,
            b.category AS beneficiaryCategory
          FROM distributions d
          JOIN beneficiaries b ON b.id = d.beneficiaryId
          ORDER BY d.date DESC, d.id DESC
          LIMIT 6
        `
      )
    ]);

  const stock = stockRows.map((row) => ({
    item: row.item,
    quantity: Number(row.quantity),
    status: getStockStatus(row.item, Number(row.quantity))
  }));

  const lowStock = stock.filter((item) => item.status !== 'healthy');
  const totalStock = stock.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cards: {
      totalBeneficiaries: Number(beneficiaryCounts.total || 0),
      monthlyAllocations: Number(allocationTotals.totalAllocated || 0),
      monthlyDistributed: Number(distributionTotals.totalDistributed || 0),
      totalStock: Number(totalStock || 0),
      householdsServed: Number(distributionTotals.householdsServed || 0),
      lowStockItems: lowStock.length
    },
    breakdown: {
      categories: categoryBreakdown.map((row) => ({
        category: row.category,
        count: Number(row.count)
      })),
      allocations: {
        rice: Number(allocationTotals.riceAllocated || 0),
        wheat: Number(allocationTotals.wheatAllocated || 0),
        sugar: Number(allocationTotals.sugarAllocated || 0)
      }
    },
    stock,
    lowStock,
    recentDistributions: recentDistributions.map((row) => ({
      ...row,
      quantity: Number(row.quantity)
    }))
  };
}
