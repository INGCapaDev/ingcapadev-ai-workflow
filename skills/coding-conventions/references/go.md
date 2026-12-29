# Go

- Prefer the standard library and small, explicit dependencies.
- Introduce interfaces at real external or unstable boundaries, not preemptively.
- Group by feature or domain when the product has meaningful domains.
- Avoid framework, dependency-injection, and plugin ceremony by default.
- Propagate context through cancellable I/O. Wrap with `%w` when callers need the cause.
- Give each goroutine an owner, lifetime and shutdown path. Check cancellation and cleanup.
- Group related cases in table tests where useful. Exercise affected packages and use the
  race detector for shared state when supported.

## Shapes

```go
// Bad
func load(path string) ([]byte, error) {
	if path == "" {
		return nil, errors.New("empty path")
	} else {
		return os.ReadFile(path)
	}
}

// Good
func load(path string) ([]byte, error) {
	if path == "" {
		return nil, errors.New("empty path")
	}
	return os.ReadFile(path)
}
```

```go
// Bad: preemptive interface with only one concrete implementation
type Store interface {
	Save(key, value string) error
}

func write(s Store, key, value string) error {
	return s.Save(key, value)
}

// Good: accept concrete type until a real external or multi-impl boundary needs an interface
type Store struct {
	dir string
}

func write(s *Store, key, value string) error {
	return s.Save(key, value)
}
```
