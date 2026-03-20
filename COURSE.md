# TypeScript Types, Visually

A mini-course that teaches TypeScript's type system through spatial intuition.
Five interactive posts. One circle pack. Every type error explained.

**The hierarchy defines the assignability.**

## Thesis

Every `Type 'X' is not assignable to type 'Y'` error is a spatial question:
is circle X inside circle Y? The course builds this intuition from scratch,
then applies it to unions, intersections, conditional types, and variance.

By the end, learners have a mental map of the entire type system — not
memorized rules, but a spatial model they can query on the fly.

## Audience

Intermediate TypeScript developers who:
- Can write TS day-to-day but get tripped up by type errors
- Have seen `Type 'X' is not assignable to type 'Y'` enough times to be
  frustrated
- Want to understand the *why*, not just fix the red squiggly

Not beginners (they need to learn syntax first). Not experts (they already
have the mental model). The sweet spot is 6 months to 3 years of TS experience.

## Structure

Five posts, each building on the same circle pack foundation.

### Post 1: The Type Hierarchy (FREE)

**The hook. The shareable thing. The ad for the rest of the course.**

Scrollytelling that gradually reveals the full TypeScript type hierarchy as a
circle pack (Euler diagram). Each scroll step introduces a type and
demonstrates assignability spatially.

#### Content sequence

1. `unknown` — the outermost circle, contains everything
2. `null` and `undefined` (and `void`) — outside `{}`, not assignable to it
3. `boolean` — with `true` and `false` inside
4. Primitive types — `number`, `bigint`, `symbol` (with `unique symbol`)
5. `string` — with literal strings inside
6. Template literal types — subtypes of `string`, show containment
7. `object` — the non-primitive container
8. Empty object type `{}` — anything that's not null/undefined
9. Object types with keys (including `readonly`)
10. Arrays (including `readonly`)
11. Tuples (including `readonly`)
12. Function base type, then function types with parameters and returns
13. `never` — the empty set, the tiny dot at the bottom

#### Three phases

1. **Orient** (passive) — scrollytelling builds the full circle pack. Learner
   watches, reads, absorbs the spatial metaphor.
2. **Confirm** (low stakes) — inline yes/no questions after each type is
   introduced. "Is `42` assignable to `number`?" — look at the circles.
3. **Practice** (high agency) — drag real-world types into their most specific
   home in the circle pack. Start easy (`42` → `number`), increase challenge,
   save `never` for last.

#### Practice area details

- **Most specific placement** — learners must drag to the innermost correct
  circle, not just any valid ancestor.
- **Hints for shallow placements** — e.g. dragging `42` to `{}`: "You're right
  that `42` is assignable to `{}` — but there's a more specific home."
- **Question sequence**: easy → hard → `never` (fits everywhere — the payoff).

### Post 2: Unions (PAID)

How union types relate to the hierarchy.

- Highlight multiple circles simultaneously to show a union
- **"Outer circle wins"** — `number | 42` collapses to `number` because `42`
  is already inside. The reduction is visually self-evident.
- `never` in a union: `A | never = A` — the empty circle disappears
- `unknown` in a union: `A | unknown = unknown` — the outermost circle wins
- Sets can't contain duplicates: `"a" | "a"` is just `"a"`

#### Practice

Given a union type, predict what it reduces to by looking at the circle pack.
"What does `string | 'hello' | number | 42` simplify to?" — highlight the
circles, watch the inner ones get absorbed.

### Post 3: Intersections (PAID)

How intersection types work, and a new visualization for when the circle pack
isn't enough.

- Start with **Venn diagram** for 2–3 types — intuitive, familiar
- `string & number = never` — circles don't overlap → empty set → `never`.
  TypeScript doesn't error; it gives you `never`.
- Object intersections: `{ name: string } & { age: number }` → merged type
  containing both properties
- Transition to **UpSet plot** when Venn breaks down at 4+ types — teach
  *why* UpSet exists through the limitation itself

#### UpSet mini-scrollytelling

1. Show dots (the sets)
2. Add connecting lines (which sets intersect)
3. Show size bars (how large each intersection is)
4. Simple type intersection first
5. Build to complex intersections
6. Link highlights between UpSet plot and circle pack

#### Identity rules (made visual)

- `A | never = A` — union with empty changes nothing
- `A | unknown = unknown` — union with everything is everything
- `A & never = never` — intersection with empty is empty
- `A & unknown = A` — intersection with everything is just you

### Post 4: Conditional Types (PAID)

`T extends U ? X : Y` is a spatial question answered by the hierarchy.

- **Core visualization**: highlight T and U in the circle pack, animate the
  containment check, branch to the result
- **Distributivity as a sorting machine**: when T is a union, each member
  passes through the filter gate one by one — some come out as X, some as Y,
  results collected back into a union
- **Payoff — utility types are conditional types in disguise**:
  - `Extract<T, U>` — keep the circles inside U, discard the rest
  - `Exclude<T, U>` — discard the circles inside U, keep the rest
