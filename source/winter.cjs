'use strict';
// Small constructions shared by streets, roofs, courtyards and workshops.
function hash(x,z,salt=0){
 let t=Math.imul(x,0x5bd1e995)^Math.imul(z,0x68bc21eb)^Math.imul(salt+17,0x239b961b);
 t=Math.imul(t^(t>>>16),0x85ebca6b);return ((t^(t>>>13))>>>0)/4294967296;
}
function evergreen(k,x,z,h=10){
 const {put,box,at}=k;
 box(x,1,z,x,h-2,z,'spruce_log');
 for(let j=3;j<=h;j++){
   const r=Math.max(0,Math.min(3,Math.floor((h-j)*0.37+0.65)-(j%3===2?1:0)));
   for(let i=-r;i<=r;i++)for(let m=-r;m<=r;m++){
     if(Math.hypot(i,m)>r+0.28||(!i&&!m&&j<=h-2))continue;
     if(Math.hypot(i,m)>1&&hash(i+x,z+m,j)<0.17)continue;
     put(x+i,j,z+m,'spruce_leaves',{persistent:true});
   }
 }
 for(let i=-3;i<=3;i++)for(let m=-3;m<=3;m++){
  for(let j=h;j>=3;j--){
   if(at(x+i,j,z+m)==='spruce_leaves'){
    if(hash(i+x,z+m,h)>0.17)put(x+i,j+1,z+m,'snow',{layers:1});break;
   }
  }
 }
}
function post(k,x,z,stripe=false){
 const {put,box,lamp,slab}=k;
 put(x,0,z,'polished_tuff');put(x,1,z,'tuff_bricks');
 if(!stripe)box(x,2,z,x,4,z,'dark_oak_fence');
 else for(let y=2;y<=4;y++)put(x,y,z,y%2?'white_concrete':'red_concrete');
 put(x,5,z,'ochre_froglight');slab(x,6,z,'waxed_oxidized_cut_copper');
}
function snowman({put},x,z,facing='south'){
 put(x,1,z,'snow_block');put(x,2,z,'snow_block');put(x,3,z,'carved_pumpkin',{facing});put(x,4,z,'red_wool_slab');
}
function parcel({put},x,y,z,c='red',r='yellow'){
 put(x,y,z,c+'_wool');put(x,y+1,z,r+'_carpet');
}
function gift(k,x,z,c='red',r='yellow'){
 const {put,box}=k;
 box(x-1,1,z-1,x+1,2,z+1,c+'_wool');
 box(x,1,z-1,x,2,z+1,r+'_wool');box(x-1,1,z,x+1,2,z,r+'_wool');
 for(const d of [-1,1])k.stairs(x+d,3,z,r+'_wool',d<0?'west':'east');
 put(x,3,z,r+'_wool_slab');
}
function garland({put},x1,x2,y,z){
 for(let x=x1;x<=x2;x++){
  let a=y-Math.round(1.6*Math.sin((x-x1)/(x2-x1)*Math.PI));
  const fixture=(x-x1)%3===1;
  if(fixture)put(x,a,z,'green_wool');
  else put(x,a,z,'spruce_leaves',{persistent:true});
  if(fixture)put(x,a-1,z,(x-x1)%2?'lantern':'waxed_copper_lantern',{hanging:true});
 }
}
function candy(k,x,z,d=1,h=5){
 for(let y=1;y<=h;y++)k.put(x,y,z,y%2?'red_concrete':'white_concrete');
 k.put(x+d,h,z,'white_concrete');k.put(x+2*d,h,z,'red_concrete');k.put(x+2*d,h-1,z,'white_concrete');k.lamp(x+2*d,h-2,z,true);
}
function bench({stairs,put},x,z,dir='north'){
 for(let i=-1;i<=1;i++)stairs(x+i,1,z,'spruce',dir);
 for(const d of [-1,1])put(x+d*2,1,z,'spruce_trapdoor',{open:true,facing:d===1?'west':'east'});
}
module.exports={post,snowman,gift,parcel,evergreen,garland,hash,candy,bench};
