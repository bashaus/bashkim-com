// packages/website/src/i18n/pseudo-localize.ts
import {
  type MessageFormatElement,
  parse,
  TYPE,
} from "@formatjs/icu-messageformat-parser";
import type { AbstractIntlMessages } from "next-intl";

const CHAR_MAP: Record<string, string> = {
  a: "ȧ",
  b: "ƀ",
  c: "ƈ",
  d: "ḓ",
  e: "ḗ",
  f: "ƒ",
  g: "ɠ",
  h: "ħ",
  i: "ī",
  j: "ĵ",
  k: "ķ",
  l: "ŀ",
  m: "ḿ",
  n: "ƞ",
  o: "ǿ",
  p: "ƥ",
  q: "ɋ",
  r: "ř",
  s: "ş",
  t: "ŧ",
  u: "ŭ",
  v: "ṽ",
  w: "ŵ",
  x: "ẋ",
  y: "ẏ",
  z: "ẑ",
  A: "Ȧ",
  B: "Ɓ",
  C: "Ƈ",
  D: "Ḓ",
  E: "Ḗ",
  F: "Ƒ",
  G: "Ɠ",
  H: "Ħ",
  I: "Ī",
  J: "Ĵ",
  K: "Ķ",
  L: "Ŀ",
  M: "Ḿ",
  N: "Ƞ",
  O: "Ǿ",
  P: "Ƥ",
  Q: "Ɋ",
  R: "Ř",
  S: "Ş",
  T: "Ŧ",
  U: "Ŭ",
  V: "Ṽ",
  W: "Ŵ",
  X: "Ẋ",
  Y: "Ẏ",
  Z: "Ẑ",
};

function transformText(text: string): string {
  const accented = text.replace(/[a-zA-Z]/g, (ch) => CHAR_MAP[ch] ?? ch);
  const padLength = Math.ceil(text.length * 0.35);
  return `${accented}${"~".repeat(padLength)}`;
}

function walkAst(elements: Array<MessageFormatElement>): string {
  return elements
    .map((el) => {
      switch (el.type) {
        case TYPE.literal:
          return transformText(el.value);
        case TYPE.argument:
          return `{${el.value}}`;
        case TYPE.number:
        case TYPE.date:
        case TYPE.time: {
          let formatType: string;
          if (el.type === TYPE.number) {
            formatType = "number";
          } else if (el.type === TYPE.date) {
            formatType = "date";
          } else {
            formatType = "time";
          }
          const style = el.style ? `, ${el.style}` : "";
          return `{${el.value}, ${formatType}${style}}`;
        }
        case TYPE.plural:
        case TYPE.select: {
          const prefix =
            el.type === TYPE.plural
              ? `${el.value}, plural,`
              : `${el.value}, select,`;
          const options = Object.entries(el.options)
            .map(([key, opt]) => `${key} {${walkAst(opt.value)}}`)
            .join(" ");
          return `{${prefix} ${options}}`;
        }
        case TYPE.pound:
          return "#";
        case TYPE.tag:
          return `<${el.value}>${walkAst(el.children)}</${el.value}>`;
      }
    })
    .join("");
}

// 1. Transforms a single ICU string
export function pseudolocalizeICU(message: string): string {
  const ast = parse(message);
  return `[${walkAst(ast)}]`;
}

// 2. Recursively walks your YAML/JSON message tree and calls pseudolocalizeICU
export function pseudolocalizeMessages(
  messages: AbstractIntlMessages,
): AbstractIntlMessages {
  const result: AbstractIntlMessages = {};

  for (const [key, value] of Object.entries(messages)) {
    if (typeof value === "string") {
      try {
        result[key] = pseudolocalizeICU(value);
      } catch {
        // Fallback if a string isn't valid ICU syntax
        result[key] = `[${transformText(value)}]`;
      }
    } else if (value !== null && typeof value === "object") {
      result[key] = pseudolocalizeMessages(value);
    }
  }

  return result;
}
