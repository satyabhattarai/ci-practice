const {test} = require('node:test');
const assert = require('node:assert');

const { add } = require ('./add'); 

test('add(2,3) should return 5', () => {
assert.strictEqual(add(2,3), 6);
}); 
