import fs from 'node:fs/promises';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { seedDatabase } from '../data/seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDirectory = path.resolve(__dirname, '../../data');
const databasePath = path.join(dataDirectory, 'ration-system.db');

let database;

function normalizeParams(params) {
  if (params.length === 1 && Array.isArray(params[0])) {
    return params[0];
  }

  return params;
}

function createDbAdapter(filename) {
  const connection = new DatabaseSync(filename);

  return {
    exec(sql) {
      connection.exec(sql);
    },
    async run(sql, ...params) {
      const result = connection.prepare(sql).run(...normalizeParams(params));
      return result;
    },
    async get(sql, ...params) {
      return connection.prepare(sql).get(...normalizeParams(params));
    },
    async all(sql, ...params) {
      return connection.prepare(sql).all(...normalizeParams(params));
    }
  };
}

async function createTables(db) {
  db.exec('PRAGMA foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS beneficiaries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      aadhaar TEXT NOT NULL UNIQUE,
      familySize INTEGER NOT NULL CHECK (familySize > 0),
      category TEXT NOT NULL,
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS ration_stock (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item TEXT NOT NULL UNIQUE,
      quantity REAL NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS allocations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      beneficiaryId INTEGER NOT NULL,
      riceQty REAL NOT NULL,
      wheatQty REAL NOT NULL,
      sugarQty REAL NOT NULL,
      month TEXT NOT NULL,
      categorySnapshot TEXT NOT NULL,
      familySizeSnapshot INTEGER NOT NULL,
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (beneficiaryId, month),
      FOREIGN KEY (beneficiaryId) REFERENCES beneficiaries(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS distributions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      beneficiaryId INTEGER NOT NULL,
      item TEXT NOT NULL,
      quantity REAL NOT NULL,
      date TEXT NOT NULL,
      month TEXT NOT NULL,
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (beneficiaryId) REFERENCES beneficiaries(id) ON DELETE RESTRICT
    );

    CREATE INDEX IF NOT EXISTS idx_beneficiaries_category ON beneficiaries(category);
    CREATE INDEX IF NOT EXISTS idx_allocations_month ON allocations(month);
    CREATE INDEX IF NOT EXISTS idx_distributions_month ON distributions(month);
    CREATE INDEX IF NOT EXISTS idx_distributions_beneficiary ON distributions(beneficiaryId);
  `);
}

export async function getDb() {
  if (!database) {
    await fs.mkdir(dataDirectory, { recursive: true });

    database = createDbAdapter(databasePath);

    await createTables(database);
    await seedDatabase(database);
  }

  return database;
}
