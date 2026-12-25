import { expect, test } from "@playwright/test";
import { DecisionTree } from "../../../src/math/ai/decisiontree";

test("learnFromExamples() should classify every training row", () => {
    const rows: number[][] = [];
    for (const x of [0, 1]) {
        for (const y of [0, 1]) {
            for (const z of [0, 1]) rows.push([x, y, z]);
        }
    }
    const outcomes = rows.map(([x, y, z]) => x ? !!z : !!y);
    const data = [0, 1, 2].map(i => rows.map(row => row[i]));

    const tree = DecisionTree.learnFromExamples(
        data,
        ["x", "y", "z"],
        outcomes,
    );

    const results = rows.map(([x, y, z]) => tree.evaluate({ x, y, z }));
    expect(results).toEqual(outcomes.map(String));
});
