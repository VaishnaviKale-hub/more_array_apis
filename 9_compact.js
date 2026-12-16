const compact = function (items) {
  return items.filter((item) => Boolean(item));
};

module.exports = { compact };
