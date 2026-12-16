const dropWhile = function (items, predicate) {
  for (let index = 0; index < items.length; index++) {
    if (!predicate(items[index])) return items.slice(index);
  }
  return [];
};

module.exports = { dropWhile };
