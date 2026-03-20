# To Do

## Current post — polish

- Show actual code along the circles! For tuples for example
- Introduce lingo like subset/superset more explicitly
- Template literals glossed over — could use a focused explanation
- `<code>` styling in scroll text
- Minimap on the side
- Label crowding on small circles (tuples, object types with long names)

## Future content — topics that use the circle pack

These are important TypeScript concepts that don't belong in the hierarchy
post but would work well as follow-up content that references the circle pack
as a known tool.

### Structural typing (high priority)

The most important concept we only briefly mention. Deserves its own focused
treatment with viewBox zooming into the object types region.

**How to include:** A short post or interactive aside that zooms into `Plain
Object` → `{ readonly x: number }` → `{ x: number }` → `{ x: number, y:
string }` and walks through *why* more keys = smaller set. Use the viewBox
zoom to frame just these circles.

### `const` vs `let` widening

`const x = 42` gives literal type `42`. `let x = 42` widens to `number`. This
is the hierarchy in daily coding — the literal circle vs the parent circle.
Leads naturally into `as const`.

**How to include:** An aside that highlights a literal circle (e.g. `42`) and
its parent (`number`), showing the widening as "moving from inner circle to
outer circle."

### Excess property checking

Structural typing says `{ x: 1, y: 2 }` is assignable to `{ x: number }`.
But TypeScript rejects it when passing an object literal directly. This is the
#1 thing that seems to contradict "more keys = smaller set."

**How to include:** After the structural typing aside. Frame it as: "the
hierarchy says this should work — and it does, except when TypeScript adds an
extra safety check for fresh object literals."

### `Object` (capital O) vs `object` vs `{}`

Classic confusion. `Object` ≈ `{}` (any non-nullish value). `object` is
non-primitives only. `String` vs `string`, `Number` vs `number` — same trap.

**How to include:** Brief aside in the `{}` or `object` step, or a tooltip.
Not a full step.

### `boolean` is `true | false`

We say "boolean contains exactly two values" but don't say it *is* the union
`true | false`. Important for understanding narrowing, but requires union
knowledge.

**How to include:** Mention in the unions post (Post 2) as the opening example.
Boolean is the simplest union — revisit the circle pack and show it.

## ViewBox zooming

Build a `focus` property on steps that specifies which nodes to zoom into.
CirclePack computes a bounding box around those nodes and animates the viewBox
to frame them. This enables:

- Zooming to `never` (tiny dot)
- Structural typing deep-dive
- `const`/`let` widening aside
- Any future aside that needs a focused view

## Notes

strictNullChecks: we assume it's on. `null` and `undefined` are only assignable
to `unknown`, `any`, and their respective types (plus `undefined` → `void`).
