# Types as a Circle Pack

A scrollytelling visualization of the TypeScript type hierarchy to develop the necessary intuition for assignability.

**The hierarchy defines the assignability.**

## Concept

Every `Type 'X' is not assignable to type 'Y'` error has a spatial answer:
is circle X inside circle Y? If not, it's not assignable. The circle pack makes
this immediate and intuitive.

Assignability is the thread connecting every step of the scrollytelling. As
each type is introduced, the rule demonstrates itself visually — no abstract
explanation needed.

Core insight: **"outer circle wins"** for union reduction. `number | 42`
collapses to `number` because `42` is already inside `number`. The visual makes
this self-evident.

Inspired by the assignability framing from type-level-typescript.com:

> "A is assignable to B" means "the set B includes all values within the set A"

## Current State

Downloaded Observable notebook (`b990d3cabad287da@529.js`). Uses D3 circle pack
with a manually curated `flare` data tree. Runs via `index.html` + Observable
runtime.

## Plan: Scrollytelling

Gradually reveal the circle pack as the user scrolls, introducing each type in
sequence. The full hierarchy is the destination — each scroll step adds to it.

### Content sequence

1. `unknown` — the root, the outermost circle, contains everything
2. `null` and `undefined` (and `void`) — outside `{}`, not assignable to it
3. `boolean` — with `true` and `false` inside
4. Primitive types — `number`, `bigint`, `symbol`
5. `string` — with literal strings inside
6. Template literal types — subtypes of `string`, show containment
7. `object` — the non-primitive container
8. Empty object type `{}` — anything that's not null/undefined
9. Object types with keys (including `readonly`)
10. `Arrays` (including `readonly`)
11. `Tuples` (including `readonly`)
12. `Function` base type, then function types with parameters and returns
13. `never` — the empty set, subtype of everything, the tiny dot at the bottom

### Key design decisions

- **`any` is absent** — intentionally. It doesn't fit the set hierarchy (it's
  simultaneously supertype and subtype of everything). This is the "trick
  question" the visualization implicitly poses.
- **`void ⊃ undefined`** — show `undefined` as a circle inside `void`. Give
  `void` a small own-size (e.g. `size: 20`) so it's visibly larger than
  `undefined` without wasted space.
- **`unique symbol`** — add as a subtype of `symbol`, with `Symbol.iterator`
  and `Symbol('unique')` as children of `unique symbol`.
- Dashed strokes on internal circles (except `boolean`) to distinguish
  container types from leaf types.

### Three-phase structure

1. **Orient** (passive) — scrollytelling builds the full circle pack. Learner watches, reads, absorbs the spatial metaphor.
2. **Confirm** (low stakes) — inline yes/no questions after each type is introduced. Builds confidence, tests that the metaphor landed.
3. **Practice** (high agency) — dedicated practice area at the end. Real-world types to drag into their most specific home in the circle pack.

### Pedagogy

The design synthesizes three frameworks:
- **Felienne Hermans**: state rules explicitly before asking questions. Don't rely on discovery alone. The assignability rule (`A is assignable to B if A's circle is inside B's circle`) is stated clearly in Phase 1 copy before any question is asked.
- **Montessori**: concrete spatial representation makes the abstract tangible. The circle pack is the confirmation layer, not the primary teacher.
- **ExecuteProgram**: retrieval practice closes the loop. Passive reading creates an illusion of understanding — questions reveal the gaps.

### Practice area design

- **Most specific placement** — learners must drag to the innermost correct circle, not just any valid ancestor. The prompt explicitly says "most specific home."
- **Hints for technically-correct-but-shallow placements** — e.g. dragging `42` to `{}`: "You're right that `42` is assignable to `{}` — but there's a more specific home."
- **Question sequence**: start easy (`42` → `number`) to build confidence with the drag mechanic, increase challenge, save `never` for last (fits everywhere, most specific home is `never` itself — the payoff question).
- Unions, intersections, and conditional types are out of scope for this post — practice types all have a single unambiguous most-specific home.

### Tone

Sharp and opinionated copy, not textbook-dry. The spatial metaphor should do
most of the work — text guides attention, not explains.

## Key Insights (copy material)

### Foundation

