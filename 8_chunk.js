const chunk = function (items, size) {
  const array = [];

  for (let i = 0; i < items.length; i += size) {
    array.push(items.slice(i, i + size));
  }
  return array;
};

module.exports = { chunk };
