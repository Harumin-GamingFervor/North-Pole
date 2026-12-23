'use strict';
const {post,snowman,gift,parcel,evergreen,garland,hash,candy,bench}=require('./winter.cjs');
module.exports=k=>{
 const {put,box,at,mob,sign,plank,stairs,slab,lamp,banner,chest,local,x0,x1,z0,z1,name,variant}=k;
 // Ring road, four spokes, an open southern promenade and lanes serving the homes.
 for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
  const a=Math.abs(x),az=Math.abs(z),r=Math.hypot(x,z);
  let d=Math.min(Math.abs(Math.max(a,az)-15),a<=21?az:100,z>=-21?a:100);
  if(az>=15&&az<=47)d=Math.min(d,Math.abs(a-15));
  if(a>=15&&a<=47)d=Math.min(d,Math.abs(az-15));
  if(a>14&&a<=31&&z>=-21&&z<=-15)d=Math.min(d,Math.abs(a-29));
  if(x>=15&&x<=40&&z<=42)d=Math.min(d,Math.abs(z-30),Math.abs(z-42));
  if(x>=37&&z>=30&&z<=42)d=Math.min(d,Math.abs(x-39));
  if(x<=-15&&x>=-39&&z>=28)d=Math.min(d,Math.abs(z-31));
  if(x<=-37&&z>=31&&z<=34)d=Math.min(d,Math.abs(x+39));
  if(x<0&&x>=-4)d=Math.min(d,Math.abs(z-57));
  if(d<=2||r<11.75){
    const h=hash(x,z);
    let b=d===2?'polished_tuff':(h<0.24?'cobblestone':h<0.43?'polished_andesite':h<0.65?'stone_bricks':'tuff_bricks');
    if(r<11.75){
     b=r<6?'spruce_planks':r<7?'dark_oak_planks':r<9.7?'stone_bricks':'polished_tuff';
     if(Math.abs(r-10)<0.5||Math.abs(r-6.7)<0.48)b='waxed_exposed_cut_copper';
     if(r>6&&(x===0||z===0||a===Math.abs(z)))b='polished_andesite';
    }
    if((x%6===0&&z%6===0)||(d===0&&((a+az)%6===0)))b='ochre_froglight';
    // A shallow trail sheds snow. Colored wool marks the fair approach even during storms.
    const fair=a<=1&&z>=10;
    if(!fair&&d<=1&&r>=10&&b!=='ochre_froglight')b='dirt_path';
    put(x,0,z,b);
    const rug=fair?(a===0?'red':z%4===0?'yellow':'green'):b==='ochre_froglight'?'light_gray':null;
    put(x,1,z,rug?rug+'_carpet':'air');
  }else if(hash(x,z,17)<0.16)put(x,1,z,'snow',{layers:hash(x,z)<0.35?3:2});
 }
 if(name==='tree_square'){
  // Asymmetric whorls taper to a crossed star. Solid wintry foliage doesn't decay.
  box(-1,1,-1,1,11,1,'spruce_log');box(0,12,0,0,20,0,'spruce_log');
  for(let y=4;y<=21;y++){
    const radius=[5.5,7.1,6.4,5.4,4.6,5.9,5.1,4.2,3.7,4.6,4,3.4,2.7,3.15,2.75,2.1,1.25,0.6][y-4];
    for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++){
     const r=Math.hypot(x,z),a=Math.atan2(z,x),edge=radius+Math.cos(a*8+y*0.22)*0.55;
     if(r>edge+0.3*hash(x,z,y)||at(x,y,z)==='spruce_log')continue;
     if(r<edge-1.8&&(x===0||z===0)&&[5,9,13,17].includes(y))put(x,y,z,'spruce_log',{axis:x===0?'z':'x'});
     else if(r>edge-1&&hash(x,z,y)>0.78){
       const light=['shroomlight','red_concrete','ochre_froglight','red_wool','pearlescent_froglight','yellow_concrete','light_blue_concrete'];
       put(x,y,z,light[Math.floor(hash(z,y,2*x)*light.length)]);
     }else put(x,y,z,(y%4===1&&r>edge-1.25)?'flowering_azalea_leaves':'spruce_leaves',{persistent:true});
    }
  }
  for(let i=0;i<19;i++){
    let a=i*Math.PI*2/19,x=Math.round(6.6*Math.cos(a)),z=Math.round(6.6*Math.sin(a));
    if(!at(x,5,z))put(x,5,z,'spruce_leaves',{persistent:true});
    put(x,4,z,'dark_oak_fence');lamp(x,3,z,true);
  }
  for(let i=-2;i<=2;i++)for(let y=-2;y<=2;y++){
    if(Math.abs(i*y)>1)continue;
    let b=Math.abs(i)+Math.abs(y)===1?'yellow_stained_glass':'ochre_froglight';
    put(i,24+y,0,b);put(0,24+y,i,b);
  }
  gift(k,-3,-3);gift(k,3,2,'green','red');gift(k,3,-3,'cyan','white');
  // Weave the fourth parcel into the deck. Raised carpet under low branches
  // leaves less than an adult villager's height above a one-block parcel.
  for(let x=-4;x<=-2;x++)for(let z=1;z<=3;z++)put(x,0,z,x===-3||z===2?'white_wool':'blue_wool');
  chest(0,1,3,'under_the_tree');chest(-4,1,0,'under_the_tree','west');chest(0,1,-4,'under_the_tree','north');
  // The brass bell rests on a solid plinth with headroom and walkable sides.
  put(0,1,7,'polished_blackstone_bricks');put(0,2,7,'bell',{facing:'south',attachment:'floor'});
  for(const i of [-1,1]){
    for(const j of [-1,1])post(k,i*9,j*9,true);
    bench(k,i*7,11,'south');bench(k,i*7,-11,'north');
  }
  // One diagonal board per junction. Reverse the arrows for readers on the ring road.
  for(const s of [-1,1])for(const t of [-1,1]){
    const end=t<0?(s<0?'Bell Loft':'Observatory'):(s<0?'Cocoa House':'Winter Garden');
    const side=t<0?(s<0?'Runner Repair':'Route Archive'):(s<0?'Iceworks':'Peppermint');
    const [left,right]=s===t?[side,end]:[end,side];
    const inward=t<0?(s<0?14:2):(s<0?10:6);
    const arrows=(a,b)=>['','< '+a,b+' >',''];
    put(12*s,0,12*t,'polished_tuff');
    put(12*s,1,12*t,'ochre_froglight');
    sign(12*s,2,12*t,arrows(left,right),inward,'white',arrows(right,left));
  }
  // Four permanent, duplicate-proof clues stay readable even after the loot is taken.
  put(3,1,7,'stripped_spruce_log');sign(3,1,8,['* Tree Square *','Chime IV','GOLD','Star']);
  mob(0,24,0,'marker',{Tags:['np.square']});
  mob(-6,1,7,'iron_golem',{PlayerCreated:false,Tags:['np.guard']});
 }else if(name==='mile_zero'){
  // The red-striped pole serves as the first landmark above the tree line.
  for(const s of [-1,1]){
    evergreen(k,s*6,47,s>0?9:10);
    post(k,s*3,46);
    for(let i=47;i<=57;i++)if(i!==52&&(s>0||i<=53))put(s*4,1,i,'spruce_fence');
    for(let i of s>0?[47,51,53,57]:[47,51,53])lamp(s*4,2,i);
  }
  for(let a=5;a<=8;a++)for(let b=50;b<=55;b++)if(Math.hypot(a-7,b-52)<3.15)put(a,0,b,'polished_tuff');
  box(2,0,52,5,0,52,'polished_tuff');
  box(6,1,51,8,1,53,'polished_tuff');
  for(let i of [-1,1])for(let j of [-1,1])lamp(7+i,2,52+j);
  for(let h=2;h<=14;h++)put(7,h,52,Math.floor(h/2)%2?'red_concrete':'white_concrete');
  for(let y of [5,9,13])put(7,y,52,'red_concrete');
  put(7,15,52,'waxed_chiseled_copper');
  for(let y=16;y<=18;y++)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(Math.abs(i)+Math.abs(j)+Math.abs(y-17)<=1)put(7,y,52,'ochre_froglight');
  put(7,19,52,'waxed_lightning_rod',{facing:'up'});
  plank(5,4,52,9,4,52,'x','dark_oak_log');
  sign(7,4,53,['*  *  *','NORTH POLE','Mile Zero','*  *  *']);
  banner(5,4,53);banner(9,4,53,'green');
  put(7,2,52,'lodestone');
  evergreen(k,6,57,10);snowman(k,-6,51);
  require('./corners.cjs').shelter(local(-6,57,'east'));
 }else if(name==='market'){
  for(const s of [-1,1]){
   const k2=local(s*8,24,s===1?'west':'east');
   const {box,put,slab,sign,lamp,chest,stairs}=k2;
   const color=s===1?(variant.endsWith('cocoa')?'green':'cyan'):'red';
   box(-4,0,-2,4,0,2,'spruce_planks');
   for(const i of [-4,4])for(const j of [-2,2])box(i,1,j,i,4,j,'dark_oak_fence');
   for(let x=-4;x<=4;x++){
    const c=x%2?'white':color;
    box(x,5,-3,x,5,3,c+'_wool');slab(x,6,0,c+'_wool');
    stairs(x,5,3,c+'_wool','north');stairs(x,5,-3,c+'_wool','south');
    if(x%2)slab(x,4,3,c+'_wool','top');
   }
   box(-3,1,2,3,1,2,'spruce_planks');box(-3,1,-2,3,1,-2,'dark_oak_planks');
   for(let i of [-3,3])lamp(i,4,1,true);
   chest(1,2,2,'stocking');sign(0,1,3,s>0?['','Stockings']:['','Ginger snaps']);
   if(s>0){put(-2,2,2,'potted_spruce_sapling');parcel(k2,3,2,2,'orange','green');put(0,2,-2,'waxed_copper_golem_statue',{facing:'south'})}
   else{put(-2,2,2,'red_candle_cake',{lit:true});put(3,2,2,'decorated_pot');put(1,2,-2,'cake')}
   candy(k,s*6,18,-s);post(k,s*5,30);
  }
  snowman(k,4,25);
 }else if(name==='welcome_gate'){
  for(const d of [-1,1]){
   const x=4*d;
   box(x,1,36,x,8,37,'dark_oak_log');box(x,1,36,x,2,37,'stone_bricks');
   for(let y=3;y<=7;y++)put(x,y,38,y%2?'red_concrete':'white_concrete');
   slab(x,9,36,'dark_oak');slab(x,9,37,'dark_oak');
   banner(x,7,35,'red','north');
   // Nutcracker sentries, toy soldiers with snow-white moustaches and tall black hats.
   let u=9*d;
   box(u-2,0,35,u+2,0,39,'stone_bricks');
   box(u-1,1,36,u+1,1,38,'polished_tuff');
   for(const i of [-1,1]){
    put(u+i,2,37,'polished_blackstone');put(u+i,2,38,'polished_blackstone');
    box(u+i,3,37,u+i,4,37,'blue_concrete');
   }
   box(u-1,5,37,u+1,8,37,'red_concrete');box(u-1,6,38,u+1,6,38,'black_concrete');
   put(u,6,38,'yellow_concrete');put(u,7,38,'waxed_chiseled_copper');
   for(const i of [-2,2]){box(u+i,6,37,u+i,7,37,'red_concrete');put(u+i,8,37,'yellow_concrete');put(u+i,5,37,'white_concrete')}
   box(u-1,9,37,u+1,10,37,'stripped_birch_wood');
   for(const i of [-1,1])put(u+i,10,38,'polished_blackstone_button',{facing:'south'});
   put(u,10,38,'orange_concrete');box(u-1,9,38,u+1,9,38,'white_wool');
   box(u-1,11,37,u+1,13,37,'black_concrete');box(u-1,11,38,u+1,11,38,'yellow_concrete');
   put(u,12,38,'ochre_froglight');slab(u,14,37,'red_wool');
  }
  plank(-4,7,36,4,7,37);plank(-3,8,36,3,8,37);
  for(let i=-3;i<=3;i++)slab(i,9,37,'dark_oak');
  garland(k,-3,3,7,38);
  put(0,9,37,'ochre_froglight');put(0,10,37,'waxed_copper_golem_statue',{facing:'south'});
  put(-3,1,39,'spruce_log');sign(-3,1,40,['* Yule Fair *','< Bakery','Post Office >','^ Toy Workshop']);
 }
};

