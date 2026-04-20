import { getDb } from '../config/db.js';
import {
  calculateAllocationForBeneficiary,
  getAllocationFieldForItem
} from '../utils/allocationRules.js';
import { AppError } from '../utils/errors.js';
import { getBeneficiaryById, listBeneficiaries } from './beneficiaryService.js';

function mapAllocation(row) {
  const distributedRice = Number(row.distributedRice || 0);
  const distributedWheat = Number(row.distributedWheat || 0);
  const distributedSugar = Number(row.distributedSugar || 0);
  const riceQty = Number(row.riceQty);
  const wheatQty = Number(row.wheatQty);
  const sugarQty = Number(row.sugarQty);

  return {
    ...row,
    riceQty,
    wheatQty,
    sugarQty,
    familySizeSnapshot: Number(row.familySizeSnapshot),
    distributed: {
      rice: distributedRice,
      wheat: distributedWheat,
      sugar: distributedSugar
    },
    remaining: {
      rice: Math.max(riceQty - distributedRice, 0),
      wheat: Math.max(wheatQty - distributedWheat, 0),
      sugar: Math.max(sugarQty - distributedSugar, 0)
    }
  };
}

async function fetchAllocationRow(beneficiaryId, month) {
  const db = await getDb();
  const row = await db.get(
    `
      SELECT
        a.*,
        b.name AS beneficiaryName,
        b.aadhaar AS beneficiaryAadhaar,
        b.category AS beneficiaryCategory,
        b.familySize AS beneficiaryFamilySize,
        COALESCE(SUM(CASE WHEN d.item = 'rice' THEN d.quantity ELSE 0 END), 0) AS distributedRice,
        COALESCE(SUM(CASE WHEN d.item = 'wheat' THEN d.quantity ELSE 0 END), 0) AS distributedWheat,
        COALESCE(SUM(CASE WHEN d.item = 'sugar' THEN d.quantity ELSE 0 END), 0) AS distributedSugar
      FROM allocations a
      JOIN beneficiaries b ON b.id = a.beneficiaryId
      LEFT JOIN distributions d
        ON d.beneficiaryId = a.beneficiaryId
        AND d.month = a.month
      WHERE a.beneficiaryId = ? AND a.month = ?
      GROUP BY a.id
    `,
    beneficiaryId,
    month
  );

  if (!row) {
    throw new AppError(404, 'Allocation for the selected beneficiary and month was not found.');
  }

  return mapAllocation(row);
}

export async function listAllocations(month) {
  const db = await getDb();
  const rows = await db.all(
    `
      SELECT
        a.*,
        b.name AS beneficiaryName,
        b.aadhaar AS beneficiaryAadhaar,
        b.category AS beneficiaryCategory,
        b.familySize AS beneficiaryFamilySize,
        COALESCE(SUM(CASE WHEN d.item = 'rice' THEN d.quantity ELSE 0 END), 0) AS distributedRice,
        COALESCE(SUM(CASE WHEN d.item = 'wheat' THEN d.quantity ELSE 0 END), 0) AS distributedWheat,
        COALESCE(SUM(CASE WHEN d.item = 'sugar' THEN d.quantity ELSE 0 END), 0) AS distributedSugar
      FROM allocations a
      JOIN beneficiaries b ON b.id = a.beneficiaryId
      LEFT JOIN distributions d
        ON d.beneficiaryId = a.beneficiaryId
        AND d.month = a.month
      WHERE a.month = ?
      GROUP BY a.id
      ORDER BY b.name ASC
    `,
    month
  );

  return rows.map(mapAllocation);
}

export async function createOrUpdateAllocation({ beneficiaryId, month }) {
  const db = await getDb();
  const beneficiary = await getBeneficiaryById(beneficiaryId);
  const calculated = calculateAllocationForBeneficiary(beneficiary);

  await db.run(
    `
      INSERT INTO allocations (
        beneficiaryId,
        riceQty,
        wheatQty,
        sugarQty,
        month,
        categorySnapshot,
        familySizeSnapshot
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(beneficiaryId, month) DO UPDATE SET
        riceQty = excluded.riceQty,
        wheatQty = excluded.wheatQty,
        sugarQty = excluded.sugarQty,
        categorySnapshot = excluded.categorySnapshot,
        familySizeSnapshot = excluded.familySizeSnapshot,
        updatedAt = CURRENT_TIMESTAMP
    `,
    beneficiaryId,
    calculated.riceQty,
    calculated.wheatQty,
    calculated.sugarQty,
    month,
    beneficiary.category,
    beneficiary.familySize
  );

  return fetchAllocationRow(beneficiaryId, month);
}

export async function createAllocationsForAll(month) {
  const db = await getDb();
  const beneficiaries = await listBeneficiaries();

  await db.exec('BEGIN');

  try {
    for (const beneficiary of beneficiaries) {
      const calculated = calculateAllocationForBeneficiary(beneficiary);

      await db.run(
        `
          INSERT INTO allocations (
            beneficiaryId,
            riceQty,
            wheatQty,
            sugarQty,
            month,
            categorySnapshot,
            familySizeSnapshot
          )
          VALUES (?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(beneficiaryId, month) DO UPDATE SET
            riceQty = excluded.riceQty,
            wheatQty = excluded.wheatQty,
            sugarQty = excluded.sugarQty,
            categorySnapshot = excluded.categorySnapshot,
            familySizeSnapshot = excluded.familySizeSnapshot,
            updatedAt = CURRENT_TIMESTAMP
        `,
        beneficiary.id,
        calculated.riceQty,
        calculated.wheatQty,
        calculated.sugarQty,
        month,
        beneficiary.category,
        beneficiary.familySize
      );
    }

    await db.exec('COMMIT');
  } catch (error) {
    await db.exec('ROLLBACK');
    throw error;
  }

  return listAllocations(month);
}

export async function getAllocationBalance(beneficiaryId, month) {
  return fetchAllocationRow(beneficiaryId, month);
}

export async function ensureDistributionAllowed({ beneficiaryId, month, item, quantity }) {
  const allocation = await fetchAllocationRow(beneficiaryId, month);
  const allocationField = getAllocationFieldForItem(item);

  if (!allocationField) {
    throw new AppError(400, 'Unsupported commodity selected for distribution.');
  }

  const itemKey = item.toLowerCase();
  const remaining = allocation.remaining[itemKey];

  if (quantity > remaining) {
    throw new AppError(
      400,
      `Requested quantity exceeds the remaining ${itemKey} allocation for this month.`,
      {
        remaining,
        requested: quantity
      }
    );
  }

  return allocation;
}
