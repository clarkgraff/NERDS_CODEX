'use strict';
const {metres}=require('./vessel.cjs');
// Chart-reference comparisons are not tide-corrected operational clearances.
function assess(features,vessel={}){
 const finite=n=>typeof n==='number'&&Number.isFinite(n);
 const margin=k=>finite(vessel[k])&&vessel[k]>=0?vessel[k]:0;
 const draft=metres(vessel,'draftWater'),air=metres(vessel,'draftAir');
 const depthRequired=finite(draft)?draft+margin('underKeel')+margin('draftAllowance'):null;
 const airRequired=finite(air)?air+margin('airAllowance'):null;
 const checks=[];
 for(const f of features){
  const add=(kind,available,required)=>{if(!finite(available))return;checks.push({cell:f.cell,featureId:f.id,layer:f.layer,kind,chartedValueM:available,requiredM:required,chartReferenceMarginM:required===null?null:available-required,status:required===null?'VESSEL_DIMENSION_UNKNOWN':available<required?'CHART_REFERENCE_SHORTFALL':'CHART_REFERENCE_ONLY',verified:false,reason:'Datum compatibility, current water level, source currency and uncertainty are not validated.'});};
  if(['DEPARE','DRGARE'].includes(f.layer))add('DEPTH_AREA',f.chartedDepthLowerM,depthRequired);
  if(f.layer==='SOUNDG')add('POINT_DEPTH_ONLY',f.soundingDepthM,depthRequired);
  if(['BRIDGE','CBLOHD','PIPOHD'].includes(f.layer))add('OVERHEAD_CLEARANCE',f.chartedVerticalClearanceM,airRequired);
 }
 return {status:checks.some(c=>c.status==='CHART_REFERENCE_SHORTFALL')?'POTENTIAL_CLEARANCE_CONFLICT':'CLEARANCE_UNRESOLVED',verified:false,requiredDepthM:depthRequired,requiredAirClearanceM:airRequired,checks,missing:['Continuous depth coverage','Compatible vertical datums and water level','Current chart corrections and uncertainty','Complete bridge/overhead coverage and opening state']};
}
module.exports={assess};
