/**
 * A JSX runtime that renders straight to an HTML string. Components are
 * functions that return `Html`; text is escaped unless it is already `Html`.
 */
export class Html {
  constructor(readonly value: string) {}
}

export type Child = Html | string | number | boolean | null | undefined | Child[];

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escape = (text: string): string => text.replaceAll(/[&<>"]/g, (char) => ESCAPES[char]);

const VOID = new Set(["br", "hr", "img", "input", "link", "meta"]);

function render(child: Child): string {
  if (child instanceof Html) return child.value;
  if (Array.isArray(child)) return child.map(render).join("");
  return child == null || typeof child === "boolean" ? "" : escape(String(child));
}

export function jsx<Props extends object>(
  type: string | ((props: Props) => Html),
  props: Props & { children?: Child },
): Html {
  if (typeof type === "function") return type(props);

  const { children, ...attributes } = props;
  let open = `<${type}`;
  for (const [name, value] of Object.entries(attributes)) {
    if (value === true) open += ` ${name}`;
    else if (typeof value === "string" || typeof value === "number") {
      open += ` ${name}="${escape(String(value))}"`;
    }
  }
  return new Html(VOID.has(type) ? `${open}>` : `${open}>${render(children)}</${type}>`);
}

export const jsxs = jsx;
export const Fragment = ({ children }: { children?: Child }): Html => new Html(render(children));

// oxlint-disable-next-line typescript/no-namespace -- TypeScript finds JSX types through this namespace.
export namespace JSX {
  export type Element = Html;
  export type IntrinsicElements = Record<string, Record<string, unknown>>;
  export interface ElementChildrenAttribute {
    children: unknown;
  }
}
