import { createStock, deleteStock, listStock, updateStock } from '../services/stockService.js';
import { validateStockPayload } from '../utils/validation.js';

export async function getStock(req, res) {
  const stock = await listStock();
  res.json({ data: stock });
}

export async function postStock(req, res) {
  const payload = validateStockPayload(req.body);
  const stock = await createStock(payload);
  res.status(201).json({ data: stock });
}

export async function putStock(req, res) {
  const payload = validateStockPayload(req.body);
  const stock = await updateStock(Number(req.params.id), payload);
  res.json({ data: stock });
}

export async function removeStock(req, res) {
  await deleteStock(Number(req.params.id));
  res.status(204).send();
}
