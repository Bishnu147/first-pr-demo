const assert = require('assert');
const { titleCase, slugify } = require('./strings');

assert.strictEqual(titleCase('hello world'), 'Hello World');
assert.strictEqual(slugify('Hello World!'), 'hello-world');

console.log('All tests passed.');
