const step0 = new Set(["unknown"]);

const step1 = new Set([...step0, "boolean", "true", "false"]);

const step2 = new Set([
  ...step1,
  "number",
  "-0", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "-1", "3.14", "2.718", "NaN", "Infinity", "-Infinity",
]);

const step3 = new Set([
  ...step2,
  "string",
  "'A'", "'B'", "'C'", "'D'", "'E'", "'F'", "'G'", "'H'", "'I'",
  "'J'", "'K'", "'L'", "'M'", "'N'", "'O'", "'P'", "'R'", "'S'",
  "'T'", "'U'", "'V'", "'W'", "'X'", "'Y'", "'Z'",
  "'Jules'",
  "`Jules ${string}`",
  "'Jules Blom'", "'Jules '", "'Jules Verne'", "'Jules Deelder'",
  "`Hello ${string}`",
  "'Hello World'", "'Hello TypeScript'",
]);

const step4 = new Set([
  ...step3,
  "null", "undefined",
]);

const step5 = new Set([
  ...step4,
  "void", "__void_spacer",
]);

const step6 = new Set([
  ...step5,
  "{}",
]);

const step7 = new Set([
  ...step6,
  "object",
  "Date", "RegExp", "Map", "Set", "Promise", "Error",
  "Array",
  "Function",
  "Plain Object",
]);

const step8 = new Set([
  ...step7,
  "Record<PropertyKey, never>",
  "{ readonly x: number }",
  "{ x: number }",
  "{ x: number,\ny: string }",
  "{ x: 100 }",
]);

const step9 = new Set([
  ...step8,
  "string[]",
  "Array<Date>",
]);

const step10 = new Set([
  ...step9,
  "readonly string[]",
]);

const step11 = new Set([
  ...step10,
  "Tuple",
  "[]",
  "[1, 2, 3]",
  "[lat: number,\nlong: number]",
  "type A = [lat: number,\nlong: number,\nalti?: number]",
  "[number, ...number[]]",
  "[string, number?]",
]);

const step12 = new Set([
  ...step11,
  "readonly [lat: number,\nlong: number]",
]);

const step13 = new Set([
  ...step12,
  "() => void",
  "(x: number) => number",
  "Component(props: Props)\n => ReactNode",
]);

const step14 = new Set([
  ...step13,
  "never",
]);

const step15 = new Set([
  ...step14,
  "bigint",
  "0n", "1n", "-1n",
  "symbol",
  "unique symbol",
  "Symbol('unique')", "Symbol.iterator",
]);

