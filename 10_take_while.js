const takeWhile = function (items, predicate) {
  let status = true;

  // for (const item of items) {
  //   if (!predicate(item)) return array;
  //   array.push(item);
  // }
  // return array;

  return items.reduce((acc, item) => {
    if (!predicate(item)) {
      status = false;
    } else if (status) {
      acc.push(item);
    }

    return acc;
  }, []);
};

module.exports = { takeWhile };
