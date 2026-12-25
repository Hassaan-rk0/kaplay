import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addScriptTag({ path: "dist/kaplay.js" });
});

test("getTilePath() returns null when the start tile is walled in", async ({ page }) => {
    const result = await page.evaluate(() => {
        const k = kaplay({ global: false });
        const level = k.addLevel([" # ", "#  ", "   "], {
            tileWidth: 10,
            tileHeight: 10,
            tiles: { "#": () => [k.tile({ isObstacle: true })] },
        });
        const agent = level.spawn([k.pos(0, 0), k.agent()], k.vec2(0, 0))!;
        agent.setTarget(k.vec2(25, 5));
        return {
            path: level.getTilePath(k.vec2(0, 0), k.vec2(2, 0)),
            reachable: agent.isTargetReachable(),
        };
    });

    expect(result).toEqual({ path: null, reachable: false });
});
