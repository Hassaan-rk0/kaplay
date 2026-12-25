import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addScriptTag({ path: "dist/kaplay.js" });
});

test("level.raycast() hits an obstacle on non-square tiles", async ({ page }) => {
    const result = await page.evaluate(() => {
        const k = kaplay({ global: false });
        const level = k.addLevel(["    ", "    ", "    ", "  # "], {
            tileWidth: 10,
            tileHeight: 20,
            tiles: { "#": () => [k.tile({ isObstacle: true })] },
        });
        const hit = level.raycast(k.vec2(25, 10), k.vec2(0, 60));
        return hit && { x: hit.point.x, y: hit.point.y, f: hit.fraction };
    });

    expect(result?.x).toBeCloseTo(25);
    expect(result?.y).toBeCloseTo(60);
    expect(result?.f).toBeCloseTo(50 / 60);
});
