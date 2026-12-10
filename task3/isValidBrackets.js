function isValidBrackets(str) {
  if (str.length % 2 !== 0) {
    return false;
  }

  const stack = [];
  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{',
  };

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (char === '(' || char === '[' || char === '{') {
      stack.push(char);
    } else {
      const lastOpen = stack.pop();

      if (lastOpen !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}
