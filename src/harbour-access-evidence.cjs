'use strict';
const {distanceNM}=require('./navigation.cjs');
function inspect(data,result){
 if(!result.points?.length||!result.anchors||!result.accesses)return [];
 const terminals=data.features.filter(f=>f.properties?.amenity==='ferry_terminal'&&f.geometry?.type==='Point');
 const ways=data.features.filter(f=>result.sourceWayIds?.includes(f.id));
 return result.accesses.map((access,i)=>{
  const candidates=terminals.map(f=>{const coordinate={lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0]},id=f.id?.startsWith('node/')?Number(f.id.slice(5)):null;
   const shared=id!==null&&ways.some(w=>w.properties?.sourceNodeIds?.some((n,j)=>n===id&&distanceNM(access,{lat:w.geometry.coordinates[j][1],lon:w.geometry.coordinates[j][0]})<.000001));
   return {sourceId:f.id,name:f.properties.name||null,coordinate,distanceFromRouteEndpointNM:distanceNM(access,coordinate),sharedSourceNode:shared};
  }).filter(t=>t.distanceFromRouteEndpointNM<=.5).sort((a,b)=>Number(b.sharedSourceNode)-Number(a.sharedSourceNode)||a.distanceFromRouteEndpointNM-b.distanceFromRouteEndpointNM);
  const terminal=candidates[0]||null,gap=distanceNM(result.anchors[i],access);
  return {anchor:{...result.anchors[i]},routeEndpoint:{...access},operatorGapNM:gap,status:gap<=.001?'COINCIDENT_WITH_MAPPED_FERRY_GEOMETRY':'UNRESOLVED_HARBOUR_TRANSFER',terminal,terminalConnection:terminal?.sharedSourceNode?'SHARED_OSM_NODE':terminal?'NEARBY_TERMINAL_NOT_CONNECTED':'NO_MAPPED_TERMINAL_WITHIN_SEARCH_RADIUS',searchRadiusNM:.5,verifiedNavigable:false,reason:gap>.001?'No connected harbour approach is established between the operator coordinate and this source endpoint.':'Geometric coincidence does not establish depth, restrictions or vessel suitability.'};
 });
}
module.exports={inspect};
