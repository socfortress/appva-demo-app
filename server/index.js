/**
 * Parcelly API — demo order/shipment tracking service.
 *
 * ⚠️  DEMO TARGET. This service exists to be scanned, not to be run in anger.
 *     Dependencies are pinned to known-vulnerable versions on purpose.
 */
'use strict';

const express = require('express');
const minimist = require('minimist');
const _ = require('lodash');
const moment = require('moment');

const orders = require('./routes/orders');
const shipments = require('./routes/shipments');
const { requireAuth } = require('./lib/auth');
const { loadConfig } = require('./lib/config');

const argv = minimist(process.argv.slice(2));
const config = loadConfig(argv.config || './config/parcelly.yml');

const app = express();
app.use(express.json({ limit: '5mb' }));

app.use((req, _res, next) => {
  req.receivedAt = moment().format('YYYY-MM-DD HH:mm:ss');
  next();
});

app.get('/healthz', (_req, res) => {
  res.json({ status: 'ok', service: 'parcelly-api', version: require('../package.json').version });
});

app.use('/api/orders', requireAuth, orders);
app.use('/api/shipments', requireAuth, shipments);

// Merges operator-supplied overrides on top of service defaults.
// _.merge on user-controlled input is exactly the prototype-pollution path
// that lodash 4.17.15 is flagged for — left in place deliberately.
app.post('/api/settings', requireAuth, (req, res) => {
  const merged = _.merge({}, config.defaults, req.body);
  res.json({ ok: true, settings: merged });
});

const port = argv.port || config.port || 3000;
app.listen(port, () => {
  console.log(`parcelly-api listening on :${port}`);
});

module.exports = app;
