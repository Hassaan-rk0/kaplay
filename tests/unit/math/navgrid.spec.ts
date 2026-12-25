import { expect, test } from "@playwright/test";
import { vec2 } from "../../../src/math/math";
import { NavGrid } from "../../../src/math/navigationgrid";

const size = { tileWidth: 10, tileHeight: 20 };

test("getPath() should not repeat the first and last tiles", () => {
    const grid = new NavGrid(4, 4, () => true, size);

    expect(grid.getPath(0, 2)).toEqual([0, 1, 2]);
});

test("getWaypointPath() should use the tile height for y", () => {
    const grid = new NavGrid(4, 4, () => true, size);

    const path = grid.getWaypointPath(vec2(5, 10), vec2(5, 70));

    expect(path).toEqual([vec2(5, 10), vec2(5, 30), vec2(5, 50), vec2(5, 70)]);
});

test("getWaypointPath() should return [] when there is no path", () => {
    // Nothing crosses into or out of the third column
    const wall = (a: number, b: number) => a % 4 !== 2 && b % 4 !== 2;
    const grid = new NavGrid(4, 4, wall, size);

    expect(grid.getWaypointPath(vec2(5, 10), vec2(35, 10))).toEqual([]);
});

test("getWaypointPath() should return [] for a point outside the grid", () => {
    const grid = new NavGrid(4, 4, () => true, size);

    expect(grid.getWaypointPath(vec2(5, 10), vec2(45, 10))).toEqual([]);
});
