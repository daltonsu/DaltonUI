import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Button, DateTimeRangePicker, DaltUIProvider } from "dalton-ui";

const html = renderToString(
  createElement(
    DaltUIProvider,
    null,
    createElement(Button, null, "SSR works"),
    createElement(DateTimeRangePicker, {
      value: { from: "", to: "" },
      onChange() {},
    }),
  ),
);
assert.match(html, /SSR works/);
assert.match(html, /--theme-primary/);
console.log("Installed-package Node import and SSR passed.");
