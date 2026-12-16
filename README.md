# VitaSphere: Patient-Centric Secure Medical Record Exchange Platform

**BRD Code**: `BRD-2026-3026`  
**Stack**: React 18, TypeScript, Vite 5, TailwindCSS, Lucide React

VitaSphere is a patient-controlled digital health repository designed to bridge data sovereignty and clinical accessibility. It implements zero-knowledge cryptographic proof verification, time-bounded ephemeral clinician access tokens, tiered subscription enforcement, and privacy-preserving federated analytics ($\epsilon$-differential privacy).

---

## Core Requirements (BRD-2026-3026)

1. **[FR-001] Zero-Knowledge Document Upload**: Client-side file hashing and cryptographic proof generation ensuring raw medical files are never exposed in unencrypted form to cloud storage.
2. **[FR-002] Ephemeral Doctor Access**: Cryptographically restricted, self-expiring session tokens granting physicians temporary access to medical vaults with instant revocation capability.
3. **[FR-003] Tiered Subscription Enforcement**: Dynamic tier verification managing storage quotas, ZK audit priority, and family vault multi-signature permissions across Free, Pro, and Enterprise tiers.
4. **[FR-004] Privacy-Aware Analytics**: Federated health trend insights contribution utilizing configurable Laplace noise injection ($\epsilon$-privacy budget).

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type check & build production bundle
npm run build

# Run comprehensive test suite
npm test
```
