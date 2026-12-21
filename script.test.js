const test = require("node:test");
const assert = require("node:assert/strict");
const { greet } = require("./script.js");

test("greet() says hello to a name", () => {
  assert.equal(greet("Ali"), "Hello, Ali!");
});
