const distinct = function (items) {
  return items.reduce((acc, item) => {
    if (!acc.includes(item)) {
      acc.push(item);
    }
    return acc;
  }, []);
};

module.exports = { distinct };
