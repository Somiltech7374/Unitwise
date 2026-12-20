const assert = require("node:assert/strict");
const html = require("node:fs").readFileSync(__dirname + "/index.html", "utf8");
const calc = require("node:vm").runInNewContext(
  html.split("<script>")[1].split("</script>")[0] + ";calculate",
);
const run = (...v) => calc(v.map(String));
const sample = run(50, 30, 2400, 150, 1000);
assert.equal(sample.be, 120);
assert.equal(sample.profit, 60000);
assert.equal(sample.target, 170);
assert.equal(run(1.05, 1, 1, 20, 0).be, 20);
assert.equal(run(3, 0, 10, 2, 0).be, 4);
assert.equal(run(5, 5, 100, 0, 0).be, null);
assert.equal(run(5, 6, 0, 5, 1).target, null);
assert.equal(run(5, 6, 0, 5, 0).profit, -500);
assert.equal(run(0, 0, 0, 0, 0).be, 0);
for (const bad of ["", "-1", "0.001", "Infinity", "1e3"])
  assert.throws(() => run(bad, 0, 0, 0, 0));
assert.throws(() => run(1, 0, 0, 1.5, 0));
const { toolsList, evaluateTool } = require("node:vm").runInNewContext(
  html.split("<script>")[1].split("</script>")[0] +
    ";({toolsList,evaluateTool})",
);
function test(id, ...args) {
  const t = toolsList.find((x) => x.id === id);
  return evaluateTool(t, args.length ? args : t.fields.map((f) => f[1]));
}
assert.equal(new Set(toolsList.map((t) => t.id)).size, 10);
for (const t of toolsList) {
  const o = test(t.id);
  assert.doesNotMatch(JSON.stringify(o), /Infinity|NaN/);
  for (let i = 0; i < t.fields.length; i++) {
    const values = t.fields.map((f) => f[1]);
    values[i] = "";
    assert.throws(() => evaluateTool(t, values));
  }
}
assert.equal(test("breakEven", 45, 30, 2400, 150, 1000).rows[2][1], "-$150.00");
assert.equal(test("margin", 36, 60, 40).rows[1][1], "$60.00");
assert.equal(test("margin", 10, 12, 30).rows[1][1], "$14.29");
assert.equal(test("margin", 0, 0, 10).value, "Undefined");
assert.throws(() => test("margin", 1, 2, 100));
for (const [place, total] of Object.entries({
  "British Columbia": "112.00",
  Alberta: "105.00",
  Quebec: "114.98",
  Ontario: "113.00",
  Manitoba: "112.00",
  Saskatchewan: "111.00",
  "Nova Scotia": "114.00",
  "New Brunswick": "115.00",
  "Prince Edward Island": "115.00",
  "Newfoundland and Labrador": "115.00",
  Yukon: "105.00",
  Nunavut: "105.00",
  "Northwest Territories": "105.00",
}))
  assert.equal(test("tax", place, 100).value, "$" + total);
assert.equal(test("tax", "British Columbia", 0.1).value, "$0.12");
assert.throws(() => test("tax", "Unknown", 100));
assert.equal(test("depreciation").value, "$2,000.00");
const schedule = test("depreciation", 10000, 1000, 5, "Double-declining")
  .table[1];
assert.equal(schedule[0][2], "$4,000.00");
assert.equal(schedule.at(-1)[3], "$1,000.00");
assert.throws(() => test("depreciation", 500, 1000, 4, "Straight-line"));
assert.equal(test("ratios").rows[0][1], "1.3×");
assert.equal(test("ratios", 1, 1, 0, 1, 0).value, "Undefined");
assert.throws(() => test("ratios", 1, 2, 0, 1, 0));
for (const id of ["mortgage", "loan"]) {
  assert.equal(test(id, 1200, 0, 1).value, "$100.00");
  assert.equal(test(id, 1200, 0, 1).rows[0][1], "$0.00");
  assert.equal(test(id).table[1].at(-1).at(-1), "$0.00");
  assert.throws(() => test(id, 1000, 5, 0));
}
assert.equal(test("loan", 10000, 6, 5).value, "$193.33");
assert.equal(test("mortgage", 450000, 4.5, 25).value, "$2,490.63");
assert.equal(test("savings", 100, 50, 0, 2).value, "$1,300.00");
assert.equal(test("savings", 1000, 0, 12, 1).value, "$1,126.83");
assert.equal(test("npv", 100, 110, 10, 1, 0).value, "$0.00");
assert.equal(test("npv", 100, 20, 0, 3, 10).value, "-$30.00");
assert.equal(test("budget").value, "$200.00");
assert.equal(test("budget", 0, 100, 100, 0, 0, 0).value, "-$200.00");
console.log(
  "All 10 calculators passed, including validation and all 13 tax regions.",
);
