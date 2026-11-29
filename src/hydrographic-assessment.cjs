'use strict';
const {Geodesic}=require('geographiclib-geodesic');
const {createHash}=require('node:crypto');
const {load}=require('./hydrographic-package.cjs');
const lon=(x,origin)=>origin+((x-origin+540)%360)-180;
function ringContains(p,ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
function cross(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function touches(a,b,c,d){const eps=1e-12;if(Math.max(a[0],b[0])+eps<Math.min(c[0],d[0])||Math.max(c[0],d[0])+eps<Math.min(a[0],b[0])||Math.max(a[1],b[1])+eps<Math.min(c[1],d[1])||Math.max(c[1],d[1])+eps<Math.min(a[1],b[1]))return false;const x=cross(a,b,c),y=cross(a,b,d),u=cross(c,d,a),v=cross(c,d,b);return !((x>eps&&y>eps)||(x< -eps&&y< -eps)||(u>eps&&v>eps)||(u< -eps&&v< -eps));}
function hit(geometry,a,b){
 if(!geometry)return false;const origin=a[0],xy=p=>[lon(p[0],origin),p[1]],line=coords=>coords.slice(1).some((p,i)=>touches(a,b,xy(coords[i]),xy(p)));
 const polygon=rings=>{const rs=rings.map(r=>r.map(xy));return rs.length>0&&([a,b].some(p=>ringContains(p,rs[0])&&!rs.slice(1).some(r=>ringContains(p,r)))||rings.some(line));};
 const nearby=coordinate=>{const p=xy(coordinate),scale=Math.cos((a[1]+b[1])*Math.PI/360),dx=(b[0]-a[0])*scale,dy=b[1]-a[1],px=(p[0]-a[0])*scale,py=p[1]-a[1],t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-t*dx,py-t*dy)*111320<=25;};
 switch(geometry.type){case 'Point':return nearby(geometry.coordinates);case 'MultiPoint':return geometry.coordinates.some(nearby);case 'LineString':return line(geometry.coordinates);case 'MultiLineString':return geometry.coordinates.some(line);case 'Polygon':return polygon(geometry.coordinates);case 'MultiPolygon':return geometry.coordinates.some(polygon);case 'GeometryCollection':return geometry.geometries.some(g=>hit(g,a,b));default:return false;}
}
function geometryPoint(g){return ['Point','MultiPoint'].includes(g?.type);}
function assess(points,directories=[],vessel={}){
 const result={status:'NO_CHART_SELECTED',verifiedClearance:false,geometrySHA256:createHash('sha256').update(JSON.stringify(points)).digest('hex'),sources:[],features:[],errors:[],draftM:require('./vessel.cjs').metres(vessel,'draftWater'),airDraftM:require('./vessel.cjs').metres(vessel,'draftAir'),limitations:['Intersecting chart features are research evidence, not continuous water coverage or navigability','Vertical datum, water level, source currency, uncertainty and margins require validation','Sounding points do not establish continuous depth coverage','Segments sampled at no more than 250m; geometric intersection is approximate']};
 if(!directories.length){result.clearance=require('./chart-clearance.cjs').assess([],vessel);return result;}
 const segments=[];let limited=false;
 for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],line=Geodesic.WGS84.InverseLine(a.lat,a.lon,b.lat,b.lon),count=Math.max(1,Math.ceil(line.s13/250));if(segments.length+count>50000){limited=true;break;}let previous=[a.lon,a.lat];for(let j=1;j<=count;j++){const p=line.Position(line.s13*j/count),next=[lon(p.lon2,previous[0]),p.lat2];segments.push([previous,next]);previous=next;}}
 for(const directory of directories.slice(0,16))try{
  const {manifest,features}=load(directory);result.sources.push({cell:manifest.cell,sha256:manifest.sha256,chartMetadata:manifest.chartMetadata,sourceFiles:manifest.sourceFiles});
  const metadata=manifest.chartMetadata?.[0];
  for(const f of features){if(!segments.some(([a,b])=>hit(f.geometry,a,b)))continue;const p=f.properties||{},entry={cell:manifest.cell,id:f.id,layer:p.sourceLayer,attributes:p,match:geometryPoint(f.geometry)?'WITHIN_APPROX_25M':'INTERSECTS_APPROXIMATE_ROUTE',soundingDepthM:metadata?.DSPM_DUNI===1&&p.sourceLayer==='SOUNDG'&&f.geometry?.type==='Point'&&Number.isFinite(f.geometry.coordinates[2])?f.geometry.coordinates[2]:null,chartedDepthLowerM:metadata?.DSPM_DUNI===1&&Number.isFinite(p.DRVAL1)?p.DRVAL1:null,chartedVerticalClearanceM:metadata?.DSPM_HUNI===1&&Number.isFinite(p.VERCLR)?p.VERCLR:null,assessment:'REQUIRES_DATUM_CURRENCY_AND_CLEARANCE_REVIEW'};result.features.push(entry);if(result.features.length>=5000){limited=true;break;}}
 }catch(e){result.errors.push({directory,reason:e.message});}
 result.status=result.errors.length?'CHART_EVIDENCE_UNAVAILABLE':limited||directories.length>16?'CHART_ASSESSMENT_LIMIT':result.features.length?'CHART_FEATURES_REQUIRE_REVIEW':'NO_INTERSECTING_CHART_FEATURES';
 result.clearance=require('./chart-clearance.cjs').assess(result.features,vessel);
 return result;
}
module.exports={assess,hit};
