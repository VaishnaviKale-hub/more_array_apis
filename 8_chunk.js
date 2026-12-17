const chunk = function (items, size) {
  return items.reduce((acc, item, index) => {
    const newArrayLength = Math.ceil(items.length / size);

    if (index === newArrayLength - 1) {
      acc.push(items.slice(index * size));
    } else if (index < newArrayLength - 1) {
      acc.push(items.slice(index * size, index * size + size));
    }

    return acc;
  }, []);
};

console.log(chunk([1, 2, 3, 4, 5], 3));

module.exports = { chunk };
