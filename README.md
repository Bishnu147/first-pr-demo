# first-pr-demo

A tiny sandbox repo for practicing the GitHub pull request workflow.

## What's here

`strings.js` exports a couple of small string helpers:

- `titleCase(str)` — capitalizes the first letter of each word
- `slugify(str)` — turns a string into a URL-friendly slug

## Usage

```js
const { titleCase, slugify } = require('./strings');

titleCase('hello world'); // "Hello World"
slugify('Hello World!');  // "hello-world"
```

## Testing

Run the tests with:

```bash
node strings.test.js
```
