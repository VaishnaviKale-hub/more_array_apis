const pick = function (object, keys) {
  const obj = {};

  for (const key of keys) {
    if (key in object) {
      obj[key] = object[key];
    }
  }
  return obj;
};

module.exports = { pick };
