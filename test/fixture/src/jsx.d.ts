// Minimal JSX types, so the fixtures type-check without React installed.
declare namespace JSX {
  type Element = object
  type IntrinsicElements = Record<string, Record<string, unknown>>
}
