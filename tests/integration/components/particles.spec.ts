import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addScriptTag({ path: "dist/kaplay.js" });
});

test("particles() without lifeTime keeps drawing after one second", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
        if (message.type() === "error") errors.push(message.text());
    });

    await page.evaluate(() => {
        const k = kaplay({ global: false });
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 4;
        k.loadSprite("dot", canvas.toDataURL());

        return new Promise<void>(resolve => {
            k.onLoad(() => {
                const particles = k.add([
                    k.pos(10, 10),
                    k.particles(
                        {
                            max: 2,
                            texture: k.getSprite("dot")!.data!.frames[0].tex,
                            quads: [k.quad(0, 0, 1, 1)],
                        },
                        { direction: 0, spread: 0 },
                    ),
                ]);
                particles.emit(2);
                setTimeout(resolve, 1500);
            });
        });
    });

    expect(errors).toEqual([]);
});
