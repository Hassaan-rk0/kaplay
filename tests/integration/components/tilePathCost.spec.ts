import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addScriptTag({ path: "dist/kaplay.js" });
});

test("getTilePath() goes around costly tiles when that is cheaper", async ({ page }) => {
    const result = await page.evaluate(() => {
        const k = kaplay({ global: false });
        const level = k.addLevel([" ccc ", "     "], {
            tileWidth: 10,
            tileHeight: 10,
            tiles: { c: () => [k.tile({ cost: 3 })] },
        });
        return level.getTilePath(k.vec2(0, 0), k.vec2(4, 0))?.map(p => p.y);
    });

    expect(result).toEqual([0, 1, 1, 1, 1, 1, 0]);
});
