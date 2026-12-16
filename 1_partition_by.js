const items = [1, 3, 2, 4, 5];
const isEven = (n) => n % 2;

const partitionBy = function (items, selectKey) {
  const array = [];
  if (items.length === 0) return array;
  let group = [items[0]];

  for (let index = 1; index < items.length; index++) {
    if (selectKey(items[index]) === selectKey(group[0])) {
      group.push(items[index]);
    } else {
      array.push(group);
      group = [items[index]];
    }
  }
  array.push(group);
  return array;
};

console.log(partitionBy(items, isEven));

module.exports = {
  isEven,
  partitionBy,
};
