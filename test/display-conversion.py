import pathlib,tempfile,subprocess,sys,json,hashlib
root=pathlib.Path.cwd();work=pathlib.Path(tempfile.mkdtemp(prefix='nerds-display-test-'));source=work/'fixture.osm';output=work/'out.geojson'
coords=[(-1,-1),(2,-1),(2,2),(-1,2),(.3,.3),(.7,.3),(.7,.7),(.3,.7),(10,10),(11,10),(11,11),(10,11)]
xml=['<osm version="0.6">']
for i,(lon,lat) in enumerate(coords,1):xml.append(f'<node id="{i}" version="1" lat="{lat}" lon="{lon}"/>')
for id,ids in [(100,[1,2,3,4,1]),(101,[5,6,7,8,5]),(102,[9,10,11,12,9])]:xml.append(f'<way id="{id}" version="1">'+''.join(f'<nd ref="{n}"/>' for n in ids)+('<tag k="building" v="yes"/>' if id==102 else '')+'</way>')
xml.append('<relation id="200" version="1"><member type="way" ref="100" role="outer"/><member type="way" ref="101" role="inner"/><tag k="type" v="multipolygon"/><tag k="natural" v="water"/></relation></osm>');source.write_text(''.join(xml))
cmd=[sys.executable,'scripts/prepare-display-osm.py',str(source),str(output),'--bbox=0,0,1,1'];subprocess.run(cmd,check=True);d=json.loads(output.read_text());assert len(d['features'])==1;assert len(d['features'][0]['geometry']['coordinates'][0])==2;before=hashlib.sha256(output.read_bytes()).hexdigest();assert subprocess.run(cmd,capture_output=True).returncode!=0;assert hashlib.sha256(output.read_bytes()).hexdigest()==before;print('PASS bounded conversion retains enclosing multipolygon and hole, excludes outside geometry, protects existing output')
