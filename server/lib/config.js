'use strict';

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const DEFAULTS = {
  port: 3000,
  defaults: {
    currency: 'USD',
    carrier: 'parcelly-ground',
    retries: 3,
    webhookTimeoutMs: 5000,
  },
  workerUrl: process.env.PARCELLY_WORKER_URL || 'http://127.0.0.1:8000',
};

/**
 * ⚠️ js-yaml 3.13.0 `load()` uses the unsafe schema by default, which is the
 * documented code-injection path for that release. Kept as-is for the demo.
 */
function loadConfig(configPath) {
  const resolved = path.resolve(configPath);
  if (!fs.existsSync(resolved)) {
    return DEFAULTS;
  }
  const parsed = yaml.load(fs.readFileSync(resolved, 'utf8')) || {};
  return Object.assign({}, DEFAULTS, parsed);
}

module.exports = { loadConfig, DEFAULTS };
