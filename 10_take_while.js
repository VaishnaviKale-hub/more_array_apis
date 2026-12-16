const takeWhile = function (items, predicate) {
  const array = [];

  for (const item of items) {
    if (!predicate(item)) return array;
    array.push(item);
  }
  return array;
};

module.exports = { takeWhile };
