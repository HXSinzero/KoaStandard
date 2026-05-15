const fs = require('node:fs');
const path = require('node:path');
const pino = require('pino');
const config = require('../config');

const logDir = path.resolve(process.cwd(), 'logs');

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const streams = [
  { stream: process.stdout },
  { level: 'info', stream: pino.destination(path.join(logDir, 'app.log')) },
  { level: 'error', stream: pino.destination(path.join(logDir, 'error.log')) }
];

const logger = pino(
  {
    name: config.appName,
    level: config.logLevel,
    base: undefined,
    timestamp: pino.stdTimeFunctions.isoTime
  },
  pino.multistream(streams)
);

module.exports = logger;
