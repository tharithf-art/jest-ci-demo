const add = require('./sum');

test('adds 2 + 3 to equal 5', function () {
  expect(add(2, 3)).toBe(5);
});
