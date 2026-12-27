'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {SCENARIOS,decide,summarize,FIELDS}=require('./engine.js');
const expected=['standard','stepup','stepup','review','review','stepup'];
test('Six fictional preset cases route as documented',()=>{
  assert.deepEqual(SCENARIOS.map(s=>decide(s).route),expected);
});
test('Independent policy never removes existing review or additional verification',()=>{
  for(const s of SCENARIOS){
    const a=decide(s,'adaptive').route, b=decide(s,'independent').route;
    assert.equal(b,a==='standard'?'stepup':a);
  }
});
test('Every input combination produces an explainable verification route, never payment approval',()=>{
  for(const device of FIELDS.device) for(const phone of FIELDS.phone) for(const intent of FIELDS.intent) for(const journey of FIELDS.journey)
    for(const policy of ['adaptive','independent']){
      const result=decide({device,phone,intent,journey},policy);
      assert.ok(['standard','stepup','review'].includes(result.route));
      assert.ok(result.reasons.length>0 && result.evidence.length===3);
      assert.equal(result.approved,undefined);
      if(phone==='conflicting'||intent==='unestablished')assert.equal(result.route,'review');
    }
});
test('Missing or unfamiliar context does not become an automatic fraud verdict',()=>{
  for(const s of SCENARIOS.filter(s=>s.id==='unavailable'||s.id==='new-device'||s.id==='unknown')){
    assert.equal(decide(s).route,'stepup');
  }
});
test('Workload totals and policy comparisons are calculated from the cases',()=>{
  assert.deepEqual(summarize(SCENARIOS,'adaptive'),{standard:1,stepup:3,review:2});
  assert.deepEqual(summarize(SCENARIOS,'independent'),{standard:0,stepup:4,review:2});
});
test('Invalid values are rejected',()=>{
  assert.throws(()=>decide({...SCENARIOS[0],phone:'forged'}),RangeError);
  assert.throws(()=>decide(SCENARIOS[0],'unknown'),TypeError);
});