- A type is just a set of values
- All types are sets — including `string`, `number`, `boolean`, `unknown`, `never`
- Sets can't contain duplicates → `"a" | "a"` is just `"a"`
- Unions are data structures that join sets together — each type in a union is a "member"

### `never` in unions and intersections

This trips people up when learning TypeScript — worth a dedicated scroll step in both posts.

**In unions:** `A | never = A` — adding an empty set changes nothing. The never
dot disappears into any union. Visually obvious.

**In intersections:** `string & number = never` — circles don't overlap → the
overlap is the empty set → `never`. TypeScript doesn't error; it gives you
`never`. Feels wrong until you see it spatially: of course the overlap of two
non-touching circles is empty, not an error.

Identity rules (the circle pack makes these self-evident):

- `A | never = A`
- `A | unknown = unknown`
- `A & never = never`
- `A & unknown = A`

## Follow-up Posts

### Post 2: Unions

- Highlight multiple circles simultaneously
- Demonstrate reduction: `number | 42` → outer circle wins, inner collapses
- Show how unions relate to assignability
- `never` in a union: the empty circle that disappears

### Post 3: Intersections

- Start with Venn diagram (2–3 types)
- Transition to UpSet plot for 4+ types (teach _why_ UpSet exists)
- Link highlights between UpSet and circle pack
- Show: primitive intersections → `never`, object intersections → merged type
- `never` in an intersection: what happens when circles don't touch

The UpSet explanation could be its own mini-scrollytelling sequence:

1. Show dots (sets)
2. Add connecting lines (intersections)
3. Show size bars
4. Simple type intersection first
5. Build to complex intersections

### Post 5: Variance

Type variance refers to the *direction* of assignability. It isn't a property
of a type — it's a property of **where** a type is placed in a larger structure.

**Covariant** — assignability goes in the same direction as the hierarchy.
- `42 ⊂ number`, so `Promise<42> ⊂ Promise<number>`
- Return types, array elements, Promise — covariant positions
- Containment is preserved through the wrapper

**Contravariant** — assignability goes in the opposite direction.
- `Dog ⊂ Animal`, but `(x: Animal) => void ⊂ (x: Dog) => void` — flipped
- A function accepting any Animal is more general than one accepting only Dog
- Parameter types are contravariant

**Core visualization:** show `Dog ⊂ Animal`. Then wrap in a function parameter —
watch the containment reverse. The circle that was inside is now outside.

**3D view concept:** extend the 2D circle pack into a third dimension to make
variance spatial:
- The 2D plane = the base type hierarchy
- **Covariant wrappers** (Array, Promise, return types) stack circles *upward* —
  same direction, so `Array<Dog>` floats above `Dog`, `Array<Animal>` above
  `Animal`, containment preserved
- **Contravariant wrappers** (function parameters) push circles *downward* —
  opposite direction, containment reversed below the plane

"Up" = goes with the hierarchy. "Down" = goes against it. Variance becomes
literally spatial. Implementation would require Three.js / WebGL — could be an
optional toggle on top of the 2D view.

### Post 4: Conditional Types

`T extends U ? X : Y` is a spatial question answered by the hierarchy: is
circle T inside circle U? The circle pack is still center stage.

**Core visualization:** highlight T and U, animate the containment check, branch
to the result.

**Distributivity as a sorting machine:** when T is a union, the conditional
distributes over each member — each circle passes through the filter gate one by
one, comes out as X or Y, results collected back into a union.

**Payoff — utility types** (conditional types in disguise):
- `Extract<T, U>` — keep the circles inside U, discard the rest
- `Exclude<T, U>` — discard the circles inside U, keep the rest

**`infer`** — pattern matching to extract a type from a structure. More advanced
and not covered here.

## Inspiration

- [Making sense of TypeScript using set theory](https://thoughtspile.github.io/2023/01/23/typescript-sets/)
- [Kit Langton - Visual Types](https://types.kitlangton.com/) A tour-de-force visual intro to TS types!
- type-level-typescript.com by Gabriel Vergnaud — Course that was source of the assignability framing and the set theory mental model for me. Highly recommended!
- https://www.executeprogram.com/courses/everyday-typescript/lessons/the-empty-object-type