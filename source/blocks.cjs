'use strict';
// Write the uncompressed tag stream in big endian, then gzip as a 5141 structure.
const zlib=require('node:zlib');
function encode(root){
 const chunks=[];let b=Buffer.allocUnsafe(65536),i=0;
 function room(n){if(i+n>b.length){chunks.push(b.subarray(0,i));b=Buffer.allocUnsafe(65536);i=0}}
 const byte=v=>{room(1);b.writeUInt8(+v,i++)},int=v=>{room(4);b.writeInt32BE(v,i);i+=4};
 function string(s){
   if(/[^\u0001-\u007f]/.test(s)||s.length>65534)throw Error('Use ASCII for NBT strings: '+s);
   room(s.length+2);b.writeUInt16BE(s.length,i);i+=2;b.write(s,i,'ascii');i+=s.length;
 }
 const type=v=>typeof v==='boolean'?1:typeof v==='number'?3:v instanceof Number?6:typeof v==='string'?8:Array.isArray(v)?9:(v&&typeof v==='object'?10:0);
 function tag(v){
   switch(type(v)){
    case 1:return byte(v);
    case 3:if(!Number.isInteger(v))throw Error(v);return int(v);
    case 6:room(8);b.writeDoubleBE(+v,i);i+=8;return;
    case 8:return string(v);
    case 9:{let t=v.length?type(v[0]):0;byte(t);int(v.length);for(const x of v){if(type(x)!==t)throw Error('mixed tags');tag(x)}return}
    case 10:for(const [k,x] of Object.entries(v)){byte(type(x));string(k);tag(x)}byte(0);return;
    default:throw Error('Bad tag '+v);
   }
 }
 byte(10);string('');tag(root);chunks.push(b.subarray(0,i));return zlib.gzipSync(Buffer.concat(chunks),{level:9});
}
module.exports=({report,id,M,write,json,ground,spacing})=>{
 const db=report('blocks'),states=new Map(),dirs=['south','west','north','east'];
 const turn=(face,r)=>dirs[(dirs.indexOf(face)+r+4)%4];
 function state(block,props={},r=0){
   const key=block+':'+JSON.stringify(props)+':'+r;
   if(states.has(key))return states.get(key);
   const id=M(block),spec=db[id];
   if(!spec)throw Error('Unknown block '+id);
   const values={...spec.states.find(s=>s.default).properties};
   for(let [k,v] of Object.entries(props)){
    if(k==='facing'&&dirs.includes(v))v=turn(v,r);
    if(k==='axis'&&r%2&&['x','z'].includes(v))v=v==='x'?'z':'x';
    if(k==='rotation')v=(+v+r*4)%16;
    if(dirs.includes(k))k=turn(k,r);
    if(!spec.properties?.[k]?.includes(String(v)))throw Error(block+' '+k+'='+v);
    values[k]=String(v);
   }
   const val={id,...(Object.keys(values).length?{properties:values}:{})};states.set(key,val);return val;
 }
 const tiles=new Map();
 function tile(name,x,z,a,c,variants=[name]){
   const t={name,x,z,a,c,variants,joints:[]};tiles.set(name,t);return t;
 }
 // Anchors refer to the common street grade, regardless of the depth of a basement.
 const center=tile('tree_square',-12,-12,12,12);
 const north=tile('toyworks',-12,-43,12,-13),south=tile('market',-12,13,12,31,['market/cocoa','market/holly']);
 const west=tile('bakery',-43,-12,-13,12),east=tile('post_office',13,-12,43,12);
 const gate=tile('welcome_gate',-12,32,12,43);
 const trail=tile('mile_zero',-9,44,9,62);
 const stable=tile('sleigh_barn',-43,-43,-13,-13),lodge=tile('claus_lodge',13,-43,43,-13);
 const pond=tile('skating_pond',-43,13,-13,29),hut=tile('skate_hut',-43,30,-13,43,['skate_hut/pine','skate_hut/berry']);
 const first=tile('weavers',13,13,43,28,['weavers/plum','weavers/fir']);
 const second=tile('lantern_makers',13,29,43,43,['lantern_makers/gold','lantern_makers/mint']);
 function link(from,to,x,z,face,block='tuff_bricks'){
   const [u,v]=[[0,1],[-1,0],[0,-1],[1,0]][dirs.indexOf(face)];
   from.joints.push([x,z,face,'out',to.name,block]);
   to.joints.push([x+u,z+v,turn(face,2),'entrance',null,block]);
 }
 center.joints.push([0,0,'down','origin',null,'spruce_log']);
 link(center,north,0,-12,'north');link(center,south,0,12,'south');
 link(center,west,-12,0,'west');link(center,east,12,0,'east');
 link(south,gate,0,31,'south');link(gate,trail,0,43,'south');link(north,stable,-12,-15,'west');link(north,lodge,12,-15,'east');
 link(south,pond,-12,15,'west');link(south,first,12,15,'east');
 link(pond,hut,-15,29,'south');link(first,second,15,28,'south');
 // Each outer lane ends at a real threshold. The longest branch uses four links.
 for(const [side,a,b,c,d] of [[-1,stable,pond,hut,'west'],[1,lodge,first,second,'east']]){
   const lot=(key,p,q,r,s)=>tile(key,side<0?-r:p,q,side<0?-p:r,s);
   link(a,lot(side<0?'bell_loft':'observatory',8,-57,22,-44),side*15,-43,'north');
   link(c,lot(side<0?'cocoa_house':'winter_garden',10,44,22,57),side*15,43,'south');
   link(a,lot(side<0?'runner_repair':'route_archive',44,-22,57,-8),side*43,-15,d);
   link(b,lot(side<0?'iceworks':'peppermint',44,8,57,22),side*43,15,d);
 }
 function generate(t,variant,grade,template){
  const {name,x:x0,z:z0,a:x1,c:z1}=t;
  const positions=new Map(),entities=[];
  function bounds(x,y,z){
    if(![x,y,z].every(Number.isInteger)||x<x0||x>x1||z<z0||z>z1||y>34||y< -12)throw Error(name+' outside plot at '+[x,y,z]);
  }
  function local(ox=0,oz=0,face='south'){
   const r=dirs.indexOf(face);if(r<0)throw Error(face);
   const point=(x,y,z)=>[ox+[x,-z,-x,z][r],y,oz+[z,x,-z,-x][r]];
   const at=(x,y,z)=>positions.get(point(x,y,z).join(','))?.s.id?.slice(10);
   const put=(x,y,z,b,props={},nbt)=>{
     const pos=point(x,y,z);bounds(...pos);
     const k=pos.join(','),s=state(b,props,r);
     positions.set(k,{pos,s,...(nbt?{nbt}:{} )});
   };
   const box=(x,y,z,a,h,c,b,p={})=>{
     if(x>a||y>h||z>c)throw Error('inverted '+[x,y,z,a,h,c]);
     for(let j=y;j<=h;j++)for(let k=z;k<=c;k++)for(let i=x;i<=a;i++)put(i,j,k,b,p)
   };
   const mob=(x,y,z,kind,data={})=>{
     let pos=point(x,y,z);bounds(...pos);
     entities.push({pos:pos.map((n,i)=>n+(i===1?0:0.5)),nbt:{id:M(kind),PersistenceRequired:true,...data}});
   };
   const names={cleric:'Nicholas',cartographer:'Mara',librarian:'Quill',butcher:'Ginger',leatherworker:'Bram',toolsmith:'Pip',weaponsmith:'Tess',shepherd:'Holly',fletcher:'Finn',mason:'Lumen'};
   const resident=(x,z,profession='none',name=names[profession])=>mob(x,1,z,'villager',{Tags:['np.resident'],VillagerData:{profession:M(profession),type:M('snow'),level:1},Xp:profession==='none'?0:1,...(name?{CustomName:{text:name,color:'gold'}}:{})});
   const chest=(x,y,z,loot,facing='south',style='chest')=>put(x,y,z,style,{facing},{id:M(style==='barrel'?'barrel':'chest'),LootTable:id('chests/'+loot)});
   // A compass direction attaches a wall sign. A rotation (0–15) makes a standing sign.
   const sign=(x,y,z,lines,facing='south',color='yellow',reverse=lines)=>{
    const label=rows=>{
     if(rows.length>4)throw Error(rows.join('/'));
     const messages=Array.from({length:4},(_,j)=>({text:rows[j]||''}));
     return {messages,color,has_glowing_text:true};
    };
    const standing=typeof facing==='number';
    put(x,y,z,standing?'spruce_sign':'spruce_wall_sign',standing?{rotation:facing}:{facing},{id:M('sign'),is_waxed:true,front_text:label(lines),back_text:label(reverse)});
   };
   const book=(x,y,z,title,author,pages,facing='south')=>put(x,y,z,'lectern',{has_book:true,facing},{id:M('lectern'),Page:0,Book:{id:M('written_book'),count:1,components:{[M('written_book_content')]:{title,author,pages:pages.map(text=>({raw:{text}})),resolved:true}}}});
   const plank=(x,y,z,a,h,c,axis='x',kind='spruce_log')=>box(x,y,z,a,h,c,kind,{axis});
   const stairs=(x,y,z,material,facing,half='bottom')=>put(x,y,z,material+'_stairs',{facing,half});
   const slab=(x,y,z,material,type='bottom')=>put(x,y,z,material+'_slab',{type});
   const lamp=(x,y,z,hanging=false)=>put(x,y,z,'lantern',{hanging});
   const bed=(x,z,color='red',facing='north')=>{
    const [u,v]=[[0,1],[-1,0],[0,-1],[1,0]][dirs.indexOf(facing)];
    put(x,1,z,color+'_bed',{part:'foot',facing});
    put(x+u,1,z+v,color+'_bed',{part:'head',facing});
   };
   const door=(x,z,facing='south',wood='spruce',hinge='left')=>{
    for(const half of ['lower','upper'])put(x,half==='lower'?1:2,z,wood+'_door',{facing,hinge,half})
   };
   const banner=(x,y,z,color='red',facing='south')=>put(x,y,z,color+'_wall_banner',{facing},{id:M('banner'),patterns:[{pattern:M('triangles_bottom'),color:'white'},{pattern:M('rhombus'),color:'yellow'},{pattern:M('flower'),color:'white'},{pattern:M('border'),color}]});
   return {put,box,at,mob,resident,chest,sign,book,plank,stairs,slab,lamp,bed,door,banner};
  }
  const vignette={...local(),local,name,variant,x0,x1,z0,z1};
  const camp=name==='expedition_camp';
  if(camp)require('./camp.cjs').pitch(vignette);
  else {require('./streets.cjs')(vignette);require('./houses.cjs')(vignette);}
  for(const [x,z,d,kind,target,material] of t.joints){
    local().put(x,0,z,'jigsaw',{orientation:d==='down'?'down_south':d+'_up'},{id:M('jigsaw'),joint:'aligned',name:id(kind),pool:target?id('village/'+target):M('empty'),target:target?id('entrance'):M('empty'),selection_priority:0,placement_priority:0,final_state:M(material)});
  }
  const cells=camp?[...positions.values()]:require('./grading.cjs').gradePiece({t,positions,entities,grade,state});
  require('./connections.cjs')(cells,state);
  const ys=cells.map(b=>b.pos[1]),bottom=Math.min(...ys),top=Math.max(...ys);
  const size=[x1-x0+1,top-bottom+1,z1-z0+1];
  if(size.some(v=>v>48))throw Error(name);
  const rel=([x,y,z])=>[x-x0,y-bottom,z-z0];
  const palette=[],index=new Map();
  const blocks=cells.sort((a,b)=>Number(!!a.nbt)-Number(!!b.nbt)||a.pos[1]-b.pos[1]||a.pos[2]-b.pos[2]||a.pos[0]-b.pos[0]).map(({pos,s,nbt})=>{
    let k=JSON.stringify(s);if(!index.has(k)){index.set(k,palette.length);palette.push(s)}
    return {pos:rel(pos),state:index.get(k),...(nbt?{nbt}:{})};
  });
  const ents=entities.map(({pos,nbt})=>({pos:rel(pos).map(n=>new Number(n)),blockPos:rel(pos).map(Math.floor),nbt}));
  write('data/northpole/structure/'+(camp?'':'village/')+template+'.nbt',encode({size,DataVersion:5141,palette,blocks,entities:ents}));
  return cells.length;
 }
 let n=0,templates=0;
 const {profile,checkGrid}=require('./plots.cjs');
 for(const t of tiles.values()){
   checkGrid(t);
   const kind=profile[t.name];
   const options=g=>t.variants.map(variant=>{
     const key=(g===1?'rise/':g===-1?'hollow/':'')+variant;
     n+=generate(t,variant,g,key);templates++;
     const element={element_type:M('single_pool_element'),location:id('village/'+key),processors:M('empty'),projection:'rigid'};
     // Reject a plot outside the bounded summit. Four corners must all fit.
     element.corner_constraint=[{density_function:id('terrain/height'),corners:'bottom',padding:t===center?8:0,required_corners:4,acceptable_density:[ground-1.5,ground+2.5]}];
     if(g)element.corner_constraint.push({density_function:id('plots/'+kind),corners:'bottom',padding:0,required_corners:[1,4],acceptable_density:g===1?[0.5,2.01]:[-2.01,-0.5]});
     return {weight:1,element};
   });
   // Use a complete level fallback at an ordinary site. A failed start is
   // never retried, so the tree square itself has only its safe common grade.
   const save=(path,elements,fallback=M('empty'))=>json('worldgen/template_pool/village/'+path,{fallback,elements});
   if(kind){
     save('level/'+t.name,options(0));
     save(t.name,[...options(1),...options(-1)],id('village/level/'+t.name));
   }else save(t.name,options(0));
 }
 const camp={name:'expedition_camp',x:-4,z:-4,a:4,c:4,joints:[[0,0,'down','origin',null,'spruce_planks']]};
 generate(camp,camp.name,0,camp.name);
 require('./camp.cjs').register({json,id,M});
 console.log(tiles.size+' lots / '+templates+' templates / '+n+' cells including variants');
};


