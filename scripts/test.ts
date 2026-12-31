import { test } from "node:test";
import assert from "node:assert/strict";
import {
  sample,
  parse,
  violations,
  solve,
  slots,
  swap,
  historyPush,
  csv,
} from "../src/lib/seating-engine";
test("multiline CSV and escapes", () => {
  let c = sample(0);
  c.people = parse('Name,Group\r\n"Doe, Jane",A\nSam, B');
  assert.equal(c.people[1].group, "B");
  assert.match(csv(c), /"Doe, Jane"/);
});
test("all layouts have unique seats and stay inside room", () =>
  [24, 24, 24, 20, 30, 48, 48, 56, 32].forEach((n, i) => {
    let c = sample(i);
    assert.equal(slots(c).length, n);
    assert.equal(new Set(c.tables.flatMap((q) => q.seatAssignments)).size, n);
    for (let t of c.tables)
      assert(
        t.x >= 0 && t.y >= 0 && t.x + t.width <= 1000 && t.y + t.height <= 680,
      );
  }));
test("rules and deterministic shuffle", () => {
  let c = sample(5);
  c.constraints[0].personBId = "1";
  c.constraints.push({
    id: "2",
    type: "keep-together",
    personAId: "2",
    personBId: "17",
  });
  assert.equal(violations(c).length, 2);
  for (let seed = 1; seed < 30; seed++) {
    let a = solve(c, seed);
    assert.deepEqual(a, solve(c, seed));
    assert.equal(violations(a).length, 0);
  }
});
test("swap and undo", () => {
  let a = sample(0),
    b = structuredClone(a),
    h = historyPush(Array(22).fill(a), a);
  swap(b, [1, 0], [2, 0]);
  assert.equal(b.tables[1].seatAssignments[0], "1");
  assert.equal(h.length, 20);
  assert.equal(h.pop()!.tables[1].seatAssignments[0], "0");
});
test("front row and fill", () => {
  let a = sample(0);
  a.people[22].tag = "front-row";
  assert(solve(a).tables[1].seatAssignments.includes("22"));
  a.tables[1].seatAssignments = [null];
  assert.equal(solve(a, 1, false).tables[1].seatAssignments[0], "0");
});
