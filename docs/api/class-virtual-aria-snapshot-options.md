---
title: "AriaSnapshotOptions"
description: Reference aria snapshot options for using the Guidepup Virtual Screen Reader to snapshot a DOM environment.
---

Options for creating an ARIA snapshot.

For example, to use the Virtual Screen Reader to snapshot an entire page:

```ts
import { virtual } from "@guidepup/virtual-screen-reader";

test("example snapshot test", () => {
  expect(
    virtual.ariaSnapshot({ container: document.body }),
  ).toMatchInlineSnapshot(`...`);
});
```

To instead use the Virtual Screen Reader to snapshot a particular element (with that element included):

```ts
import { virtual } from "@guidepup/virtual-screen-reader";
import { screen } from "@testing-library/dom";

test("example snapshot test", async () => {
  const container = screen.getByRole("navigation");

  expect(virtual.ariaSnapshot({ container })).toMatchInlineSnapshot(`...`);
});
```

**Contents:**

- [ariaSnapshotOptions.container](./class-virtual-aria-snapshot-options.md#aria-snapshot-options-container)

## ariaSnapshotOptions.container {#aria-snapshot-options-container}

The bounding HTML element to use the Virtual Screen Reader to snapshot.

To use the entire page pass `document.body`.

**Type:** [HTMLElement]

[htmlelement]: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement "HTMLElement"
