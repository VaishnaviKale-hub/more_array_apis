const distinct = function (items) {
  const unique = [];

  for (const item of items) {
    if (!unique.includes(item)) {
      unique.push(item);
    }
  }

  return unique;
};

module.exports = { distinct };
