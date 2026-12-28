# Persistent data

- Name the invariant and every writer. Enforce durable uniqueness, relationships and
  valid states with database constraints where possible. Parameterize external values.
- Give one owner responsibility for the whole transaction and its rollback. Check the
  target engine's isolation and conflict behavior. Use atomic updates or appropriate
  locking when competing writes can invalidate a prior read.
- Define what a duplicate request returns. Persist idempotency keys with the change.
  Keep external effects outside retryable transactions and handle lost acknowledgments
  explicitly. Ask before choosing between missed and duplicate effects.
- Preserve existing data. Prefer additive schema changes, bounded restartable backfills
  and removal after old readers retire. Inspect nulls, defaults, locks, index costs and
  DDL rollback support. Keep applied migrations immutable.
- Verify clean setup and upgrades on disposable representative data on the target engine.
  Exercise partial failure, concurrency and replay. Compare counts and business invariants.
  Demonstrate rollback, restore or forward repair before destructive work. Disclose gaps;
  production access and destructive actions require separate authorization.
