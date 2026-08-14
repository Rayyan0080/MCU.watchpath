#!/usr/bin/env node

/**
 * Marvel Database Validation Script
 * 
 * Validates the integrity of the Marvel database:
 * - Unique IDs
 * - Valid dates
 * - Valid statuses
 * - Valid relationship IDs (no broken references)
 * - No impossible circular prerequisite chains
 * - Cancelled projects not shown as upcoming
 * - Released projects not marked as upcoming
 * - Upcoming projects not included as watchable prerequisites
 */

import { getAllEntries, getAllRelationships, getEntryById } from '../src/data/index.js';

interface ValidationError {
  type: 'ERROR' | 'WARNING';
  category: string;
  message: string;
  entryId?: string;
}

const errors: ValidationError[] = [];

function addError(category: string, message: string, entryId?: string) {
  errors.push({ type: 'ERROR', category, message, entryId });
}

function addWarning(category: string, message: string, entryId?: string) {
  errors.push({ type: 'WARNING', category, message, entryId });
}

// Validate unique IDs
function validateUniqueIds() {
  console.log('  Checking unique IDs...');
  const entries = getAllEntries();
  const ids = new Set<string>();
  
  for (const entry of entries) {
    if (ids.has(entry.id)) {
      addError('DUPLICATE_ID', `Duplicate entry ID: ${entry.id}`, entry.id);
    }
    ids.add(entry.id);
  }

  const relationships = getAllRelationships();
  const relIds = new Set<string>();
  for (const rel of relationships) {
    if (relIds.has(rel.id)) {
      addError('DUPLICATE_ID', `Duplicate relationship ID: ${rel.id}`, rel.id);
    }
    relIds.add(rel.id);
  }
}

// Validate dates
function validateDates() {
  console.log('  Checking dates...');
  const entries = getAllEntries();
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  
  for (const entry of entries) {
    if (entry.releaseDate && !dateRegex.test(entry.releaseDate)) {
      addError('INVALID_DATE', `Invalid release date format: ${entry.releaseDate}`, entry.id);
    }
    if (entry.announcementDate && !dateRegex.test(entry.announcementDate)) {
      addWarning('INVALID_DATE', `Invalid announcement date format: ${entry.announcementDate}`, entry.id);
    }
  }
}

// Validate statuses
function validateStatuses() {
  console.log('  Checking statuses...');
  const validStatuses = ['RELEASED', 'UPCOMING', 'ANNOUNCED', 'IN_PRODUCTION', 'DELAYED', 'CANCELLED'];
  const entries = getAllEntries();
  
  for (const entry of entries) {
    if (!validStatuses.includes(entry.status)) {
      addError('INVALID_STATUS', `Invalid status: ${entry.status}`, entry.id);
    }
  }
}

// Validate relationship references
function validateRelationshipRefs() {
  console.log('  Checking relationship references...');
  const relationships = getAllRelationships();
  const entries = getAllEntries();
  const entryIds = new Set(entries.map(e => e.id));
  
  for (const rel of relationships) {
    if (!entryIds.has(rel.sourceId)) {
      addError('BROKEN_REF', `Relationship ${rel.id} references non-existent source: ${rel.sourceId}`, rel.id);
    }
    if (!entryIds.has(rel.targetId)) {
      addError('BROKEN_REF', `Relationship ${rel.id} references non-existent target: ${rel.targetId}`, rel.id);
    }
  }
}

// Check for circular REQUIRED dependencies
function validateNoCycles() {
  console.log('  Checking for circular dependencies...');
  const relationships = getAllRelationships();
  const requiredRels = relationships.filter(r => r.type === 'REQUIRED');
  
  // Build adjacency list for REQUIRED relationships
  const adj = new Map<string, string[]>();
  for (const rel of requiredRels) {
    if (!adj.has(rel.targetId)) adj.set(rel.targetId, []);
    adj.get(rel.targetId)!.push(rel.sourceId);
  }
  
  const visited = new Set<string>();
  const inStack = new Set<string>();
  
  function hasCycle(node: string, path: string[]): boolean {
    if (inStack.has(node)) {
      addError('CIRCULAR_DEP', `Circular REQUIRED dependency detected: ${[...path, node].join(' -> ')}`, node);
      return true;
    }
    if (visited.has(node)) return false;
    
    visited.add(node);
    inStack.add(node);
    
    const neighbors = adj.get(node) || [];
    for (const neighbor of neighbors) {
      if (hasCycle(neighbor, [...path, node])) return true;
    }
    
    inStack.delete(node);
    return false;
  }
  
  for (const [node] of adj) {
    if (!visited.has(node)) {
      hasCycle(node, []);
    }
  }
}

// Validate status consistency
function validateStatusConsistency() {
  console.log('  Checking status consistency...');
  const entries = getAllEntries();
  const now = new Date().toISOString().split('T')[0];
  
  for (const entry of entries) {
    // Cancelled shouldn't be upcoming
    if (entry.status === 'CANCELLED' && entry.releaseDate && entry.releaseDate > now) {
      addWarning('STATUS_INCONSISTENCY', `Cancelled project has future release date`, entry.id);
    }
    
    // Released should have a release date in the past
    if (entry.status === 'RELEASED' && entry.releaseDate && entry.releaseDate > now) {
      addWarning('STATUS_INCONSISTENCY', `Released project has future release date: ${entry.releaseDate}`, entry.id);
    }
  }
}

// Validate upcoming not used as prerequisites
function validateUpcomingPrerequisites() {
  console.log('  Checking upcoming prerequisites...');
  const relationships = getAllRelationships();
  const requiredRels = relationships.filter(r => r.type === 'REQUIRED');
  
  for (const rel of requiredRels) {
    const source = getEntryById(rel.sourceId);
    if (source && (source.status === 'UPCOMING' || source.status === 'ANNOUNCED' || source.status === 'IN_PRODUCTION')) {
      // An upcoming entry being required by something is only a warning
      // (it's valid if both are upcoming)
      const target = getEntryById(rel.targetId);
      if (target && target.status === 'RELEASED') {
        addWarning('UPCOMING_PREREQ', `Released entry "${target.title}" has unreleased required prerequisite "${source.title}"`, rel.id);
      }
    }
  }
}

// Main validation
function validate(): boolean {
  console.log('\n🔍 Validating Marvel Database...\n');
  
  validateUniqueIds();
  validateDates();
  validateStatuses();
  validateRelationshipRefs();
  validateNoCycles();
  validateStatusConsistency();
  validateUpcomingPrerequisites();
  
  const errorCount = errors.filter(e => e.type === 'ERROR').length;
  const warningCount = errors.filter(e => e.type === 'WARNING').length;
  
  if (errors.length > 0) {
    console.log('\n📋 Validation Results:\n');
    
    for (const error of errors) {
      const icon = error.type === 'ERROR' ? '❌' : '⚠️';
      console.log(`  ${icon} [${error.category}] ${error.message}`);
    }
  }
  
  console.log(`\n📊 Summary: ${errorCount} errors, ${warningCount} warnings\n`);
  
  if (errorCount > 0) {
    console.log('❌ Validation FAILED\n');
    return false;
  }
  
  console.log('✅ Validation PASSED\n');
  return true;
}

const passed = validate();
process.exit(passed ? 0 : 1);
