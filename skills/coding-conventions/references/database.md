# Persistent data

- Identify the invariant, transaction boundary, writer and competing requests. Enforce durable
  uniqueness and relationships in the database where appropriate. Parameterize external values.
- Check rollback on partial failure, duplicate retries and concurrent updates. Keep external
  effects outside retryable transactions or make them idempotent.
- Keep migrations separate from unrelated refactors. Prefer additive rollout, bounded restartable
  backfills and a later removal after old readers retire. Review locks, constraints, index cost,
  nulls, defaults and engine-specific DDL behavior. Never rewrite applied migrations.
- Verify against disposable representative data on the target engine. Exercise empty setup and
  upgrade from the previous version. Compare row counts and business invariants. Demonstrate
  rollback or a tested restore/forward repair before destructive work. Surface missing proof.
- Never run against live data or expose real records without explicit authorization.
