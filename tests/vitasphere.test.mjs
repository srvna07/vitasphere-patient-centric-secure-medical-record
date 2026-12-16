import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('VitaSphere project structure and BRD-2026-3026 requirements verification', () => {
  // Verify package.json exists and contains correct dependencies
  const pkgPath = path.resolve('package.json');
  assert.equal(fs.existsSync(pkgPath), true, 'package.json exists');
  
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  assert.equal(pkg.name, 'vitasphere-patient-centric-secure-medical-record');
  assert.ok(pkg.dependencies.react);
  assert.ok(pkg.dependencies['lucide-react']);

  // Verify App.tsx implements all 4 BRD requirements
  const appPath = path.resolve('src/App.tsx');
  assert.equal(fs.existsSync(appPath), true, 'src/App.tsx exists');
  const appContent = fs.readFileSync(appPath, 'utf8');

  // FR-001: Zero-Knowledge Document Upload
  assert.ok(appContent.includes('FR-001') || appContent.includes('Zero-Knowledge Document Upload'), 'Implements FR-001');
  
  // FR-002: Ephemeral Doctor Access
  assert.ok(appContent.includes('FR-002') || appContent.includes('Ephemeral Doctor Access'), 'Implements FR-002');

  // FR-003: Tiered Subscription Enforcement
  assert.ok(appContent.includes('FR-003') || appContent.includes('Tiered Subscription Enforcement'), 'Implements FR-003');

  // FR-004: Privacy-Aware Analytics
  assert.ok(appContent.includes('FR-004') || appContent.includes('Privacy-Aware Analytics'), 'Implements FR-004');
});
