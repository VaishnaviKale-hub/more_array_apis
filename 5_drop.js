const drop = function (items, count) {
  if (count >= items.length) return [];
  return items.filter((element, index) => index > count - 1);
};

module.exports = { drop };
