import { getDb } from '../config/db.js';
import { AppError } from '../utils/errors.js';
import { getStockStatus } from '../utils/allocationRules.js';

function mapStock(row) {
  const quantity = Number(row.quantity);

  return {
    ...row,
    quantity,
    status: getStockStatus(row.item, quantity)
  };
}

export async function listStock() {
  const db = await getDb();
  const rows = await db.all('SELECT * FROM ration_stock ORDER BY item ASC');
  return rows.map(mapStock);
}

export async function getStockById(id) {
  const db = await getDb();
  const row = await db.get('SELECT * FROM ration_stock WHERE id = ?', id);

  if (!row) {
    throw new AppError(404, 'Stock item not found.');
  }

  return mapStock(row);
}

export async function getStockByItem(item) {
  const db = await getDb();
  const row = await db.get('SELECT * FROM ration_stock WHERE item = ?', item);

  if (!row) {
    throw new AppError(404, `Stock entry for ${item} was not found.`);
  }

  return mapStock(row);
}

export async function createStock(payload) {
  const db = await getDb();

  try {
    const result = await db.run(
      'INSERT INTO ration_stock (item, quantity) VALUES (?, ?)',
      payload.item,
      payload.quantity
    );

    return getStockById(result.lastID);
  } catch (error) {
    if (String(error.message).includes('UNIQUE')) {
      throw new AppError(409, 'This stock item already exists. Update it instead.');
    }

    throw error;
  }
}

export async function updateStock(id, payload) {
  const db = await getDb();
  await getStockById(id);

  try {
    await db.run(
      `
        UPDATE ration_stock
        SET item = ?, quantity = ?, updatedAt = CURRENT_TIMESTAMP
        WHERE id = ?
      `,
      payload.item,
      payload.quantity,
      id
    );

    return getStockById(id);
  } catch (error) {
    if (String(error.message).includes('UNIQUE')) {
      throw new AppError(409, 'This stock item already exists. Update the existing record instead.');
    }

    throw error;
  }
}

export async function deleteStock(id) {
  const db = await getDb();
  const stock = await getStockById(id);

  if (stock.quantity > 0) {
    throw new AppError(409, 'Stock with a positive quantity cannot be deleted.');
  }

  await db.run('DELETE FROM ration_stock WHERE id = ?', id);
}
