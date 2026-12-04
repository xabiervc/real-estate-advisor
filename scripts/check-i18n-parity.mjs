#!/usr/bin/env node
/**
 * i18n key parity check
 * Ensures all locale files have identical key structures AND identical array lengths.
 * Run with: node scripts/check-i18n-parity.mjs
 */

import fs from 'fs';
import path from 'path';

const LOCALES_DIR = path.join(process.cwd(), 'src/messages');
const LOCALES = ['en.json', 'es.json', 'ru.json'];

/**
 * Flattens an object into a map of key -> value descriptor.
 * Plain objects recurse; arrays are leaf nodes whose descriptor encodes their length.
 */
function flatten(obj, prefix = '', out = new Map()) {
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value)) {
      out.set(fullKey, { type: 'array', length: value.length });
    } else if (value && typeof value === 'object') {
      flatten(value, fullKey, out);
    } else {
      out.set(fullKey, { type: 'scalar', length: null });
    }
  }
  return out;
}

function main() {
  console.log('🔍 Checking i18n key parity...\n');

  const localeData = {};
  const localeKeys = {};
  const allKeys = new Set();

  for (const file of LOCALES) {
    const filePath = path.join(LOCALES_DIR, file);
    if (!fs.existsSync(filePath)) {
      console.error(`❌ Missing locale file: ${file}`);
      process.exit(1);
    }
    const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    localeData[file] = content;
    const keys = flatten(content);
    localeKeys[file] = keys;
    keys.forEach((_, k) => allKeys.add(k));
    const arrays = [...keys.values()].filter((v) => v.type === 'array').length;
    console.log(`  ${file}: ${keys.size} keys (${arrays} arrays)`);
  }

  let hasErrors = false;
  console.log(`\n  Total unique keys across all locales: ${allKeys.size}\n`);

  for (const file of LOCALES) {
    const keys = localeKeys[file];
    const missing = [...allKeys].filter((k) => !keys.has(k));
    const extra = [...keys.keys()].filter((k) => !allKeys.has(k));

    if (missing.length > 0) {
      hasErrors = true;
      console.error(`❌ ${file} is MISSING ${missing.length} keys:`);
      for (const key of missing.sort()) {
        console.error(`    - ${key}`);
      }
      console.error('');
    }

    if (extra.length > 0) {
      hasErrors = true;
      console.error(`❌ ${file} has EXTRA ${extra.length} keys:`);
      for (const key of extra.sort()) {
        console.error(`    - ${key}`);
      }
      console.error('');
    }

    // Array length parity: compare every array against the reference locale (first file).
    const reference = LOCALES[0];
    const lengthMismatches = [];

    if (file !== reference) {
      for (const [key, descriptor] of keys) {
        if (descriptor.type !== 'array') continue;
        const refDescriptor = localeKeys[reference].get(key);
        if (!refDescriptor || refDescriptor.type !== 'array') continue;
        if (refDescriptor.length !== descriptor.length) {
          lengthMismatches.push({
            key,
            expected: refDescriptor.length,
            actual: descriptor.length
          });
        }
      }
    }

    if (lengthMismatches.length > 0) {
      hasErrors = true;
      console.error(
        `❌ ${file} has ${lengthMismatches.length} array(s) with a different length than ${reference}:`
      );
      for (const m of lengthMismatches.sort((a, b) => a.key.localeCompare(b.key))) {
        console.error(`    - ${m.key}: expected ${m.expected} items, got ${m.actual}`);
      }
      console.error('');
    }

    if (missing.length === 0 && extra.length === 0 && lengthMismatches.length === 0) {
      console.log(`✅ ${file}: OK (${keys.size} keys)`);
    }
  }

  // Report placeholder counts (expected while the site is unpublished).
  console.log('\n🔍 Checking for [PENDING:] placeholders...\n');
  let pendingCount = 0;
  for (const file of LOCALES) {
    const content = JSON.stringify(localeData[file]);
    const matches = content.match(/\[PENDING:[^\]]+\]/g) || [];
    if (matches.length > 0) {
      console.log(`  ${file}: ${matches.length} placeholders`);
      pendingCount += matches.length;
    }
  }
  console.log(`  Total placeholders: ${pendingCount} (expected for unpublished site)`);

  if (hasErrors) {
    console.log('\n❌ i18n parity check FAILED');
    process.exit(1);
  } else {
    console.log('\n✅ i18n parity check PASSED');
    process.exit(0);
  }
}

main();