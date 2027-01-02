# Architecture

Load this reference for changes that add or reshape responsibilities, module/component structure, contracts, dependencies, or ownership boundaries, not merely edits to logic within an existing module.

- **Own responsibilities:** Put behavior beside the state, decision, or domain concept it owns. A module or component needs a distinct responsibility and a clear reason to exist.
- **Choose depth deliberately:** A module or layer earns its place through distinct ownership, hidden complexity, a concentrated invariant, or a boundary that reduces caller knowledge. A single consumer is enough when that value is real; keep straightforward logic local instead of adding pass-through structure.
- **Use useful seams:** Add a seam when it creates a meaningful contract or ownership boundary for a current integration, substitution, or test need. Do not create speculative seams that only expose implementation details.
- **Hide information:** Interfaces expose the stable contract consumers need, including invariants, effects, errors, and ordering requirements, while hiding storage, framework, algorithm, and other implementation choices. An interface that mirrors one implementation without a boundary is not a useful abstraction.
- **Preserve locality:** Keep related behavior and data together, minimize navigation and cross-module coordination cost, and keep shared code truly cross-cutting rather than a generic dumping ground.
- **Keep structure proportional:** Prefer feature or module grouping, vertical slices, and screaming architecture when they improve domain ownership and discoverability; choose structure proportional to the project and current boundary.
- **Discuss meaningful structure:** Follow established organization when it fits; discuss new ownership, dependency boundaries, or materially different organization with the human before implementation. Use the shared code-quality contract-design guidance for that discussion.
- Adopt DDD, Clean Architecture, dependency injection, or a Result pattern deliberately for actual needs within agreed project conventions and design.

## API design lenses

- **Progressive disclosure:** the common path stays minimal; advanced options stay opt-in.
- **Domain naming:** names reflect domain concepts and intent, not transport or implementation mechanics.
- **Single source of truth:** one canonical owner per rule, state or contract.
- **Shallow call surface:** few cohesive operations over deep wrapper chains or flag-heavy signatures.
- **Predictable error semantics:** typed, explicit failure modes; never mask operational failures as valid business values.
- **Caller disproof:** stress-test proposed contracts against real callers, failure paths and edge cases before freezing.
