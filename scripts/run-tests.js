#!/usr/bin/env node

/**
 * Newman Test Runner with HTML Reporting
 * Author: Ashish Kumar Harinkhede
 * Runs Postman collections via Newman and generates rich HTML reports.
 */

const newman = require('newman');
const path   = require('path');
const fs     = require('fs');

// ── Config ────────────────────────────────────────────────────────
const COLLECTION  = path.join(__dirname, '../postman/crypto-api-collection.json');
const ENVIRONMENT = path.join(__dirname, '../postman/environment.json');
const REPORTS_DIR = path.join(__dirname, '../newman-reports');

// Ensure reports directory exists
if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

const timestamp  = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const reportFile = path.join(REPORTS_DIR, `api-test-report-${timestamp}.html`);
const jsonFile   = path.join(REPORTS_DIR, `api-test-results-${timestamp}.json`);

console.log('\n🚀 Starting API Test Suite — Crypto & Admin APIs');
console.log('━'.repeat(55));

// ── Run ───────────────────────────────────────────────────────────
newman.run(
  {
    collection:        COLLECTION,
    environment:       ENVIRONMENT,
    reporters:         ['cli', 'htmlextra', 'json'],
    reporter: {
      htmlextra: {
        export:          reportFile,
        title:           'Crypto & Admin API — Test Report',
        browserTitle:    'API Test Report | Ashish Kumar Harinkhede',
        showMarkdownLinks: true,
        showEnvironmentData: true,
        showGlobalData:  true,
        skipSensitiveData: true,
        showFolderDescription: true,
        displayProgressBar: true,
        omitHeaders:     false,
        logs:            true,
      },
      json: { export: jsonFile },
    },
    timeoutRequest: 15000,
    delayRequest:   300,
    color:          'on',
  },
  function (err, summary) {
    console.log('\n' + '━'.repeat(55));

    if (err) {
      console.error('❌ Newman runner error:', err);
      process.exit(1);
    }

    const stats = summary.run.stats;
    const failures = summary.run.failures.length;

    console.log('\n📊 Test Run Summary');
    console.log('━'.repeat(55));
    console.log(`  Total Requests   : ${stats.requests.total}`);
    console.log(`  Passed           : ${stats.assertions.total - stats.assertions.failed}`);
    console.log(`  Failed           : ${stats.assertions.failed}`);
    console.log(`  Total Assertions : ${stats.assertions.total}`);
    console.log(`  Success Rate     : ${(((stats.assertions.total - stats.assertions.failed) / stats.assertions.total) * 100).toFixed(1)}%`);
    console.log('\n📁 Reports Generated:');
    console.log(`  HTML  → ${reportFile}`);
    console.log(`  JSON  → ${jsonFile}`);

    if (failures > 0) {
      console.log(`\n⚠️  ${failures} test(s) failed. Review the HTML report for details.`);
      process.exit(1);
    } else {
      console.log('\n✅ All tests passed successfully!\n');
      process.exit(0);
    }
  }
);
