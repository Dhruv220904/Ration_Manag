import { calculateAllocationForBeneficiary } from '../utils/allocationRules.js';
import { getPreviousMonthKey, toMonthKey } from '../utils/month.js';

export async function seedDatabase(db) {
  const existing = await db.get('SELECT COUNT(*) AS count FROM beneficiaries');

  if (existing.count > 0) {
    return;
  }

  const currentMonth = toMonthKey();
  const previousMonth = getPreviousMonthKey(currentMonth);

  const beneficiaries = [
    {
      name: 'Ramesh Devi',
      aadhaar: '482948291234',
      familySize: 4,
      category: 'BPL'
    },
    {
      name: 'Rajesh Patel',
      aadhaar: '675443218765',
      familySize: 6,
      category: 'AAY'
    },
    {
      name: 'Sita Kumari',
      aadhaar: '551278349876',
      familySize: 3,
      category: 'APL'
    },
    {
      name: 'Amina Begum',
      aadhaar: '903456781234',
      familySize: 5,
      category: 'BPL'
    },
    {
      name: 'Karan Singh',
      aadhaar: '210987654321',
      familySize: 2,
      category: 'APL'
    }
  ];

  for (const beneficiary of beneficiaries) {
    await db.run(
      `
        INSERT INTO beneficiaries (name, aadhaar, familySize, category)
        VALUES (?, ?, ?, ?)
      `,
      beneficiary.name,
      beneficiary.aadhaar,
      beneficiary.familySize,
      beneficiary.category
    );
  }

  await db.run(
    `
      INSERT INTO ration_stock (item, quantity)
      VALUES
        ('rice', 840),
        ('wheat', 420),
        ('sugar', 110)
    `
  );

  const beneficiaryRows = await db.all('SELECT id, name, aadhaar, familySize, category FROM beneficiaries');
  const idByAadhaar = beneficiaryRows.reduce((acc, row) => {
    acc[row.aadhaar] = row;
    return acc;
  }, {});

  const seededMonths = [currentMonth, previousMonth];

  for (const month of seededMonths) {
    for (const beneficiary of beneficiaryRows) {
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
  }

  const distributions = [
    {
      beneficiaryId: idByAadhaar['482948291234'].id,
      item: 'rice',
      quantity: 10,
      date: `${currentMonth}-05`,
      month: currentMonth
    },
    {
      beneficiaryId: idByAadhaar['675443218765'].id,
      item: 'wheat',
      quantity: 9,
      date: `${currentMonth}-08`,
      month: currentMonth
    },
    {
      beneficiaryId: idByAadhaar['903456781234'].id,
      item: 'sugar',
      quantity: 2,
      date: `${currentMonth}-09`,
      month: currentMonth
    },
    {
      beneficiaryId: idByAadhaar['551278349876'].id,
      item: 'rice',
      quantity: 6,
      date: `${currentMonth}-12`,
      month: currentMonth
    },
    {
      beneficiaryId: idByAadhaar['210987654321'].id,
      item: 'wheat',
      quantity: 2,
      date: `${previousMonth}-20`,
      month: previousMonth
    }
  ];

  for (const distribution of distributions) {
    await db.run(
      `
        INSERT INTO distributions (beneficiaryId, item, quantity, date, month)
        VALUES (?, ?, ?, ?, ?)
      `,
      distribution.beneficiaryId,
      distribution.item,
      distribution.quantity,
      distribution.date,
      distribution.month
    );
  }
}
