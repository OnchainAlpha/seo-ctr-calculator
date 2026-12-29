const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () => assert.equal(calculate(20000, 4, 6).delta, 400));
test("half a click rounds up", () => assert.equal(calculate("50", "0", "1").projected, 1));
test("decline yields negative change", () => {
  const r = calculate(20000, 4, 3);
  assert.equal(r.delta, -200);
  assert.equal(r.points, -1);
  assert.equal(r.relative, -25);
});
test("no baseline", () => assert.equal(calculate(10, 0, 50).relative, null));
test("reject empty and out-of-range values", () => {
  for (const t of ["", "100.01", "-1", "1.234", "abc"]) assert.ok(calculate(100, 5, t).error);
  assert.ok(calculate(1.2, 0, 10).error);
});
test("decimal CTR stays precise at high volume", () =>
  assert.equal(calculate(1000000000, 1.05, 1.06).delta, 100000));
