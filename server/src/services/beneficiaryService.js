import { getDb } from '../config/db.js';
import { AppError } from '../utils/errors.js';

function mapBeneficiary(row) {
  return {
    ...row,
    familySize: Number(row.familySize)
  };
}

export async function listBeneficiaries({ search = '', category = '' } = {}) {
  const db = await getDb();
  const filters = [];
  const params = [];

  if (search.trim()) {
    filters.push('(name LIKE ? OR aadhaar LIKE ?)');
    params.push(`%${search.trim()}%`, `%${search.trim()}%`);
  }

  if (category.trim()) {
    filters.push('category = ?');
    params.push(category.trim().toUpperCase());
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const rows = await db.all(
    `
      SELECT *
      FROM beneficiaries
      ${whereClause}
      ORDER BY name ASC
    `,
    params
  );

  return rows.map(mapBeneficiary);
}

export async function getBeneficiaryById(id) {
  const db = await getDb();
  const beneficiary = await db.get('SELECT * FROM beneficiaries WHERE id = ?', id);

  if (!beneficiary) {
    throw new AppError(404, 'Beneficiary not found.');
  }

  return mapBeneficiary(beneficiary);
}

export async function createBeneficiary(payload) {
  const db = await getDb();

  try {
    const result = await db.run(
      `
        INSERT INTO beneficiaries (name, aadhaar, familySize, category)
        VALUES (?, ?, ?, ?)
      `,
      payload.name,
      payload.aadhaar,
      payload.familySize,
      payload.category
    );

    return getBeneficiaryById(result.lastID);
  } catch (error) {
    if (String(error.message).includes('UNIQUE')) {
      throw new AppError(409, 'A beneficiary with this Aadhaar number already exists.');
    }

    throw error;
  }
}

export async function updateBeneficiary(id, payload) {
  const db = await getDb();
  await getBeneficiaryById(id);

  try {
    await db.run(
      `
        UPDATE beneficiaries
        SET
          name = ?,
          aadhaar = ?,
          familySize = ?,
          category = ?,
          updatedAt = CURRENT_TIMESTAMP
        WHERE id = ?
      `,
      payload.name,
      payload.aadhaar,
      payload.familySize,
      payload.category,
      id
    );

    return getBeneficiaryById(id);
  } catch (error) {
    if (String(error.message).includes('UNIQUE')) {
      throw new AppError(409, 'A beneficiary with this Aadhaar number already exists.');
    }

    throw error;
  }
}

export async function deleteBeneficiary(id) {
  const db = await getDb();
  await getBeneficiaryById(id);

  const usage = await db.get(
    `
      SELECT
        (SELECT COUNT(*) FROM allocations WHERE beneficiaryId = ?) AS allocationCount,
        (SELECT COUNT(*) FROM distributions WHERE beneficiaryId = ?) AS distributionCount
    `,
    id,
    id
  );

  if (usage.allocationCount > 0 || usage.distributionCount > 0) {
    throw new AppError(
      409,
      'This beneficiary has linked allocation or distribution records and cannot be deleted.'
    );
  }

  await db.run('DELETE FROM beneficiaries WHERE id = ?', id);
}
