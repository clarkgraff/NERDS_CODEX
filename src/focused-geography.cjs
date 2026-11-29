'use strict';
function validatePoints(points){if(!Array.isArray(points)||points.length<2||points.length>128)throw Error('Focused investigation requires 2–128 source coordinates');return points.map(p=>{if(!p||typeof p.lat!=='number'||typeof p.lon!=='number'||!Number.isFinite(p.lat)||!Number.isFinite(p.lon)||Math.abs(p.lat)>90||Math.abs(p.lon)>180)throw Error('Invalid focused geographic coordinate');return {lat:p.lat,lon:p.lon};});}
module.exports={validatePoints};
