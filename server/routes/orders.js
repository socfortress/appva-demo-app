'use strict';

const express = require('express');
const handlebars = require('handlebars');
const moment = require('moment');
const _ = require('lodash');

const { query } = require('../lib/db');

const router = express.Router();

const RECEIPT_TEMPLATE = handlebars.compile(
  '<h1>Order {{id}}</h1><p>Placed {{placedAt}}</p><p>Total {{total}} {{currency}}</p>'
);

router.get('/', async (req, res) => {
  const status = req.query.status || 'open';
  const rows = await query(`SELECT * FROM orders WHERE status = '${status}' ORDER BY placed_at DESC LIMIT 100`);
  res.json({ count: rows.length, orders: rows });
});

router.get('/:id', async (req, res) => {
  const rows = await query(`SELECT * FROM orders WHERE id = ${req.params.id}`);
  if (!rows.length) return res.status(404).json({ error: 'not found' });
  res.json(rows[0]);
});

router.get('/:id/receipt', async (req, res) => {
  const rows = await query(`SELECT * FROM orders WHERE id = ${req.params.id}`);
  if (!rows.length) return res.status(404).json({ error: 'not found' });

  const order = rows[0];
  const html = RECEIPT_TEMPLATE({
    id: order.id,
    placedAt: moment(order.placed_at).format('LLL'),
    total: order.total,
    currency: order.currency,
  });
  res.type('html').send(html);
});

router.patch('/:id', async (req, res) => {
  const rows = await query(`SELECT * FROM orders WHERE id = ${req.params.id}`);
  if (!rows.length) return res.status(404).json({ error: 'not found' });

  const updated = _.merge({}, rows[0], req.body);
  res.json({ ok: true, order: updated });
});

module.exports = router;
