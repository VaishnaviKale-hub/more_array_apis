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

module.exports = { orderBy };
