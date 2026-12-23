// Rebuild with Node 22+ using the 26.4.1 input snapshot or fresh vanilla reports.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const project=path.resolve(__dirname,'..'),root=path.resolve(project,'..');
const {van,report,save}=require('./inputs.cjs')(root,process.argv.includes('--refresh-inputs'));
const out=path.resolve(process.env.NP_PACK||path.join(project,'pack'));
const files=new Set();
function write(name,obj,short=false){
 const dest=path.join(out,name);
 if(files.has(name))throw Error('duplicate '+name);
 files.add(name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.writeFileSync(dest,Buffer.isBuffer(obj)?obj:(typeof obj==='string'?obj.trim():JSON.stringify(obj,null,short?0:2))+'\n');
}
const json=(p,o,ns='northpole',compact=false)=>write('data/'+ns+'/'+p+'.json',o,compact);
const fn=(p,lines)=>write('data/northpole/function/'+p+'.mcfunction',lines.join('\n'));
const mc=(p,o,compact=false)=>json(p,o,'minecraft',compact);
const id=s=>'northpole:'+s;
const M=s=>'minecraft:'+s;
// Copy the community license verbatim to both standard and NP_PACK builds.
const license=fs.readFileSync(path.join(project,'LICENSE.txt'));
if(!license.toString('utf8').trim())throw Error('Empty LICENSE.txt');
write('LICENSE.txt',license);
write('pack.mcmeta',{pack:{description:{text:'North Pole',color:'dark_green',bold:true,extra:[{text:'  /  The Midnight Chime',bold:false,color:'dark_red'},{text:'\nLetters & Lights  /  Java 26.4.1  /  v1.0',bold:false,color:'gray'}]},min_format:[129,0],max_format:[129,0]}});
const ctx={fs,path,write,van,report,json,fn,mc,id,M,out,project,spacing:144,ground:215};
for(const module of ['terrain','settlement','gifts','chime','post','lights','icon'])require('./'+module+'.cjs')(ctx);
save();
console.log(files.size+' files written to '+out);
