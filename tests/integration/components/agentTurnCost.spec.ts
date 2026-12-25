import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addScriptTag({ path: "dist/kaplay.js" });
});

test("agent() keeps turnCost when serializing and repathing", async ({ page }) => {
    const result = await page.evaluate(() => {
        const k = kaplay({ global: false });
        const level = k.addLevel(["   ", "   "], {
            tileWidth: 10,
            tileHeight: 10,
            tiles: {},
        });
        const agent = level.spawn(
            [k.pos(0, 0), k.agent({ turnCost: 5 })],
            k.vec2(0, 0),
        )!;
        agent.setTarget(k.vec2(25, 15));

        const getPath = level.getPath;
        const turnCosts: (number | undefined)[] = [];
        level.getPath = function(from, to, opts) {
            turnCosts.push(opts?.turnCost);
            return getPath.call(this, from, to, opts);
        };
        level.trigger("navigationMapChanged");

        return {
            serialized: (agent.serialize() as any).components.agent.turnCost,
            turnCosts,
        };
    });

    expect(result).toEqual({ serialized: 5, turnCosts: [5] });
});
