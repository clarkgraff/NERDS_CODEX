const test=require('node:test'),a=require('node:assert/strict'),{assess}=require('../src/chart-clearance.cjs');
const vessel={draftWater:4.21,draftAir:30,lengthUnit:'m',underKeel:.5,draftAllowance:.2,airAllowance:1};
test('Chart depths and bridge clearances retain distinct requirements and source evidence',()=>{
 const r=assess([{cell:'A',id:1,layer:'DEPARE',chartedDepthLowerM:4.8},{cell:'A',id:2,layer:'BRIDGE',chartedVerticalClearanceM:30.5}],vessel);
 a.equal(r.status,'POTENTIAL_CLEARANCE_CONFLICT');a.equal(r.requiredDepthM,4.91);a.equal(r.requiredAirClearanceM,31);a.equal(r.checks.length,2);a.equal(r.checks[1].featureId,2);a.equal(r.verified,false);
});
test('Adequate chart-reference values never certify operational clearance; soundings stay point evidence',()=>{
 const r=assess([{layer:'SOUNDG',soundingDepthM:40},{layer:'BRIDGE',chartedVerticalClearanceM:45}],vessel);
 a.equal(r.status,'CLEARANCE_UNRESOLVED');a.equal(r.checks[0].kind,'POINT_DEPTH_ONLY');a.ok(r.checks.every(c=>!c.verified));
});
test('Missing dimensions, missing attributes and feet conversions remain explicit',()=>{
 a.equal(assess([{layer:'BRIDGE',chartedVerticalClearanceM:20}],{}).checks[0].status,'VESSEL_DIMENSION_UNKNOWN');
 a.equal(assess([{layer:'DEPARE',chartedDepthLowerM:null}],vessel).checks.length,0);
 const r=assess([],{draftWater:10,draftAir:100,lengthUnit:'ft',underKeel:1});a.equal(r.requiredDepthM,4.048);a.equal(r.requiredAirClearanceM,30.48);a.equal(r.verified,false);
});
