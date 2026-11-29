"""Read-only OSM ferry evidence extraction; no endpoint snapping or invented joins."""
import argparse, hashlib, json, pathlib, osmium
p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('output');a=p.parse_args()
source=pathlib.Path(a.source);output=pathlib.Path(a.output)
if output.exists():raise SystemExit('Refusing to overwrite existing evidence')
relations={};members={};features=[];rejected=[]
class Relations(osmium.SimpleHandler):
 def relation(self,r):
  if r.tags.get('route')!='ferry':return
  record={'id':'relation/'+str(r.id),'tags':dict(r.tags),'members':[{'type':m.type,'id':m.ref,'role':m.role} for m in r.members]};relations[r.id]=record
  for m in r.members:
   if m.type=='w':members.setdefault(m.ref,[]).append(record['id'])
Relations().apply_file(str(source))
class Geometry(osmium.SimpleHandler):
 def node(self,n):
  if n.tags.get('amenity')=='ferry_terminal' and n.location.valid():features.append({'type':'Feature','id':'node/'+str(n.id),'properties':dict(n.tags),'geometry':{'type':'Point','coordinates':[n.lon,n.lat]}})
 def way(self,w):
  if w.tags.get('route')!='ferry' and w.id not in members:return
  try:coords=[[n.lon,n.lat] for n in w.nodes]
  except osmium.InvalidLocationError:rejected.append('way/'+str(w.id));return
  if len(coords)<2:return
  tags=dict(w.tags);tags.update(route='ferry',sourceRelations=members.get(w.id,[]),sourceNodeIds=[n.ref for n in w.nodes])
  features.append({'type':'Feature','id':'way/'+str(w.id),'properties':tags,'geometry':{'type':'LineString','coordinates':coords}})
Geometry().apply_file(str(source),locations=True,idx='flex_mem')
with source.open('rb') as f:checksum=hashlib.file_digest(f,'sha256').hexdigest()
data={'type':'FeatureCollection','source':str(source.resolve()),'sourceSHA256':checksum,'attribution':'OpenStreetMap contributors · ODbL','relations':list(relations.values()),'rejectedMissingNodes':rejected,'limitations':'Individual source ways retained. Relation membership is not proof of connected terminals or vessel navigability.','features':features}
output.parent.mkdir(parents=True,exist_ok=True)
with output.open('x',encoding='utf-8') as f:json.dump(data,f,separators=(',',':'))
print(json.dumps({'features':len(features),'relations':len(relations),'rejected':len(rejected),'output':str(output)}))
