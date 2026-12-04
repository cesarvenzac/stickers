import { describe, expect, it } from "vitest";

import { FINISHES, METALS } from "./shaders.ts";
import { METAL_TONES, metalOf } from "./sticker.ts";

describe("Chrome", () => {
  it("comes after the other finishes, so the shader numbers them as it always has", () => {
    expect(FINISHES).toEqual(["paper", "gloss", "holo", "glitter", "glow", "chrome"]);
  });

  it("has a dark, a middle and a light for every metal, darkest first", () => {
    const luma = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
    for (const metal of METALS) {
      const [dark, middle, light] = METAL_TONES[metal].map(luma);
      expect(dark).toBeLessThan(middle);
      expect(middle).toBeLessThan(light);
    }
  });

  it("hands the shader its metal's tones as a matrix, the dark first, and silver for a metal it doesn't know", () => {
    const gold = metalOf("gold");
    expect(gold).toHaveLength(9);
    expect(gold.slice(0, 3).map((c) => Math.round(c * 255))).toEqual([0x3a, 0x24, 0x02]);
    expect(metalOf(undefined)).toEqual(metalOf("silver"));
    expect(metalOf("brass" as never)).toEqual(metalOf("silver"));
  });
});
