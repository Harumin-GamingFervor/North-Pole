'use strict';
// Collect only the vanilla data that this generator reads. No game code, textures
// or structure templates are needed to rebuild the pack from this snapshot.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
module.exports=(root,refresh=false)=>{
 const snapshot=path.join(__dirname,'inputs-26.4.1.json.gz');
 const external=refresh||process.env.MC_VANILLA||process.env.MC_REPORTS;
 const vanilla=process.env.MC_VANILLA||path.join(root,'.work/northpole/vanilla/data/minecraft');
 const reports=process.env.MC_REPORTS||path.join(root,'.work/structures-26.4.1/reports/reports');
 const cached=external?{}:JSON.parse(zlib.gunzipSync(fs.readFileSync(snapshot)).toString('utf8'));
 const read=(folder,key,name)=>{
  const id=key+'/'+name;
  if(!Object.hasOwn(cached,id)){
   if(!external)throw Error('Missing input '+id+'. Rebuild the snapshot with --refresh-inputs.');
   let data=JSON.parse(fs.readFileSync(path.join(folder,name+'.json'),'utf8'));
   if(id==='reports/blocks'){
    // Block validation needs the legal properties and the default state only.
    data=Object.fromEntries(Object.entries(data).map(([block,s])=>[block,{
      properties:s.properties,states:[{default:true,properties:s.states.find(v=>v.default).properties}]
    }]));
   }
   cached[id]=data;
  }
  return structuredClone(cached[id]);
 };
 return {
  van:name=>read(vanilla,'data/minecraft',name),
  report:name=>read(reports,'reports',name),
  save:()=>{if(refresh)fs.writeFileSync(snapshot,zlib.gzipSync(Buffer.from(JSON.stringify(cached)),{level:9}))}
 };
};
