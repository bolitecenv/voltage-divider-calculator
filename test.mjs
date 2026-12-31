import assert from 'node:assert/strict';
import {calculate} from './calculate.mjs';
const a={vin:5,r1:10000,r2:10000};
assert.equal(calculate(a).vout,2.5);
assert.ok(Math.abs(calculate({...a,load:10000}).vout-5/3)<1e-10);
assert.throws(()=>calculate({...a,r1:0}));
