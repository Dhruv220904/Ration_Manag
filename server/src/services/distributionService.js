import { getDb } from '../config/db.js';
import { AppError } from '../utils/errors.js';
import { ensureDistributionAllowed } from './allocationService.js';
import { getBeneficiaryById } from './beneficiaryService.js';
import { getStockByItem } from './stockService.js';

function mapDistribution(row) {
  return {
    ...row,
    quantity: Number(row.quantity)
  };
}

export async function listDistributions({ month, search = '', item = '' }) {
  const db = await getDb();
  const filters = ['d.month = ?'];
  const params = [month];

  if (search.trim()) {
    filters.push('(b.name LIKE ? OR b.aadhaar LIKE ?)');
    params.push(`%${search.trim()}%`, `%${search.trim()}%`);
  }

  if (item.trim()) {
    filters.push('d.item = ?');
    params.push(item.trim().toLowerCase());
  }

  const rows = await db.all(
    `
      SELECT
        d.*,
        b.name AS beneficiaryName,
        b.aadhaar AS beneficiaryAadhaar,
        b.category AS beneficiaryCategory
      FROM distributions d
      JOIN beneficiaries b ON b.id = d.beneficiaryId
      WHERE ${filters.join(' AND ')}
      ORDER BY d.date DESC, d.id DESC
    `,
    params
  );

  return rows.map(mapDistribution);
}

export async function createDistribution(payload) {
  const db = await getDb();
  const beneficiary = await getBeneficiaryById(payload.beneficiaryId);
  await ensureDistributionAllowed(payload);

  const stock = await getStockByItem(payload.item);

  if (stock.quantity < payload.quantity) {
    throw new AppError(400, 'Insufficient stock available for this distribution.', {
      availableStock: stock.quantity,
      requested: payload.quantity
    });
  }

  await db.exec('BEGIN');

  try {
    const result = await db.run(
      `
        INSERT INTO distributions (beneficiaryId, item, quantity, date, month)
        VALUES (?, ?, ?, ?, ?)
      `,
      payload.beneficiaryId,
      payload.item,
      payload.quantity,
      payload.date,
      payload.month
    );

    await db.run(
      `
        UPDATE ration_stock
        SET quantity = quantity - ?, updatedAt = CURRENT_TIMESTAMP
        WHERE item = ?
      `,
      payload.quantity,
      payload.item
    );

    await db.exec('COMMIT');

    const distribution = await db.get(
      `
        SELECT
          d.*,
          ? AS beneficiaryName,
          ? AS beneficiaryAadhaar,
          ? AS beneficiaryCategory
        FROM distributions d
        WHERE d.id = ?
      `,
      beneficiary.name,
      beneficiary.aadhaar,
      beneficiary.category,
      result.lastID
    );

    return mapDistribution(distribution);
  } catch (error) {
    await db.exec('ROLLBACK');
    throw error;
  }
}
