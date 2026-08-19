'use strict';

/**
 * Stub data layer. Returns canned rows so the service can boot without a
 * database. Note that callers build SQL by string concatenation — that is
 * intentional demo material for AppVA's AI code review, and is NOT something
 * to copy.
 */

const ORDERS = [
  { id: 1001, status: 'open', total: 42.5, currency: 'USD', placed_at: '2026-08-02T14:05:00Z' },
  { id: 1002, status: 'open', total: 118.0, currency: 'USD', placed_at: '2026-08-05T09:12:00Z' },
  { id: 1003, status: 'shipped', total: 9.99, currency: 'USD', placed_at: '2026-08-07T17:44:00Z' },
];

async function query(sql) {
  console.log('[db] would execute:', sql);
  const statusMatch = /status = '([^']*)'/.exec(sql);
  if (statusMatch) return ORDERS.filter((o) => o.status === statusMatch[1]);
  const idMatch = /id = (\d+)/.exec(sql);
  if (idMatch) return ORDERS.filter((o) => o.id === Number(idMatch[1]));
  return ORDERS;
}

module.exports = { query };
