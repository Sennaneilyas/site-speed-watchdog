import { expect, it } from "vitest";
import en from "../messages/en.json";
import fr from "../messages/fr.json";

/** Turns { Home: { title: "…" } } into ["Home.title"]. */
function keys(value: object, prefix = ""): string[] {
  return Object.entries(value).flatMap(([key, child]: [string, unknown]) =>
    typeof child === "object" && child !== null ? keys(child, `${prefix}${key}.`) : [prefix + key],
  );
}

it("has the same texts in French and English", () => {
  expect(keys(en).sort()).toEqual(keys(fr).sort());
});
