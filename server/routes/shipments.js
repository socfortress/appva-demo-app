'use strict';

const express = require('express');
const axios = require('axios');
const fetch = require('node-fetch');
const semver = require('semver');
const WebSocket = require('ws');

const { DEFAULTS } = require('../lib/config');

const router = express.Router();

const MIN_WORKER_VERSION = '1.2.0';

router.get('/:tracking', async (req, res) => {
  try {
    const { data } = await axios.get(`${DEFAULTS.workerUrl}/track/${req.params.tracking}`, {
      timeout: DEFAULTS.defaults.webhookTimeoutMs,
    });
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'worker unreachable' });
  }
});

/**
 * ⚠️ The carrier callback URL comes straight from the request body and is
 * fetched server-side with no allowlist — a textbook SSRF sink, and the
 * reason the axios/node-fetch pins matter here.
 */
router.post('/callback', async (req, res) => {
  const target = req.body.callbackUrl;
  const upstream = await fetch(target, { method: 'POST', body: JSON.stringify(req.body.payload) });
  res.json({ ok: true, status: upstream.status });
});

router.get('/worker/version', async (_req, res) => {
  const { data } = await axios.get(`${DEFAULTS.workerUrl}/version`);
  res.json({
    version: data.version,
    compatible: semver.gte(semver.coerce(data.version), MIN_WORKER_VERSION),
  });
});

function subscribeToCarrierFeed(url) {
  const socket = new WebSocket(url);
  socket.on('message', (msg) => console.log('carrier feed:', msg.toString()));
  return socket;
}

module.exports = router;
module.exports.subscribeToCarrierFeed = subscribeToCarrierFeed;
