const intersection = function (items, excludedItems) {
  return items.filter((element) => excludedItems.includes(element));
};

module.exports = { intersection };
