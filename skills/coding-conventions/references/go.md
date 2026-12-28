# Go

- Prefer the standard library and small, explicit dependencies.
- Introduce interfaces at real external or unstable boundaries, not preemptively.
- Group by feature or domain when the product has meaningful domains.
- Avoid framework, dependency-injection, and plugin ceremony by default.
- Propagate context across cancellable I/O. Preserve causes with %w when callers inspect errors.
- Give goroutines a clear lifetime and owner. Cover cancellation and cleanup where applicable.
- Use table tests for related cases. Run affected package tests and the race detector for shared state when supported.
