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
console.log("15 checks passed");
