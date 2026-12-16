const orderBy = function (items, selectValue, direction) {
  if (direction === "asc") {
    return items.toSorted(
      (left, right) => selectValue(left) - selectValue(right),
    );
  }
  return items.toSorted(
    (left, right) => selectValue(right) - selectValue(left),
  );
};

console.log(orderBy(["ant", "elephant", "cat"], (word) => word.length, "desc"));
console.log(orderBy([4, 2, 6, 8], (num) => num, "asc"));

module.exports = { orderBy };
