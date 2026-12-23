'use strict';
// Keep buildings rigid. Their approaches take the change in level before the door.
// All coordinates are relative to the tree, before jigsaw rotation.
const abs=Math.abs;
const outerLot=n=>require('./plots.cjs').profile[n]==='outer';
function onPlot(name,x,z){
 if(outerLot(name))return Math.max(abs(x),abs(z))>=46;
 switch(name){
  // Keep the end of each workshop delivery path level with the side street.
  case 'toyworks':return z<=-18&&!(abs(x)===12&&z===-32);
  case 'bakery':return x<=-18;
  case 'post_office':return x>=18||(x===17&&z===5); // projecting postbox sign
  case 'sleigh_barn':case 'claus_lodge':return abs(x)>=18&&z<=-18;
  case 'skating_pond':case 'weavers':
   return abs(x)>=18&&(z>=18||z===17&&(abs(abs(x)-29)<=1||x===-37));
  case 'skate_hut':case 'lantern_makers':return abs(x)>=18;
  case 'mile_zero':return z>=46&&z<=60;
  default:return false;
 }
}
function ramp(name,x,z,grade){
 if(!grade)return;
 // A stair occupies the upper column and faces the higher landing.
 const outer=grade>0;
 const width=v=>abs(v)<=1;
 const d=outer?18:17;
 const north=outer?'north':'south',south=outer?'south':'north';
 const east=outer?'east':'west',west=outer?'west':'east';
 const step=(face,mat='stone_brick')=>({face,mat});
 if(outerLot(name)){
  if(abs(x)===d+28&&width(abs(z)-15))return step(x>0?east:west);
  if(abs(z)===d+28&&width(abs(x)-15))return step(z>0?south:north);
  return;
 }
 switch(name){
  case 'toyworks':
   if(z===-d&&width(x))return step(north);
   if(z===-32&&abs(x)===(outer?11:12))return step(x>0?west:east);
   break;
  case 'bakery':if(x===-d&&width(z))return step(west);break;
  case 'post_office':if(x===d&&width(z))return step(east);break;
  case 'sleigh_barn':case 'claus_lodge':
   if(z===-d&&width(abs(x)-29))return step(north);
   break;
  case 'skating_pond':
   if(z===d-1&&width(x+29))return step(south);
   if(x===-d&&width(z-23))return step(west);
   break;
  case 'skate_hut':if(x===-d&&width(z-31))return step(west);break;
  case 'weavers':if(z===d-1&&width(x-29))return step(south,'spruce');break;
  case 'lantern_makers':if(x===d&&(width(z-30)||(z>=41&&z<=42)))return step(east);break;
  case 'mile_zero':
   if(width(x)&&z===d+28)return step(south,x===0?'red_wool':'green_wool');
   if(width(x)&&z===(outer?60:61))return step(north,x===0?'red_wool':'green_wool');
 }
}
// Level only occupied columns. The lawns between buildings retain their
// seed-dependent contours. A one-block shoulder eases
// a raised or cut foundation into any opposing slope along its edge.
function gradePiece({t,positions,entities,grade,state}){
 const {name,x:x0,z:z0,a:x1,c:z1}=t,offset=(x,z)=>onPlot(name,x,z)?grade:0;
 const k=(x,y,z)=>[x,y,z].join(','),from=(x,y,z)=>positions.get(k(x,y,z));
 const type=b=>b?.s.id.slice(10);
 const surface=new Map(),graded=new Map();
 const put=(x,y,z,s,nbt)=>graded.set(k(x,y,z),{pos:[x,y,z],s,...(nbt?{nbt}:{})});
 const has=(x,y,z)=>graded.has(k(x,y,z));
 const ensure=(x,y,z,b)=>{if(!has(x,y,z))put(x,y,z,state(b))};
 for(const [x,z]of t.joints)if(offset(x,z))throw Error('Joint off the common street at '+[name,x,z]);
 for(const e of entities)e.pos[1]+=offset(Math.floor(e.pos[0]),Math.floor(e.pos[2]));
 const low=-3; // Y 212. Keep solid backing even where a cave cuts across the summit.
 for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
   const dy=offset(x,z),step=ramp(name,x,z,grade);
   let b0=type(from(x,0,z)),b1=type(from(x,1,z));
   // Give ground-level rails a one-block verge. A natural snow bank can
   // otherwise touch a side that was empty when the template was written.
   const nearRail=dy<=0&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>
     type(from(x+i,1,z+j))?.endsWith('_fence')&&offset(x+i,z+j)===dy);
   const fixed=!!(step||b0||nearRail||(b1&&b1!=='snow'&&b1!=='air'));
   if(step&&(dy!==Math.max(0,grade)||b1&&b1!=='air'&&b1!=='snow'&&!b1.endsWith('_carpet')))throw Error('Obstructed steps '+[name,x,z,grade,b0,b1]);
   if(fixed)surface.set(x+','+z,dy);
   for(let y=-10;y<=30;y++){
     const b=from(x,y,z);
     if(!b)continue;
     if(y===1&&(type(b)==='snow'&&!b0||step))continue;
     if(step&&y===0)continue;
     put(x,y+dy,z,b.s,b.nbt);
   }
   if(!fixed){
     // A carver can reach the top after the noise is sampled. Close any holes
     // below the lowest possible local surface, keeping all higher contours.
     // The outer corners of Mile Zero are nearest the edge of the snowfield.
     const floor=Math.hypot(abs(x)+8,abs(z)+8)<72.15?-1:-2;
     for(let y=low;y<=floor;y++)ensure(x,y,z,'snow_block');
     continue;
   }
   if(step)put(x,dy,z,state(step.mat+'_stairs',{facing:step.face}));
   for(let y=low;y<=dy;y++)ensure(x,y,z,'snow_block');
   // A terrain cap and an existing powder layer can both be above a cut.
   // Never replace a real room, prop, door, lectern, beam or cellar block.
   for(let y=dy+1;y<=Math.max(3,dy+2);y++)ensure(x,y,z,'air');
 }
 // A fill shoulder raises only low snow. A cut shaves only a high bank.
 for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
   if(surface.has(x+','+z))continue;
   if(name==='mile_zero'&&abs(x)===9&&z>=45&&z<=56){
     ensure(x,0,z,'snow_block');for(let y=1;y<=3;y++)ensure(x,y,z,'air');continue;
   }
   let shoulder=0;
   for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]])shoulder=surface.get((x+i)+','+(z+j))||shoulder;
   if(shoulder>0)for(let y=low;y<=0;y++)ensure(x,y,z,'snow_block');
   if(shoulder<0)for(let y=1;y<=3;y++)ensure(x,y,z,'air');
 }
 for(const b of positions.values())if(b.pos[1]< -10||b.pos[1]>30)throw Error('Extend plot height scan for '+name);
 return [...graded.values()];
}
module.exports={gradePiece,onPlot,ramp};

