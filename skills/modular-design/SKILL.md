---
name: modular-design
description: Enforce modular, composable code design that makes testing natural and monoliths impossible
category: Code Quality
---

# Skill: modular-design

## What I do

I enforce modular, composable code where every unit is independently testable. Modular code makes tests trivial. Monolithic code makes tests impossible. Testability is the design constraint, not an afterthought.

## When to use me

- Before writing any function, struct, or class — apply the testability test
- Designing components that must be tested in isolation
- Refactoring monolithic code into composable units
- Reviewing code for hidden dependencies and untestable design
- Pairing with `bdd-workflow` to make TDD natural

## Core principles

1. **Testability test** — Before writing any unit, ask: "Can I test this in complete isolation — no database, no HTTP, no global state, no filesystem?" If no, redesign.
2. **Pure functions first** — Extract business logic into pure functions (inputs in, outputs out, no side effects) before adding I/O, state, or infrastructure.
3. **Interface-first design** — Define behaviour contracts before implementations. Consumers own the interface; producers implement it.
4. **Dependency injection** — Pass dependencies in (constructor or function parameters). Never reach out to globals or create dependencies internally.
5. **Design seams** — Create explicit points (interfaces, function parameters) where test doubles can be injected. Every dependency needs a seam.
6. **Compose, don't grow** — Build complex behaviour by combining small units. Prefer composition, pipelines, and middleware over large methods.

## Patterns & examples

**The testability test in practice:**
```go
// BEFORE writing code, ask:
// 1. What are the inputs? (parameters only — no globals)
// 2. What are the outputs? (return values only — no side effects)
// 3. What dependencies exist? (all injected — none hidden)
// If any answer is unclear — redesign before coding.
```

**Pure function extraction (Go):**
```go
// Monolithic — untestable without a real DB
func (s *Service) ApplyDiscount(orderID string) error {
    order, _ := s.db.FindOrder(orderID)       // hidden DB dependency
    if order.Total > 100 { order.Total *= 0.9 } // business logic buried
    return s.db.Save(order)                    // side effect
}

// Modular — pure logic, trivially testable
func CalculateDiscount(total float64, threshold float64) float64 {
    if total > threshold { return total * 0.9 }
    return total
}
```

**Dependency injection — seams for testing (Ruby):**
```ruby
# Monolithic — hardcoded dependency, no seam
class OrderProcessor
  def process(order)
    PaymentGateway.new.charge(order.total)  # concrete, untestable
  end
end

# Modular — injected dependency, clear seam
class OrderProcessor
  def initialize(payment_gateway:)
    @gateway = payment_gateway
  end

  def process(order)
    @gateway.charge(order.total)  # test with a double
  end
end
```

**Composability — small units combine (JavaScript):**
```javascript
// Monolithic — one large function doing everything
async function processUser(data) {
  // validate (10 lines) + normalise (8 lines) + save (5 lines) + notify (7 lines)
}

// Modular — compose small units into a pipeline
const validate = (data) => { /* pure */ };
const normalise = (data) => { /* pure */ };
const save = (repo) => (data) => repo.save(data);  // seam
const notify = (notifier) => (user) => notifier.send(user);  // seam

const processUser = pipe(validate, normalise, save(repo), notify(notifier));
```

**What makes code HARD to test:**

| Smell | Why untestable | Fix |
|-------|---------------|-----|
| Global state | Tests interfere with each other | Inject state as parameter |
| `new` inside functions | Cannot substitute test doubles | Accept via constructor/parameter |
| Large functions (>20 lines) | Too many paths to cover | Extract into focused sub-functions |
| Hidden I/O | Cannot run without real services | Separate pure logic from I/O |
| Concrete dependencies | Cannot mock/stub | Depend on interfaces, not implementations |

## Anti-patterns to avoid

- **Hidden dependencies** — Using a package directly inside a function instead of injecting it
- **God functions** — Validate, transform, persist, and notify in one body
- **Test-after monoliths** — Writing all code first then struggling to retrofit tests
- **Mocking everything** — 10 mocks for one test means the unit is too large; split it
- **Concrete coupling** — `&Service{repo: &GORMRepo{}}` — inject the interface instead

## KB Reference

`~/vaults/baphled/3. Resources/Knowledge Base/AI Development System/Skills/Code-Quality/Modular Design.md`

## Related skills

- `clean-code` - SOLID and small functions; modular-design adds testability
- `architecture` - Layer boundaries; modular-design is unit-level within a layer
- `design-patterns` - Patterns enabling modularity (Strategy, DI, Adapter)
- `bdd-workflow` - TDD is natural when code is modular
- `refactor` - Transforming monoliths into modular testable units
