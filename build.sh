#!/bin/sh
set -eu
cd "$(dirname "$0")"
node <<'JS'
const fs = require('node:fs');
const fields = {
  supabaseUrl: 'SUPABASE_URL',
  supabaseAnonKey: 'SUPABASE_PUBLISHABLE_KEY',
  mapboxToken: 'MAPBOX_TOKEN'
};
const missing = Object.values(fields).filter(name => !process.env[name]?.trim());
if (missing.length) {
  console.error('Fehlende Build-Variablen: ' + missing.join(', '));
  process.exit(1);
}
const config = Object.fromEntries(Object.entries(fields).map(([field, name]) => [field, process.env[name]]));
const json = JSON.stringify(config).replace(/[<\u2028\u2029]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
try {
  fs.writeFileSync('config.js', 'window.ER_CONFIG = ' + json + ';\n');
} catch {
  console.error('config.js konnte nicht geschrieben werden.');
  process.exit(1);
}
JS
