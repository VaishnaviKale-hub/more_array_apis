const dropWhile = function (items, predicate) {
  return items.reduce((acc, item, index) => {
    if (!predicate(item)) return items.slice(index);
    return acc;
  }, []);
};

module.exports = { dropWhile };
