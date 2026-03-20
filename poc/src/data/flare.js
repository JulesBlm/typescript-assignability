export const flare = {
  name: "unknown",
  children: [
    { name: "null", size: 100, literal: true },
    {
      name: "void",
      children: [
        { name: "undefined", size: 100, literal: true },
        { name: "__void_spacer", size: 40 },
      ],
    },
    {
      name: "{}",
      children: [
        {
          name: "boolean",
          children: [
            { name: "true", size: 50, literal: true },
            { name: "false", size: 50, literal: true },
          ],
        },
        {
          name: "number",
          children: [
            { name: "-0", size: 10, literal: true },
            { name: "0", size: 10, literal: true },
            { name: "1", size: 10, literal: true },
            { name: "2", size: 10, literal: true },
            { name: "3", size: 10, literal: true },
            { name: "4", size: 10, literal: true },
            { name: "5", size: 10, literal: true },
            { name: "6", size: 10, literal: true },
            { name: "7", size: 10, literal: true },
            { name: "8", size: 10, literal: true },
            { name: "9", size: 10, literal: true },
            { name: "-1", size: 10, literal: true },
            { name: "3.14", size: 10, literal: true },
            { name: "2.718", size: 10, literal: true },
            { name: "NaN", size: 50, literal: true },
            { name: "Infinity", size: 50, literal: true },
            { name: "-Infinity", size: 50, literal: true },
          ],
        },
        {
          name: "bigint",
          size: 100,
          children: [
            { name: "0n", size: 50, literal: true },
            { name: "1n", size: 50, literal: true },
            { name: "-1n", size: 50, literal: true },
          ],
        },
        {
          name: "object",
          children: [
            { name: "Date", size: 50 },
            { name: "RegExp", size: 50 },
            { name: "Map", size: 50 },
            { name: "Set", size: 50 },
            { name: "Promise", size: 50 },
            { name: "Error", size: 50 },
            {
              name: "Array",
              children: [
                {
                  name: "Tuple",
                  children: [
                    { name: "[]", size: 50 },
                    { name: "[1, 2, 3]", size: 50 },
                    {
                      name: "readonly [lat: number,\nlong: number]",
                      children: [
                        {
                          name: "[lat: number,\nlong: number]",
                          size: 100,
                        },
                      ],
                    },
                    {
                      name: "type A = [lat: number,\nlong: number,\nalti?: number]",
                      size: 100,
                    },
                    { name: "[number, ...number[]]", size: 50 },
                    { name: "[string, number?]", size: 50 },
                  ],
                },
                {
                  name: "readonly string[]",
                  children: [{ name: "string[]", size: 50 }],
                },
                { name: "Array<Date>", size: 50 },
              ],
            },
            {
              name: "Function",
              children: [
                { name: "() => void", size: 50 },
                { name: "(x: number) => number", size: 50 },
                {
                  name: "Component(props: Props)\n => ReactNode",
                  size: 80,
                },
              ],
            },
            {
              name: "Plain Object",
              children: [
                {
                  name: "Record<PropertyKey, never>",
                  size: 50,
                },
                {
                  name: "{ readonly x: number }",
                  children: [
                    {
                      name: "{ x: number }",
                      size: 50,
                      children: [
                        { name: "{ x: number,\ny: string }", size: 30 },
                        { name: "{ x: 100 }", size: 50 },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: "symbol",
          children: [
            {
              name: "unique symbol",
              children: [
                { name: "Symbol('unique')", size: 50, literal: true },
                { name: "Symbol.iterator", size: 50, literal: true },
              ],
            },
          ],
        },
        {
          name: "string",
          children: [
            { name: "'A'", size: 10, literal: true },
            { name: "'B'", size: 10, literal: true },
            { name: "'C'", size: 10, literal: true },
            { name: "'D'", size: 10, literal: true },
            { name: "'E'", size: 10, literal: true },
            { name: "'F'", size: 10, literal: true },
            { name: "'G'", size: 10, literal: true },
            { name: "'H'", size: 10, literal: true },
            { name: "'I'", size: 10, literal: true },
            { name: "'J'", size: 10, literal: true },
            { name: "'K'", size: 10, literal: true },
            { name: "'L'", size: 10, literal: true },
            { name: "'M'", size: 10, literal: true },
            { name: "'N'", size: 10, literal: true },
            { name: "'O'", size: 10, literal: true },
            { name: "'P'", size: 10, literal: true },
            { name: "'R'", size: 10, literal: true },
            { name: "'S'", size: 10, literal: true },
            { name: "'T'", size: 10, literal: true },
            { name: "'U'", size: 10, literal: true },
            { name: "'V'", size: 10, literal: true },
            { name: "'W'", size: 10, literal: true },
            { name: "'X'", size: 10, literal: true },
            { name: "'Y'", size: 10, literal: true },
            { name: "'Z'", size: 10, literal: true },
            {
              name: "'Jules'",
              size: 10,
              literal: true,
            },
            {
              name: "`Jules ${string}`",
              children: [
                { name: "'Jules Blom'", size: 50, literal: true },
                { name: "'Jules '", size: 50, literal: true },
                { name: "'Jules Verne'", size: 50, literal: true },
                { name: "'Jules Deelder'", size: 50, literal: true },
              ],
            },
            {
              name: "`Hello ${string}`",
              children: [
                { name: "'Hello World'", size: 50, literal: true },
                { name: "'Hello TypeScript'", size: 50, literal: true },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "never",
      size: 8,
    },
  ],
};
