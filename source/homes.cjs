'use strict';
const {chalet,runner,table,hearth}=require('./chalet.cjs');
const {post,parcel,gift,evergreen,bench,hash,snowman}=require('./winter.cjs');
function lodge(site){
 const k=site.local(29,-30);
 const {box,put,plank,bed,lamp,book,chest,resident,stairs,slab,banner,sign,mob}=k;
 chalet(k,{w:8,d:8,h:6,roof:'green_concrete',wood:'stripped_dark_oak_wood',plaster:'red_terracotta',trim:'dark_oak',emblem:'wreath',chimney:0});
 // A wide chimney and copper cap over a screened fireplace.
 hearth(k,0,-6);box(-1,4,-7,1,17,-6,'bricks');box(0,4,-7,0,17,-6,'air');
 box(-1,18,-7,1,18,-6,'waxed_cut_copper');put(0,19,-7,'campfire');
 for(const x of [-1,1])put(x,19,-7,'brick_slab');
 put(0,5,-5,'waxed_chiseled_copper');
 for(const s of [-1,1]){
   put(2*s,5,-6,'bricks');banner(2*s,5,-5,'red');
   box(s*7,1,-3,s*7,4,0,'bookshelf');
   for(let j of [-1,1])put(s*7,4,j*4,'ochre_froglight');
   banner(s*7,5,9,'green');
 }
 runner(k,0,-3,6,'red');table(k,-6,3,4);
 put(-6,2,3,'white_candle_cake',{lit:true});put(-3,2,3,'potted_poppy');
 // Claus's red reading chair, log table and open correspondence.
 box(4,1,-2,6,1,-1,'red_wool');box(4,2,-2,6,3,-2,'red_wool');
 for(let x of [4,6])slab(x,2,-1,'dark_oak');
 put(5,1,2,'dark_oak_planks');put(5,2,2,'red_candle',{lit:true,candles:3});
 book(4,1,2,'The Last Wish','Nicholas',[
   'Every year one letter comes without a return address. It asks for the same thing.\n\n"Please leave a present for the person who brings the mail."',
   'So I left one for anyone who puts our chime back together. Pip left his notebook just inside the toy workshop.',
   'Mara saved my best stamp. Put the music right, then bring a sheet of paper to the post office. I owe you a letter of your own.\n\n- Nicholas',
   'P.S. Lumen carved a swan for the iceworks. Finn says it can fly if we lend it a little sleigh magic. I think he just wants a ride.'
 ],'west');
 put(-7,1,6,'brewing_stand');put(-6,1,6,'crafting_table');
 bed(5,-6,'red');bed(6,-6,'red');
 chest(-5,1,-6,'claus');chest(6,1,6,'stocking','west');
 resident(-5,6,'cleric','Nicholas');mob(3,1,4,'cat',{CustomName:{text:'Mittens'},Tags:['np.cat']});
 sign(0,3,9,['','CLAUS LODGE','Visitors welcome']);
 evergreen(k,-10,-9,13);evergreen(k,11,8,11);
 snowman(k,-8,11);post(k,-5,11);post(k,5,11);
 for(const i of [-1,1]){
  for(let j=0;j<3;j++)put(i*(2+j),1,10,'spruce_fence');
 }
}
function barn(site){
 const k=site.local(-29,-32);
 const {box,put,bed,sign,lamp,plank,slab,stairs,chest,resident,mob}=k;
 chalet(k,{w:9,d:6,h:5,roof:'deepslate_tile',wood:'stripped_dark_oak_wood',plaster:'red_terracotta',trim:'spruce',emblem:'star',chimney:0});
 // Finish the path through the turnout yard before the first block of the gate.
 box(-1,0,8,1,0,11,'stone_bricks');
 // High double gate and loose stalls lead to the turnout yard.
 box(-2,1,6,2,4,6,'air');box(-1,1,7,1,3,7,'air');
 for(const i of [-3,3])box(i,1,6,i,5,6,'dark_oak_log');
 plank(-3,5,6,3,5,6);
 sign(0,5,7,['','SLEIGH BARN','Comet & Cocoa']);
 for(const s of [-1,1]){
  const u=5*s;
  for(let z=-4;z<=1;z++){
   for(let x=-2;x<=2;x++)put(u+x,0,z,hash(x,z)>0.56?'hay_block':'spruce_planks');
   put(2*s,1,z,'spruce_fence');
  }
  box(u-3,1,2,u+3,1,2,'spruce_fence');
  put(u,1,2,'spruce_fence_gate',{facing:'south'});
  box(8*s,1,-4,8*s,2,-3,'hay_block');
  put(u,4,1,'lantern',{hanging:true});
  mob(u,1,-1,'horse',{CustomName:{text:s<0?'Comet':'Cocoa'},Tame:true,Temper:100,Variant:s<0?4:1,Tags:['np.team']});
 }
 bed(0,-4,'brown');put(-7,1,5,'cauldron');resident(-6,5,'leatherworker');
 chest(7,1,5,'stable','north');put(6,1,5,'hay_block');
 box(-9,1,7,-9,1,12,'spruce_fence');box(-9,1,12,-2,1,12,'spruce_fence');
 for(let i of [-9,-2])lamp(i,2,12);
 box(-7,1,8,-6,1,9,'hay_block');put(-7,2,8,'hay_block');
 put(-2,1,13,'dark_oak_log');put(-2,2,13,'dark_oak_log');
 sign(-2,2,14,['* Sleigh Barn *','Chime III','GREEN','Fir']);
 // Red freight sleigh with paired brass runners curling up at the front.
 for(const s of [-1,1]){
   const x=6+s;
   box(x,1,8,x,1,13,'waxed_cut_copper');
   stairs(x,1,14,'waxed_cut_copper','south');stairs(x,2,14,'waxed_cut_copper','north','top');
   box(x,2,8,x,2,12,'red_concrete');box(x,3,8,x,3,11,'red_concrete_slab');
   put(x,2,13,'waxed_cut_copper');put(x,3,13,'waxed_copper_lantern');
 }
 box(6,2,8,6,2,12,'red_concrete');box(5,3,8,7,4,8,'red_concrete');
 parcel(k,6,3,9,'green');chest(6,3,10,'sleigh');stairs(6,3,12,'red_wool','north');
 evergreen(k,-11,10,10);evergreen(k,10,-9,7);
}
function pond(k){
 const {put,box,slab,chest,sign}=k;
 for(let i=-10;i<=10;i++)for(let j=-5;j<=5;j++){
   const d=Math.hypot(i/10,j/5)+0.05*hash(i,j);
   if(d>1)continue;
   const x=-29+i,z=23+j;
   // A sealed white snowflake under ice. No open water to flood the plot.
   const spoke=i===0||j===0||Math.abs(i)===Math.abs(j);
   put(x,-1,z,spoke?'smooth_quartz':'blue_ice');
   put(x,0,z,d>0.88?'snow_block':'ice');
   put(x,1,z,'air');
 }
 // Short approaches to the north and east edges keep the ice accessible.
 for(let i=-1;i<=1;i++){
  for(let z=17;z<=19;z++)if(k.at(-29+i,0,z)!=='ice')put(-29+i,0,z,'stone_bricks');
  for(let x=-20;x<=-17;x++)if(k.at(x,0,23+i)!=='ice')put(x,0,23+i,'stone_bricks');
 }
 post(k,-39,19);post(k,-19,26);post(k,-35,28);
 bench(k,-24,18,'north');snowman(k,-20,19);evergreen(k,-40,26,11);
 put(-37,1,18,'spruce_log');sign(-37,1,17,['','* Star Pond *','Skates for hire'],'north');
}
const looks={
 pine:['green','waxed_weathered_cut_copper','white_terracotta'],berry:['red','red_concrete','white_concrete'],
 plum:['magenta','purple_concrete','pink_terracotta'],fir:['lime','green_concrete','white_terracotta'],
 mint:['cyan','waxed_oxidized_cut_copper','light_blue_terracotta'],gold:['orange','orange_concrete','yellow_terracotta']
};
function cabin(site){
 const which=site.name,skate=which==='skate_hut',weave=which==='weavers';
 const [x,z]=skate?[-28,37]:weave?[29,23]:[29,36];
 const k=site.local(x,z,'north'),v=site.variant.split('/').pop(),[color,roof,plaster]=looks[v];
 const {put,box,lamp,bed,resident,sign,chest,stairs,slab,banner}=k;
 chalet(k,{w:5,d:4,h:4,roof,accent:color,plaster,emblem:skate?'wreath':'star',chimney:-1});
 bed(3,-2,color);bed(1,-2,'white');
 put(-4,1,2,skate?'fletching_table':weave?'loom':'stonecutter',skate?{}:{facing:'east'});
 resident(-3,2,skate?'fletcher':weave?'shepherd':'mason');
 chest(4,1,0,skate?'skate_hut':weave?'weaver':'lanterns','west');
 runner(k,0,1,2,color);
 put(3,1,2,'spruce_planks');put(3,2,2,'potted_spruce_sapling');
 sign(0,3,5,['',skate?'Skate Hire':weave?'Ribbon House':'Lantern House']);
 for(let i of [-4,4])banner(i,4,5,color);
 if(weave){
  // A weaving sample over the front door, with the same dye as the roof.
  for(let x=-2;x<=2;x++)stairs(x,4,5,Math.abs(x)%2?'white_wool':color+'_wool','north');
  for(let y=1;y<4;y++)put(-7,y,3,[null,'white_wool',color+'_wool','yellow_wool'][y]);
  slab(-7,4,3,'spruce');
 }else if(!skate){
  // Leave a full two-block clearance along the lane under the eaves.
  for(let x of [-2,0,2])put(x,3,6,x?'waxed_copper_lantern':'lantern',{hanging:true});
 }
 if(skate){
  require('./corners.cjs').fort(site.local(-39,37,'north'));snowman(k,8,2,'north');post(k,7,4);
  box(8,0,-3,10,0,2,'spruce_planks');box(9,1,-2,9,1,2,'spruce_fence');
  for(const i of [-2,0,2])put(9,2,i,'waxed_copper_golem_statue',{facing:'west',copper_golem_pose:'running'});
 }else{
  if(weave)evergreen(k,-10,-1,12);
  else require('./corners.cjs').carols(site.local(39,36));
  post(k,8,3);
  if(weave){gift(k,8,-2,'purple','white');snowman(k,-8,2,'north')}
  else{bench(k,8,0);for(let i of [-3,-1,1,3]){put(10,1,i,'dark_oak_fence');lamp(10,2,i)}}
 }
}
module.exports=site=>{
 switch(site.name){
  case 'claus_lodge':return lodge(site);
  case 'sleigh_barn':return barn(site);
  case 'skating_pond':return pond(site);
  case 'skate_hut':case 'weavers':case 'lantern_makers':return cabin(site);
  default:throw Error(site.name)
 }
};