- `infer` — mentioned as advanced, not covered here

### Post 5: Variance (PAID)

The direction of assignability — the most advanced concept, and the biggest
visual payoff.

- Variance isn't a property of a type — it's a property of **where** a type
  is placed in a larger structure
- **Covariant** — same direction as the hierarchy.
  `Dog ⊂ Animal`, so `Promise<Dog> ⊂ Promise<Animal>`. Containment preserved.
- **Contravariant** — opposite direction.
  `Dog ⊂ Animal`, but `(x: Animal) => void ⊂ (x: Dog) => void`. Flipped.
- **Core visualization**: show `Dog ⊂ Animal`, then wrap in a function
  parameter — watch the containment reverse

#### 3D view

Extend the 2D circle pack into a third dimension:
- The 2D plane = the base type hierarchy
- **Covariant wrappers** (Array, Promise, return types) stack circles
  *upward* — same direction, containment preserved above the plane
- **Contravariant wrappers** (function parameters) push circles *downward* —
  opposite direction, containment reversed below the plane

"Up" = goes with the hierarchy. "Down" = goes against it.

Implementation: Three.js / WebGL. Could be an optional toggle or a
scroll-triggered camera tilt from 2D to 3D.

## Pedagogy

The design synthesizes three frameworks:

- **Felienne Hermans** — state rules explicitly before asking questions.
  The assignability rule is stated clearly before any question is asked.
  Don't rely on discovery alone.
- **Montessori** — concrete spatial representation makes the abstract
  tangible. The circle pack is the material. The learner manipulates it.
- **ExecuteProgram** — retrieval practice closes the loop. Passive reading
  creates an illusion of understanding. Questions reveal the gaps.

### Design principles

- Each post follows Orient → Confirm → Practice
- The circle pack is the persistent artifact — always visible, always
  the reference point
- Copy is sharp and opinionated, not textbook-dry. The spatial metaphor
  does the heavy lifting; text guides attention.
- `any` is intentionally absent — it doesn't fit the set hierarchy. This
  is the "trick question" the visualization implicitly poses.

## Key design decisions

- **Euler diagram, not Venn** — the circle pack shows only relationships
  that actually exist (containment, separation). No spurious overlaps.
- **`void ⊃ undefined`** — `undefined` as a circle inside `void`, with
  `void` slightly larger to represent the conceptual gap.
- **`unique symbol`** — subtype of `symbol`, containing `Symbol.iterator`
  and `Symbol('unique')`.
- **Readonly containment** — `string[]` inside `readonly string[]`,
  mutable tuples inside readonly tuples, `{ x: number }` inside
  `{ readonly x: number }`. Mutable is always the subtype.
- **Dashed strokes** on internal circles (except `boolean`) to distinguish
  container types from leaf types.

## Pricing

- **Post 1: FREE** — the circle pack scrollytelling is the hook and the
  shareable thing. This is the ad.
- **Posts 2–5: $29 early bird / $49 full price** — one-time purchase,
  lifetime access.
- **Team license: $199** — unlimited seats, same content.

### Launch strategy

1. Publish Post 1 free. Let it spread on Twitter/X, HN, r/typescript.
2. Offer $29 early bird to first 200 buyers. Creates urgency, generates
   social proof.
3. Move to $49 after early bird sells out.
4. Each subsequent post launch is a new distribution moment — people who
   found Post 1 get notified.

## Tech stack (TBD)

The current prototype is an Observable notebook with D3 circle pack. The
course will need:

- Scrollytelling framework (Scrollama, or custom IntersectionObserver)
- D3 for the circle pack, Venn diagrams, and UpSet plot
- Drag-and-drop for the practice areas
- Three.js / WebGL for the 3D variance visualization (Post 5)
- Payment integration (Stripe, Lemon Squeezy, or Gumroad)
- Email capture for launch list

## Inspiration

- [Kit Langton — Visual Types](https://types.kitlangton.com/) — keyboard-navigated,
  set-notation metaphor, 149 steps. Explains sequentially. Our differentiation:
  the circle pack shows the whole hierarchy at once.
- [type-level-typescript.com](https://type-level-typescript.com) by Gabriel Vergnaud —
  source of the assignability framing and set theory mental model. Uses prose +
  static SVG diagrams. We make it spatial and interactive.
- [Making sense of TypeScript using set theory](https://thoughtspile.github.io/2023/01/23/typescript-sets/)
- [https://www.zhenghao.io/posts/ts-never]
- https://www.zhenghao.io/posts/type-hierarchy-tree
- Dan abramov JS course 


## What makes this different

No existing resource gives you a **spatial map** of the whole type hierarchy
that you can refer back to, query visually, and interact with. That's the
unique thing.

The circle pack is both the teaching tool and the takeaway — after the course,
learners carry a mental image of nested circles. Every future type error
triggers spatial recall, not rule lookup.
