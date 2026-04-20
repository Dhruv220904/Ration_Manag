const roundQuantity = (value) => Math.round(value * 10) / 10;

export const CATEGORY_RULES = {
  AAY: {
    ricePerMember: 7,
    wheatPerMember: 3,
    sugarPerFamily: 2.5
  },
  BPL: {
    ricePerMember: 5,
    wheatPerMember: 2,
    sugarPerFamily: 2
  },
  APL: {
    ricePerMember: 3,
    wheatPerMember: 1,
    sugarPerFamily: 1
  }
};

export const STOCK_ALERT_LEVELS = {
  rice: 250,
  wheat: 180,
  sugar: 80
};

export function normalizeCategory(category) {
  return String(category || '')
    .trim()
    .toUpperCase();
}

export function normalizeItem(item) {
  return String(item || '')
    .trim()
    .toLowerCase();
}

export function getAllocationFieldForItem(item) {
  const normalizedItem = normalizeItem(item);

  return {
    rice: 'riceQty',
    wheat: 'wheatQty',
    sugar: 'sugarQty'
  }[normalizedItem];
}

export function calculateAllocationForBeneficiary(beneficiary) {
  const category = normalizeCategory(beneficiary.category);
  const familySize = Number(beneficiary.familySize);
  const rules = CATEGORY_RULES[category] || CATEGORY_RULES.APL;

  return {
    riceQty: roundQuantity(familySize * rules.ricePerMember),
    wheatQty: roundQuantity(familySize * rules.wheatPerMember),
    sugarQty: roundQuantity(rules.sugarPerFamily)
  };
}

export function getStockStatus(item, quantity) {
  const normalizedItem = normalizeItem(item);
  const threshold = STOCK_ALERT_LEVELS[normalizedItem] || 100;

  if (quantity <= threshold * 0.4) {
    return 'critical';
  }

  if (quantity <= threshold) {
    return 'warning';
  }

  return 'healthy';
}
