/** Reads built HTML and XML with CSS selectors, using the few jQuery-style methods the site tests need. */
import { is, selectAll } from 'css-select';
import type { AnyNode, Element } from 'domhandler';
import { DomUtils, parseDocument } from 'htmlparser2';

class Selection {
  constructor(
    private readonly elements: Element[],
    private readonly options: { xmlMode: boolean },
  ) {}

  get length(): number {
    return this.elements.length;
  }

  [Symbol.iterator](): Iterator<Element> {
    return this.elements.values();
  }

  toArray(): Element[] {
    return [...this.elements];
  }

  slice(start?: number, end?: number): Selection {
    return new Selection(this.elements.slice(start, end), this.options);
  }

  eq(index: number): Selection {
    return this.slice(index, index + 1);
  }

  first(): Selection {
    return this.eq(0);
  }

  each(visit: (index: number, element: Element) => void): void {
    this.elements.forEach((element, index) => visit(index, element));
  }

  /** Like jQuery, leaves out results that are null or undefined. */
  map<T>(read: (index: number, element: Element) => T): { get(): NonNullable<T>[] } {
    const results = this.elements.map((element, index) => read(index, element));
    return { get: () => results.filter((result) => result != null) };
  }

  filter(test: (index: number, element: Element) => boolean): Selection {
    return new Selection(
      this.elements.filter((element, index) => test(index, element)),
      this.options,
    );
  }

  find(selector: string): Selection {
    const found = this.elements.flatMap((element) => selectAll(selector, element, this.options));
    return new Selection([...new Set(found)], this.options);
  }

  /** The nearest match for each element, starting from the element itself. */
  closest(selector: string): Selection {
    const found = this.elements.flatMap((element) => {
      let node: Element | null = element;
      while (node && !is(node, selector, this.options)) {
        node = node.parent && 'name' in node.parent ? node.parent : null;
      }
      return node ?? [];
    });
    return new Selection([...new Set(found)], this.options);
  }

  next(): Selection {
    return new Selection(
      this.elements.flatMap((element) => DomUtils.nextElementSibling(element) ?? []),
      this.options,
    );
  }

  is(selector: string): boolean {
    return this.elements.some((element) => is(element, selector, this.options));
  }

  text(): string {
    return DomUtils.textContent(this.elements);
  }

  /** The first element's attribute, or all of its attributes. */
  attr(): Record<string, string> | undefined;
  attr(name: string): string | undefined;
  attr(name?: string): Record<string, string> | string | undefined {
    const attributes = this.elements[0]?.attribs;
    return name === undefined ? attributes : attributes?.[name];
  }
}

export type Page = (target: string | Element) => Selection;

/** Parses a page and returns a function that selects its elements, or wraps one of them. */
export function load(markup: string, { xml = false } = {}): Page {
  const options = { xmlMode: xml };
  const root = parseDocument(markup, options);
  return (target) =>
    new Selection(typeof target === 'string' ? selectAll<AnyNode, Element>(target, root, options) : [target], options);
}
