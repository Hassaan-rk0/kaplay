import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addScriptTag({ path: "dist/kaplay.js" });
});

test("getTilePath() can step down into the last row from the last column", async ({ page }) => {
    const result = await page.evaluate(() => {
        const k = kaplay({ global: false });
        const opt = {
            tileWidth: 10,
            tileHeight: 10,
            tiles: { "#": () => [k.tile({ isObstacle: true })] },
        };
        const open = k.addLevel(["   ", "   ", "   "], opt);
        const corridor = k.addLevel(["  ", "# ", "# "], opt);
        return {
            open: open.getTilePath(k.vec2(2, 0), k.vec2(2, 2))?.length,
            corridor: corridor.getTilePath(k.vec2(0, 0), k.vec2(1, 2))?.length,
        };
    });

    expect(result).toEqual({ open: 3, corridor: 4 });
});