export const STEPS = [
  {
    id: "unknown",
    title: "unknown \u2014 the universal set",
    text: "Every type in TypeScript lives inside unknown. It's the outermost circle \u2014 the set that contains everything.",
    nodes: step0,
  },
  {
    id: "boolean",
    title: "boolean \u2014 exactly two values",
    text: "A type is just a set of values. boolean contains exactly two: true and false. That's the whole set \u2014 you're looking at every possible boolean.",
    nodes: step1,
  },
  {
    id: "number",
    title: "number \u2014 an infinite set",
    text: "Same pattern, but infinite. Every number literal is a subset of number \u2014 a circle within a circle. And yes, NaN is a number. So is Infinity. The type number is the set of every value JavaScript's Number produces \u2014 including the weird ones.\n\nThis is the rule: if one circle is inside another, the inner type is assignable to the outer one. Every \u201CType 'X' is not assignable to type 'Y'\u201D error is a spatial question \u2014 is X inside Y?",
    nodes: step2,
  },
  {
    id: "string",
    title: "string \u2014 with literals and templates",
    text: "String literals like 'hello' are subsets of string. Template literal types like `Hello ${string}` are subsets too \u2014 and their concrete instances live inside them.",
    nodes: step3,
  },
  {
    id: "null-undefined",
    title: "null and undefined",
    text: "Single-value types \u2014 sets with exactly one element each. These two stand alone, outside the primitives.",
    nodes: step4,
  },
  {
    id: "void",
    title: "void \u2014 not an alias for undefined",
    text: "void is not undefined \u2014 it's a larger set that contains undefined. undefined extends void, but not the other way around. A function returning void can return undefined, but you can't use a void value where undefined is expected.",
    nodes: step5,
  },
  {
    id: "empty-object",
    title: "{} \u2014 any value that is defined",
    text: "The {} type doesn't mean \"empty object\" \u2014 it means any non-nullish value. Why? Structural typing: a type is compatible with {} if it has all of {}'s properties. {} has zero properties, so there's nothing to be incompatible with.\n\nStrings, numbers, booleans, arrays, functions \u2014 all inside {}. Only null and undefined are outside.",
    nodes: step6,
  },
  {
    id: "object",
    title: "object \u2014 the non-primitives",
    text: "object is the set of everything that isn't a primitive. Arrays, functions, dates, plain objects \u2014 they all live here. It's a strict subset of {} because primitives like number and string are in {} but not in object.",
    nodes: step7,
  },
  {
    id: "object-types",
    title: "Object types \u2014 more keys, smaller set",
    text: "Here's where it gets counterintuitive: { x: number, y: string } is inside { x: number }, not the other way around. More properties means fewer possible values \u2014 a smaller set.\n\nAnd readonly matters: { readonly x: number } is a wider type than { x: number }. Dropping a constraint makes the set bigger.\n\nWhether you write these as a type alias or an interface, the set is the same. We won't get into the differences here \u2014 for the hierarchy, they're identical.",
    nodes: step8,
  },
  {
    id: "arrays",
    title: "Arrays \u2014 subtypes of Array",
    text: "string[] and Array<Date> are specific array types \u2014 they sit inside Array. A string[] is a narrower set than Array: it only contains arrays where every element is a string.",
    nodes: step9,
  },
  {
    id: "readonly-arrays",
    title: "readonly arrays \u2014 wider, not narrower",
    text: "readonly string[] is a superset of string[], not a subset. A mutable array is assignable to a readonly one \u2014 you're just promising not to mutate it. But not the reverse: a readonly array can't go where mutation is expected.",
    nodes: step10,
  },
  {
    id: "tuples",
    title: "Tuples \u2014 fixed-length arrays",
    text: "Tuples are arrays with a known length and types at each position. They're subtypes of Array \u2014 more specific, so they sit inside. [number, string] is inside Array, just like 42 is inside number.",
    nodes: step11,
  },
  {
    id: "readonly-tuples",
    title: "readonly tuples",
    text: "Same pattern: readonly [number, number] contains its mutable counterpart. Adding readonly makes the set bigger \u2014 it accepts both mutable and immutable tuples.",
    nodes: step12,
  },
  {
    id: "functions",
    title: "Function types",
    text: "Every function type is a subtype of Function. The signature narrows the set: () => void is a smaller set than Function, and (x: number) => number is smaller still.",
    nodes: step13,
  },
  {
    id: "never",
    title: "never \u2014 the empty set",
    text: "The bookend to unknown. If unknown contains everything, never contains nothing \u2014 zero values, the empty set.\n\nLook at the circle pack. never is a subtype of every other type \u2014 it sits at the very bottom of the hierarchy. A set with zero elements can't violate any constraint, so it fits inside every circle. You can assign never to any type. But nothing is assignable to never \u2014 no value exists that belongs to the empty set.",
    nodes: step14,
    highlight: ["never"],
  },
  {
    id: "never-in-practice",
    title: "never in practice",
    text: "When does never show up? When TypeScript narrows away all possibilities. If you check every case in a switch, the default branch has type never \u2014 there's nothing left.\n\nA function that always throws returns never. An infinite loop returns never. No value ever comes back, so the return type is the empty set.",
    nodes: step14,
  },
  {
    id: "bonus",
    title: "bonus \u2014 bigint and symbol",
    text: "The hierarchy is complete. But there are a few more types hiding in the corners.\n\nbigint is like number but for arbitrarily large integers \u2014 0n, 1n, -1n are bigint literals. symbol is the type for Symbol values. unique symbol is a subtype of symbol \u2014 each one is a distinct, narrower type, like string literals are to string.",
    nodes: step15,
  },
  {
    id: "any",
    title: "Now\u2026 where does any fit?",
    text: "It doesn't.\n\nany breaks the hierarchy. It's simultaneously assignable to everything and everything is assignable to it. It's both a supertype and a subtype of every type \u2014 which is impossible in set theory. There's no circle that is both inside and outside every other circle.\n\nany is an escape hatch from the type system, not a part of it. That's why it's not in the circle pack. It was never supposed to be here.",
    nodes: null,
  },
];
