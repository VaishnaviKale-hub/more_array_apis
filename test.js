const assert = require("node:assert");
const { describe, it } = require("node:test");
const { isEven, partitionBy } = require("./1_partition_by");
const { orderBy } = require("./2_order_by");
const { difference } = require("./3_difference");
const { intersection } = require("./4_ intersection");
const { drop } = require("./5_drop");
const { take } = require("./6_take");
const { pick } = require("./7_pick");
const { chunk } = require("./8_chunk");
const { compact } = require("./9_compact");
const { takeWhile } = require("./10_take_while");
const { dropWhile } = require("./11_drop_while");
const { distinct } = require("./12_distinct");
const { dedupe } = require("./13_dedupe");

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

describe("difference", () => {
  it("should return array with elements are not present in second array", () => {
    assert.deepStrictEqual(difference([3, 1, 2, 1], [2, 3]), [1, 1]);
  });
});

describe("intersection", () => {
  it("should return array with elements are present in second array", () => {
    assert.deepStrictEqual(intersection([3, 1, 2, 1], [2, 3]), [3, 2]);
  });

  it("should return array with elements are present in second array", () => {
    assert.deepStrictEqual(intersection([3, 1, 3, 2], [2, 3, 4]), [3, 2]);
  });
});

describe("skip the first count", () => {
  it("should return array with skiped count elements", () => {
    assert.deepStrictEqual(drop([3, 1, 2, 1], 2), [2, 1]);
  });

  it("should return empty array for count greater than array length", () => {
    assert.deepStrictEqual(drop([3, 1, 2, 1], 5), []);
  });
});

describe("take the first count", () => {
  it("should return array with count elements", () => {
    assert.deepStrictEqual(take([3, 1, 2, 1], 2), [3, 1]);
  });

  it("should return  array for count greater than array length", () => {
    assert.deepStrictEqual(take([3, 1, 2, 1], 5), [3, 1, 2, 1]);
  });
});

describe("pick", () => {
  it("should return object with present properties", () => {
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]),
      { name: "Asha", score: 0 },
    );
  });
});

describe("chunk", () => {
  it("should return chunk size arrays by odd and even", () => {
    assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  });

  it("should return chunk size arrays by odd and even", () => {
    assert.deepStrictEqual(chunk([1, 2, 3, 4], 2), [
      [1, 2],
      [3, 4],
    ]);
  });

  it("should return empty array", () => {
    assert.deepStrictEqual(partitionBy([], 2), []);
  });
});

describe("compact", () => {
  it("should return array with truthy values", () => {
    assert.deepStrictEqual(compact([0, "0", false, 2, "", null, "hi", []]), [
      "0",
      2,
      "hi",
      [],
    ]);
  });
});

describe("take while", () => {
  it("should return array till first failure", () => {
    assert.deepStrictEqual(
      takeWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [2, 4],
    );
  });
});

describe("drop while", () => {
  it("should return array after first failure", () => {
    assert.deepStrictEqual(
      dropWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [1, 6],
    );
  });
});

describe("distinct", () => {
  it("should return array with unique elements", () => {
    assert.deepStrictEqual(distinct([3, 1, 3, 2, 1]), [3, 1, 2]);
  });
});

describe("dedupe", () => {
  it("should return array keeping one copy of each run of consecutive equal values ", () => {
    assert.deepStrictEqual(dedupe([1, 1, 2, 2, 1, 1]), [1, 2, 1]);
  });
});
