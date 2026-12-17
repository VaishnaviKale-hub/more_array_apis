const intersection = function (items, secondItems) {
  return items.reduce((acc, item) => {
    if (secondItems.includes(item) && !acc.includes(item)) acc.push(item);
    return acc;
  }, []);
};

module.exports = { intersection };
