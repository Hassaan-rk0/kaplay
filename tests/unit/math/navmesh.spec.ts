import { expect, test } from "@playwright/test";
import { vec2 } from "../../../src/math/math";
import { NavMesh } from "../../../src/math/navigationmesh";

test("getWaypointPath() should return [] for a point off the mesh", () => {
    const mesh = new NavMesh();
    mesh.addRect(vec2(0, 0), vec2(10, 10));

    expect(mesh.getWaypointPath(vec2(5, 5), vec2(50, 50), {})).toEqual([]);
    expect(mesh.getWaypointPath(vec2(50, 50), vec2(5, 5), {})).toEqual([]);
});

test("getWaypointPath() should go straight within one polygon", () => {
    const mesh = new NavMesh();
    mesh.addRect(vec2(0, 0), vec2(10, 10));

    const path = mesh.getWaypointPath(vec2(2, 2), vec2(8, 8), {
        type: "edges",
    });

    expect(path).toEqual([vec2(2, 2), vec2(8, 8)]);
});
