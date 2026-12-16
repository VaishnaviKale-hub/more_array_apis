const intersection = function (items, secondItems) {
  const unique = [];

  for (const item of items) {
    if (secondItems.includes(item) && !unique.includes(item)) {
      unique.push(item);
    }
  }

  return unique;
};

module.exports = { intersection };
