'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),{distanceNM}=require('./navigation.cjs');
function load(file){
 if(fs.statSync(file).size>50000000)throw Error('Ferry evidence exceeds 50 MB package limit');
 const bytes=fs.readFileSync(file),data=JSON.parse(bytes);
 if(data.type!=='FeatureCollection'||!Array.isArray(data.features)||!Array.isArray(data.relations)||!/^[a-f0-9]{64}$/i.test(data.sourceSHA256||''))throw Error('Invalid prepared ferry evidence');
 return {data,sha256:crypto.createHash('sha256').update(bytes).digest('hex')};
}
function candidate(data,a,b,knots=6){
 const nodes=new Map(),sources=new Map();
 for(const f of data.features){const p=f.properties||{},g=f.geometry;
  if(p.route!=='ferry'||g?.type!=='LineString'||p.sourceNodeIds?.length!==g.coordinates.length)continue;
  sources.set(f.id,f);let previous=null;
  g.coordinates.forEach((c,i)=>{if(!Number.isFinite(c[0])||!Number.isFinite(c[1])||Math.abs(c[0])>180||Math.abs(c[1])>90)throw Error('Invalid ferry coordinate');const id=String(p.sourceNodeIds[i]),point={lat:c[1],lon:c[0]},old=nodes.get(id);if(old&&distanceNM(old.point,point)>.000001)throw Error('Conflicting OSM node coordinates');if(!old)nodes.set(id,{id,point,edges:[]});if(previous&&previous!==id){const cost=distanceNM(nodes.get(previous).point,point);nodes.get(previous).edges.push({to:id,cost,source:f.id});nodes.get(id).edges.push({to:previous,cost,source:f.id});}previous=id;});
 }
 if(nodes.size>50000)throw Error('Ferry graph exceeds bounded research limit');
 const nearest=p=>[...nodes.values()].map(n=>({id:n.id,distance:distanceNM(p,n.point)})).filter(n=>n.distance<=3).sort((x,y)=>x.distance-y.distance||x.id.localeCompare(y.id))[0];
 const from=nearest(a),to=nearest(b);if(!from||!to)return {status:'NO_NEARBY_MAPPED_FERRY',searchRadiusNM:3,verifiedNavigable:false};
 const costs=new Map([[from.id,0]]),parent=new Map(),done=new Set(),queue=[{id:from.id,cost:0}];
 while(queue.length){queue.sort((x,y)=>y.cost-x.cost);const n=queue.pop();if(done.has(n.id))continue;done.add(n.id);if(n.id===to.id)break;for(const edge of nodes.get(n.id).edges){const next=n.cost+edge.cost;if(next<(costs.get(edge.to)??Infinity)){costs.set(edge.to,next);parent.set(edge.to,{id:n.id,source:edge.source});queue.push({id:edge.to,cost:next});}}}
 if(!done.has(to.id))return {status:'DISCONNECTED_FERRY_SOURCE_GRAPH',verifiedNavigable:false,accessDistancesNM:[from.distance,to.distance]};
 const ids=[to.id],used=new Set();while(ids.at(-1)!==from.id){const p=parent.get(ids.at(-1));used.add(p.source);ids.push(p.id);}ids.reverse();
 if(ids.length<2)return {status:'NO_FERRY_TRAVERSAL',verifiedNavigable:false};
 const points=ids.map(id=>nodes.get(id).point),distance=points.slice(1).reduce((n,p,i)=>n+distanceNM(points[i],p),0),features=[...used].map(id=>sources.get(id)),relations=(data.relations||[]).filter(r=>features.some(f=>f.properties.sourceRelations?.includes(r.id)));
 return {status:'MAPPED_FERRY_CANDIDATE_UNVERIFIED',verifiedNavigable:false,points,distanceNM:distance,nominalKnots:knots>0?knots:6,nominalHours:distance/(knots>0?knots:6),anchors:[{lat:a.lat,lon:a.lon},{lat:b.lat,lon:b.lon}],accesses:[points[0],points.at(-1)],accessDistancesNM:[from.distance,to.distance],sourceWayIds:[...used],sourceRelations:relations,publishedFerryInformation:relations.filter(r=>r.tags?.duration).map(r=>({sourceId:r.id,name:r.tags.name||null,duration:r.tags.duration})),limitations:['Exact shared OSM node identities connect source ways; relation membership alone does not','Endpoint gaps are unresolved; no harbour approach or vessel clearance is established','Mapped ferry geometry is supplemental research evidence, not a verified marine course']};
}
function wholeWayAlternatives(data,a,b,knots=6){
 const out=[];
 for(const f of data.features){if(f.properties?.route!=='ferry'||f.geometry?.type!=='LineString'||f.geometry.coordinates.length<2)continue;
  let points=f.geometry.coordinates.map(c=>({lat:c[1],lon:c[0]}));
  if(!points.every(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180))continue;
  const gaps=p=>[distanceNM(a,p[0]),distanceNM(b,p.at(-1))];
  const forward=gaps(points),reverse=gaps([...points].reverse());if(reverse[0]+reverse[1]<forward[0]+forward[1])points.reverse();const accessDistancesNM=gaps(points);if(accessDistancesNM.some(d=>d>3))continue;
  const distance=points.slice(1).reduce((sum,p,i)=>sum+distanceNM(points[i],p),0);if(!distance)continue;
  out.push({status:'MAPPED_FERRY_CANDIDATE_UNVERIFIED',verifiedNavigable:false,attachmentMethod:'WHOLE_SOURCE_WAY_WITH_UNRESOLVED_ACCESS',sourceWayIds:[f.id],sourceName:f.properties.name||null,publishedFerryInformation:[...(f.properties.duration?[{sourceId:f.id,duration:f.properties.duration}]:[]),...(data.relations||[]).filter(r=>f.properties.sourceRelations?.includes(r.id)&&r.tags?.duration).map(r=>({sourceId:r.id,duration:r.tags.duration}))],sourceRelations:(data.relations||[]).filter(r=>f.properties.sourceRelations?.includes(r.id)),points,distanceNM:distance,nominalKnots:knots>0?knots:6,nominalHours:distance/(knots>0?knots:6),anchors:[{lat:a.lat,lon:a.lon},{lat:b.lat,lon:b.lon}],accesses:[points[0],points.at(-1)],accessDistancesNM,limitations:['Complete mapped source way retained; no access connector is fabricated','Operator-to-ferry endpoint gaps remain unresolved; harbour topology and vessel clearance are not established']});
 }
 return out.sort((x,y)=>x.accessDistancesNM.reduce((a,b)=>a+b,0)-y.accessDistancesNM.reduce((a,b)=>a+b,0)).slice(0,32);
}
function assess(file,anchors,knots){if(!file)return {status:'NO_FERRY_PACKAGE_SELECTED',verifiedNavigable:false};try{const {data,sha256}=load(file),initial=candidate(data,anchors[0],anchors[1],knots),alternatives=wholeWayAlternatives(data,anchors[0],anchors[1],knots),result=initial.status==='MAPPED_FERRY_CANDIDATE_UNVERIFIED'||!alternatives.length?initial:{...alternatives[0],nearestNodeAssessment:initial};return {...result,harbourAccess:require('./harbour-access-evidence.cjs').inspect(data,result),alternativeSourceWayIds:alternatives.map(a=>a.sourceWayIds[0]),packageSHA256:sha256,sourceSHA256:data.sourceSHA256,attribution:data.attribution};}catch(e){return {status:'FERRY_EVIDENCE_UNAVAILABLE',verifiedNavigable:false,reason:e.message};}}
module.exports={load,candidate,wholeWayAlternatives,assess};
