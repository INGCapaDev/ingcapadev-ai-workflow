# Go

- Prefer the standard library and small, explicit dependencies.
- Introduce interfaces at real external or unstable boundaries, not preemptively.
- Group by feature or domain when the product has meaningful domains.
- Avoid framework, dependency-injection, and plugin ceremony by default.
- Propagate context through cancellable I/O. Wrap with `%w` when callers need the cause.
- Give each goroutine an owner, lifetime and shutdown path. Check cancellation and cleanup.
- Group related cases in table tests where useful. Exercise affected packages and use the
  race detector for shared state when supported.
