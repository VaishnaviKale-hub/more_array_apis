const dedupe = function (items) {
  return items.reduce((acc, element) => {
    if (acc.at(-1) !== element) {
      acc.push(element);
      return acc;
    }
    return acc;
  }, []);
};

module.exports = { dedupe };
