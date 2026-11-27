# MENTORA Security and Privacy Audit

## Positive evidence

Bearer session authorization, scrypt password hashes, token-hash persistence, logout invalidation, eight-hour expiry, request-size limits, registration/login rate limiting, baseline security headers, filename sanitization, owner-scoped state/library/activity/retrieval, and raw media non-upload intent are present. The security suite passes its isolation and IDOR cases. Production dependency audit is documented as zero vulnerabilities in the prior report.

## Findings

- High: no recovery flow, refresh/device management, durable security audit trail, or CSRF strategy for a broader deployment.
- High: JSON-file persistence has no transactional locking, encryption-at-rest, backup/restore, or corruption recovery.
- Medium: local bearer tokens are stored in browser localStorage; XSS hardening/CSP and full threat-model validation are not demonstrated.
- Medium: cloud synchronization is not implemented, so remote deletion/retention guarantees cannot be evaluated.
- Medium: accessibility is only partially audited; keyboard-only, screen-reader, zoom, and all-view manual checks are missing.
- Low/operational: no complete release telemetry/crash recovery or installer rollback evidence.

The application should remain local-only and non-public until the release blockers are closed.
