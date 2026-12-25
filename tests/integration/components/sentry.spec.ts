import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addScriptTag({ path: "dist/kaplay.js" });
});

test("isWithinFieldOfView() limits both sides and follows direction", async ({ page }) => {
    const result = await page.evaluate(() => {
        const k = kaplay({ global: false });
        const sentry = k.add([
            k.pos(0, 0),
            k.sentry(() => [], { direction: k.vec2(1, 0), fieldOfView: 90 }),
        ]);
        const sees = (x: number, y: number) =>
            sentry.isWithinFieldOfView(k.add([k.pos(x, y)]));
        const facingRight = [sees(10, 0), sees(0, -10), sees(-10, -1)];
        sentry.direction = k.vec2(-1, 0);
        const facingLeft = [sees(10, 0), sees(-10, 1), sees(-10, -1)];
        return { facingRight, facingLeft };
    });

    expect(result).toEqual({
        facingRight: [true, false, false],
        facingLeft: [false, true, true],
    });
});

test("sentry() only spots objects inside its field of view", async ({ page }) => {
    const result = await page.evaluate(() => {
        const k = kaplay({ global: false });
        const front = k.add([k.pos(10, 0), "front"]);
        const above = k.add([k.pos(0, -10), "above"]);
        const sentry = k.add([
            k.pos(0, 0),
            k.sentry(() => [front, above], {
                direction: 0,
                fieldOfView: 90,
                checkFrequency: 0.1,
            }),
        ]);
        return new Promise<boolean[]>(resolve => {
            sentry.onObjectsSpotted(objects =>
                resolve([objects.includes(front), objects.includes(above)])
            );
        });
    });

    expect(result).toEqual([true, false]);
});
