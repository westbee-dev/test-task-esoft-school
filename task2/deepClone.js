function deepClone(obj) {
  const seen = new WeakMap();

  function clone(value) {
    if (value === null || typeof value !== 'object') {
      return value;
    }

    if (seen.has(value)) {
      return seen.get(value);
    }

    if (value instanceof Date) {
      return new Date(value.getTime());
    }

    if (value instanceof Map) {
      const copy = new Map();
      seen.set(value, copy);
      value.forEach((val, key) => {
        copy.set(clone(key), clone(val));
      });
      return copy;
    }

    if (value instanceof Set) {
      const copy = new Set();
      seen.set(value, copy);
      value.forEach((item) => {
        copy.add(clone(item));
      });
      return copy;
    }

    if (Array.isArray(value)) {
      const copy = [];
      seen.set(value, copy);
      for (let i = 0; i < value.length; i++) {
        copy[i] = clone(value[i]);
      }
      return copy;
    }

    const copy = Object.create(Object.getPrototypeOf(value));
    seen.set(value, copy);

    for (const key of Object.keys(value)) {
      copy[key] = clone(value[key]);
    }

    for (const sym of Object.getOwnPropertySymbols(value)) {
      copy[sym] = clone(value[sym]);
    }

    return copy;
  }

  return clone(obj);
}
