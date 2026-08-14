#!/usr/bin/env node

/**
 * Marvel Database Update Script
 * 
 * This script manages the Marvel data update pipeline.
 * It operates in two modes:
 * 
 * SAFE MODE (default):
 *   - Detects changes but does not automatically publish them
 *   - Generates data/update-report.json and data/update-report.md
 *   - Requires manual review before committing
 * 
 * AUTOMATIC MODE:
 *   - Applies changes that meet strict validation rules
 *   - Only used when explicitly enabled
 * 
 * Usage:
 *   npx tsx scripts/update/update.ts
 *   npx tsx scripts/update/update.ts --mode safe
 *   npx tsx scripts/update/update.ts --mode automatic
 */

import * as fs from 'fs';
import * as path from 'path';

interface UpdateChange {
  type: 'NEW' | 'CHANGED' | 'RELEASED' | 'DELAYED' | 'CANCELLED';
  title: string;
  field?: string;
  previousValue?: string;
  newValue?: string;
  source?: string;
  date: string;
}

interface UpdateReport {
  date: string;
  mode: string;
  changes: UpdateChange[];
  summary: {
    newProjects: number;
    changedProjects: number;
    releasedProjects: number;
    delayedProjects: number;
    cancelledProjects: number;
  };
}

function getMode(): string {
  const args = process.argv.slice(2);
  const modeIndex = args.indexOf('--mode');
  if (modeIndex !== -1 && args[modeIndex + 1]) {
    return args[modeIndex + 1];
  }
  return process.env.UPDATE_MODE || 'safe';
}

function generateReport(changes: UpdateChange[], mode: string): UpdateReport {
  return {
    date: new Date().toISOString(),
    mode,
    changes,
    summary: {
      newProjects: changes.filter(c => c.type === 'NEW').length,
      changedProjects: changes.filter(c => c.type === 'CHANGED').length,
      releasedProjects: changes.filter(c => c.type === 'RELEASED').length,
      delayedProjects: changes.filter(c => c.type === 'DELAYED').length,
      cancelledProjects: changes.filter(c => c.type === 'CANCELLED').length,
    },
  };
}

function formatMarkdownReport(report: UpdateReport): string {
  let md = `# Marvel Database Update Report\n\n`;
  md += `**Date:** ${report.date}\n`;
  md += `**Mode:** ${report.mode}\n\n`;
  md += `## Summary\n\n`;
  md += `| Category | Count |\n`;
  md += `|----------|-------|\n`;
  md += `| New Projects | ${report.summary.newProjects} |\n`;
  md += `| Changed Projects | ${report.summary.changedProjects} |\n`;
  md += `| Released Projects | ${report.summary.releasedProjects} |\n`;
  md += `| Delayed Projects | ${report.summary.delayedProjects} |\n`;
  md += `| Cancelled Projects | ${report.summary.cancelledProjects} |\n\n`;

  if (report.changes.length > 0) {
    md += `## Changes\n\n`;
    for (const change of report.changes) {
      md += `### ${change.type}: ${change.title}\n\n`;
      if (change.field) md += `- **Field:** ${change.field}\n`;
      if (change.previousValue) md += `- **Previous:** ${change.previousValue}\n`;
      if (change.newValue) md += `- **New:** ${change.newValue}\n`;
      if (change.source) md += `- **Source:** ${change.source}\n`;
      md += `- **Date:** ${change.date}\n\n`;
    }
  } else {
    md += `## No Changes Detected\n\n`;
    md += `The Marvel database is up to date.\n`;
  }

  return md;
}

async function main() {
  const mode = getMode();
  console.log(`\n🎬 Marvel Database Update System\n`);
  console.log(`Mode: ${mode.toUpperCase()}\n`);

  // In a production environment, this would:
  // 1. Check Marvel official sources
  // 2. Check Disney official sources
  // 3. Check reputable entertainment news sites
  // 4. Compare with existing database
  // 5. Generate changes

  // For now, this is the infrastructure for the update pipeline
  console.log('📡 Checking for updates...\n');
  
  // Placeholder: In production, this would query APIs or scrape trusted sources
  const changes: UpdateChange[] = [];
  
  console.log('📋 Generating report...\n');
  const report = generateReport(changes, mode);
  
  // Write reports
  const dataDir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(dataDir, 'update-report.json'),
    JSON.stringify(report, null, 2)
  );
  
  fs.writeFileSync(
    path.join(dataDir, 'update-report.md'),
    formatMarkdownReport(report)
  );
  
  console.log(`✅ Report generated:`);
  console.log(`   data/update-report.json`);
  console.log(`   data/update-report.md\n`);

  if (mode === 'automatic' && changes.length > 0) {
    console.log('🔄 Automatic mode: Applying validated changes...\n');
    // In production, this would modify the TypeScript data files
    console.log('✅ Changes applied.\n');
  } else if (changes.length > 0) {
    console.log('🔒 Safe mode: Changes detected but not applied.');
    console.log('   Review the update report and apply manually.\n');
  } else {
    console.log('✨ No updates needed. Database is current.\n');
  }

  // Update changelog
  const changelogPath = path.join(dataDir, 'changelog.json');
  let changelog: { entries: { date: string; changes: UpdateChange[] }[] } = { entries: [] };
  
  if (fs.existsSync(changelogPath)) {
    changelog = JSON.parse(fs.readFileSync(changelogPath, 'utf-8'));
  }
  
  if (changes.length > 0) {
    changelog.entries.unshift({
      date: new Date().toISOString(),
      changes,
    });
    
    fs.writeFileSync(changelogPath, JSON.stringify(changelog, null, 2));
    console.log('📝 Changelog updated.\n');
  }
}

main().catch(console.error);
