import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildWebpSrcSet,
  defaultSizesForRole,
  toWebpSrc,
  toWidthVariant,
} from "./responsiveImage.ts";

describe("responsiveImage", () => {
  it("convertit jpg → webp", () => {
    assert.equal(toWebpSrc("/img/plombier/essentiel/01-hero.jpg"), "/img/plombier/essentiel/01-hero.webp");
  });

  it("construit les variantes de largeur", () => {
    assert.equal(
      toWidthVariant("/img/x/01-hero.jpg", 800),
      "/img/x/01-hero-w800.webp",
    );
  });

  it("expose un srcSet WebP multi-largeurs", () => {
    const set = buildWebpSrcSet("/img/x/01-hero.jpg");
    assert.ok(set?.includes("01-hero-w480.webp 480w"));
    assert.ok(set?.includes("01-hero-w800.webp 800w"));
    assert.ok(set?.includes("01-hero-w1200.webp 1200w"));
    assert.ok(set?.includes("01-hero.webp 1600w"));
  });

  it("fournit des sizes adaptés au rôle", () => {
    assert.match(defaultSizesForRole("card"), /360px/);
    assert.match(defaultSizesForRole("hero"), /560px|42vw/);
  });
});
