const assert = require("node:assert");
const { describe, it } = require("node:test");
const { isEven, partitionBy } = require("./1_partition_by");
const { orderBy } = require("./2_order_by");

describe("Partition by", () => {
  it("should return partitioned array by odd and even", () => {
    assert.deepStrictEqual(partitionBy([1, 3, 2, 4, 5], isEven), [
      [1, 3],
      [2, 4],
      [5],
    ]);
  });

  it("should return empty array", () => {
    assert.deepStrictEqual(partitionBy([], isEven), []);
  });
});

describe("order by", () => {
  it("should return descending ordered array ", () => {
    assert.deepStrictEqual(
      orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"),
      ["elephant", "ant", "cat"],
    );
  });

  it("should return ascending ordered array ", () => {
    assert.deepStrictEqual(
      orderBy([3, 5, 6, 1], (num) => num, "asc"),
      [1, 3, 5, 6],
    );
  });

  it("should return empty array", () => {
    assert.deepStrictEqual(
      orderBy([], (num) => num, "asc"),
      [],
    );
  });
});
