'use strict';
// Road ends in local coordinates. Each plot faces back toward the village.
// The threshold sits at z=4. The last three pavers double as grading space.
const {chalet,table,runner,hearth}=require('./chalet.cjs');
const {candy}=require('./winter.cjs');
const levels={
 bell_loft:[-15,-51,'south'],observatory:[15,-51,'south'],
 cocoa_house:[-15,51,'north'],winter_garden:[15,51,'north'],
 runner_repair:[-51,-15,'east'],route_archive:[51,-15,'west'],
 iceworks:[-51,15,'east'],peppermint:[51,15,'west']
};
const both=[-1,1];
function square(k){
 k.box(-5,0,-5,5,0,5,'snow_block');
 k.box(-4,-1,-4,4,0,4,'stone_bricks');
 k.box(-3,0,-3,3,0,3,'spruce_planks');
 k.box(-4,1,-4,4,4,4,'air');
 for(const x of both) for(const z of both)k.box(4*x,1,4*z,4*x,4,4*z,'dark_oak_log');
}
function plaque(k,name,sub=''){
 k.sign(0,3,5,['',name,sub]);
 for(let i of both)k.banner(4*i,4,5,i<0?'red':'green');
}
function bell_loft(k){
 const {put,box,sign,plank,chest,lamp,stairs,slab}=k;
 chalet(k,{w:5,d:4,h:5,wood:'bricks',plaster:'yellow_terracotta',roof:'deepslate_tile',trim:'dark_oak',emblem:'clock',chimney:0});
 plaque(k,'THE BELL LOFT','Try the notes');
 // A square belfry projects out of the slate roof. The bell has a clear swing.
 box(-2,10,-2,2,10,2,'dark_oak_planks');box(-2,11,-2,2,15,2,'air');
 for(const a of both)for(const b of both){
  box(2*a,11,2*b,2*a,14,2*b,'dark_oak_log');put(a,11,2*b,'dark_oak_fence');
  put(2*a,11,b,'dark_oak_fence');put(a,15,b,'dark_oak_planks');lamp(a,14,b,true);
 }
 plank(-2,14,0,2,14,0);put(0,13,0,'bell',{attachment:'ceiling',facing:'south'});
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  const r=Math.max(Math.abs(i),Math.abs(j)),y=18-r;
  if(r===3)slab(i,y,j,'dark_oak','top');
  else {put(i,y,j,'waxed_cut_copper');if(i===j||i===-j)put(i,y+1,j,'snow')}
 }
 put(0,19,0,'ochre_froglight');put(0,20,0,'waxed_lightning_rod',{facing:'up'});
 // Notes are playable in both directions. Packed ice gives the bright chime timbre.
 for(let i=-3;i<=3;i++){
  put(i,0,-2,'packed_ice');put(i,1,-2,'note_block',{note:[6,8,10,11,13,15,17][i+3],instrument:'chime'});
  put(i,0,-1,i%2?'black_wool':'white_wool');
 }
 box(-1,2,-4,1,3,-4,'dark_oak_planks');
 sign(0,3,-3,['Tess & Pip','3  3  3','3  3  3','3  5  1  2  3']);
 sign(0,2,-3,['Count from left','Tap to play','in Survival','Use to tune']);
 chest(-4,1,2,'bell_loft','east','barrel');
 put(3,1,2,'polished_tuff');put(3,2,2,'bell',{attachment:'floor',facing:'west'});
}
function observatory(k){
 const {put,box,stairs,lamp,chest,sign,door,slab,plank}=k;
 square(k);
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const u=Math.abs(i),v=Math.abs(j);
  if(u+v>=7){box(i,1,j,i,5,j,'air');continue}
  if(Math.max(u,v)===4||u+v===6){
   const pier=u+v===6;
   box(i,1,j,i,5,j,pier?'polished_tuff':'tuff_bricks');
   if(!pier&&(i*j!==0||j===-4))box(i,2,j,i,3,j,'yellow_stained_glass');
   put(i,5,j,'waxed_chiseled_copper');
  }
  put(i,6,j,'dark_oak_planks');
  if((v===4||u===4||u+v===6)&&j>=1)put(i,7,j,'waxed_oxidized_copper_bars');
 }
 door(0,4,'south','dark_oak');sign(0,3,5,['','NORTH STAR','Observatory']);
 for(let i of both){
  put(2*i,4,3,'waxed_copper_bulb',{lit:true});put(i,4,5,'dark_oak_fence');lamp(i,3,5,true);
  for(let j of [-1,1]){put(2*i,6,2*j,'ochre_froglight');lamp(2*i,5,2*j,true)}
 }
 // Slotted patinated dome with an exposed observation deck and brass telescope.
 for(let y=7;y<=13;y++){
  let r=[4.35,4.35,4.2,3.82,3.33,2.6,1.5][y-7];
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   const d=Math.hypot(i,j);
   if(d>r||d<r-1.28&&y<13||y<=9&&j>0&&Math.abs(i)<=3||j>=0&&Math.abs(i)<1&&y<=12)continue;
   const b=i===0||j===0||y===7||y===13?'waxed_cut_copper':Math.abs(i)===1&&j>0?'waxed_exposed_cut_copper':'waxed_oxidized_cut_copper';
   put(i,y,j,b);
  }
 }
 box(-4,1,0,-4,8,0,'polished_tuff');
 box(-3,1,0,-3,7,0,'ladder',{facing:'east'});
 put(0,7,0,'polished_blackstone_wall');put(0,8,0,'waxed_chiseled_copper');
 for(let i=0;i<=4;i++){
  const y=9+Math.floor(i/2);put(0,y,i,'waxed_cut_copper');
  if(!(i%2)&&i>0)put(0,y-1,i,'waxed_exposed_cut_copper');
 }
 put(0,11,5,'light_blue_stained_glass');put(0,14,0,'ochre_froglight');put(0,15,0,'waxed_lightning_rod',{facing:'up'});
 box(-2,1,-3,2,3,-3,'blue_concrete');
 for(const [i,j] of [[-2,2],[-1,3],[1,2],[2,3]])put(i,j,-3,'pearlescent_froglight');
 chest(2,1,-2,'starlight','south');
 put(3,1,0,'bookshelf');put(3,2,0,'potted_blue_orchid');
 runner(k,0,0,2,'blue');
}
function cocoa_house(k){
 const {put,box,chest,sign,stairs,slab,lamp}=k;
 chalet(k,{w:4,d:4,h:5,roof:'red_concrete',plaster:'white_terracotta',wood:'bricks',accent:'red',awning:true,emblem:'wreath',chimney:0});
 plaque(k,'COCOA HOUSE','Mind the mugs');
 // The flue sits directly above the screened brick hearth.
 hearth(k,0,-3);box(-1,4,-4,1,11,-3,'bricks');box(-1,12,-4,1,12,-3,'waxed_cut_copper');
 put(0,13,-4,'campfire');
 for(let i of both)slab(i,13,-4,'brick');
 // A glowing wreath and red bow face the arriving travelers.
 for(let x=-2;x<=2;x++)for(let j=-2;j<=2;j++){
  let rr=x*x+j*j;
  if(rr>=3&&rr<=5)put(x,6+j,-5,rr===4&&j===0?'red_concrete':'spruce_leaves',rr===4&&j===0?{}:{persistent:true});
 }
 put(0,6,-5,'ochre_froglight');put(0,4,-5,'red_wool');
 for(const i of both){
  stairs(i,4,-5,'red_wool',i<0?'west':'east','top');lamp(i*3,4,-5,true);
  put(i*3,5,-5,'dark_oak_planks');
 }
 table(k,1,1,3);put(1,2,1,'flower_pot');
 box(-3,1,0,-2,1,2,'dark_oak_planks');
 chest(-3,2,0,'cocoa','east','barrel');put(-2,2,1,'flower_pot');put(-3,2,2,'cake');
}
function winter_garden(k){
 const {put,box,chest,door,lamp,slab,stairs,plank}=k;
 square(k);
 for(let i=-4;i<=4;i++){
  let height=[8,8,7,6,5][Math.abs(i)];
  for(const s of both){
   box(i,1,s*4,i,height-1,s*4,'glass');put(i,1,s*4,'bricks');
   if(Math.abs(i)===4||Math.abs(i)===1)box(i,1,s*4,i,height-1,s*4,'waxed_weathered_cut_copper');
   box(s*4,1,i,s*4,4,i,'glass');put(s*4,1,i,'bricks');
  }
  for(let j=-4;j<=4;j++){
   const rib=j%2===0;
   if(rib&&Math.abs(i)===4)box(i,1,j,i,height,j,'waxed_weathered_cut_copper');
   put(i,height,j,rib?'waxed_weathered_cut_copper':'glass');
   if(i&&Math.abs(i)!==4&&Math.abs(i)>1)put(i,height-1,j,rib?'waxed_weathered_cut_copper':'glass');
  }
 }
 // The two side strips meet the end walls in four copper corner piers.
 for(let i of both)for(let j of both)box(i*4,1,j*4,i*4,5,j*4,'waxed_weathered_cut_copper');
 box(0,3,4,0,5,4,'waxed_chiseled_copper');door(0,4);plaque(k,'WINTER GARDEN','Holly grows it');
 for(const s of both){
  box(s*3,1,-3,s*3,1,3,'moss_block');
  for(let i=-3;i<=3;i++){
   put(s*3,2,i,['red_tulip','oxeye_daisy','poppy','lily_of_the_valley','pink_tulip','azure_bluet','cornflower'][i+3]);
   put(s*2,1,i,'spruce_trapdoor',{open:true,facing:s<0?'east':'west'});
  }
  box(s,1,-3,s,4,-3,'jungle_log');
  for(let j=1;j<=3;j++)put(s,j,-2,'cocoa',{age:2,facing:'north'});
  for(let j of [-2,2]){put(2*s,5,j,'iron_chain');lamp(2*s,4,j,true)}
  put(s*3,3,5,'spruce_slab',{type:'top'});put(s*3,4,5,'potted_poppy');
 }
 chest(0,1,-3,'garden','south','barrel');
 box(-1,0,-1,1,0,2,'moss_block');box(0,0,-1,0,0,3,'spruce_planks');
 put(0,6,4,'ochre_froglight');
 // Evergreens and bright red flowers above the glazed south wall.
 for(let x=-4;x<=4;x++){
  let h=6-Math.floor(Math.abs(x)*.5);
  if(x%2)put(x,h,-5,'green_wool');else put(x,h,-5,'spruce_leaves',{persistent:true});
  if(Math.abs(x)===2){slab(x,2,-5,'waxed_cut_copper','top');put(x,3,-5,'potted_poppy')}
  if(x%2)lamp(x,h-1,-5,true);
 }
 put(0,5,-5,'red_wool');put(0,7,-5,'ochre_froglight');
 for(let j of [-1,1])put(j,7,-5,'yellow_stained_glass');
 put(0,8,-5,'yellow_stained_glass');
}
function runner_repair(k){
 const {put,box,plank,chest,lamp,stairs,slab,sign}=k;
 square(k);
 for(const s of both){
  box(s*4,1,-4,s*4,3,4,'spruce_planks');box(s*4,2,-2,s*4,3,1,'yellow_stained_glass_pane');
  for(const z of [-4,2,4])box(s*4,1,z,s*4,5,z,'dark_oak_log');
  box(s*3,1,4,s*3,4,4,'red_terracotta');
  box(s*4,5,-4,s*4,5,4,'dark_oak_log',{axis:'z'});
 }
 box(-3,1,-4,3,4,-4,'stripped_spruce_wood');
 for(let z=-5;z<=5;z++){
  let y=9-Math.abs(z);
  if(z)for(let i=-5;i<=5;i++)stairs(i,y,z,Math.abs(i)===5?'spruce':'deepslate_tile',z>0?'north':'south');
  else plank(-5,y,0,5,y,0,'x','dark_oak_log');
  if(y>5)for(let i of [-4,4])box(i,4,z,i,y-1,z,'stripped_spruce_wood');
 }
 for(const z of [-4,0,4]){plank(-4,4,z,4,4,z);for(let s of both)lamp(s*2,3,z,true)}
 sign(0,4,5,['','RUNNER REPAIR','Bram & Tess']);
 for(const i of both){
  k.banner(i*3,4,5,'green');k.banner(i*3,4,-5,'red','north');
  k.put(i*2,3,-4,'ochre_froglight');k.put(i*2,2,-4,'yellow_stained_glass');
 }
 // A small sleigh on trestles. The front bay stays open.
 for(const s of both){
  box(s,1,-2,s,1,1,'spruce_fence');box(s,2,-2,s,2,1,'waxed_cut_copper');
  stairs(s,2,2,'waxed_cut_copper','south');stairs(s,3,2,'waxed_cut_copper','north','top');
  box(s,3,-2,s,3,0,'green_concrete');
 }
 box(0,3,-2,0,3,1,'green_concrete');box(-1,4,-2,1,4,-2,'green_concrete');
 chest(-3,1,2,'runners','east','barrel');put(3,1,1,'anvil',{facing:'north'});
 put(3,1,-2,'crafting_table');put(3,2,-2,'potted_spruce_sapling');
}
function route_archive(k){
 const {put,box,chest,book,lamp,sign}=k;
 chalet(k,{w:5,d:4,h:5,roof:'waxed_weathered_cut_copper',plaster:'white_concrete',trim:'dark_oak',accent:'cyan',chimney:0});
 plaque(k,'ROUTE ARCHIVE','Quill keeps it');
 for(let i of both){
  box(i*4,1,-3,i*4,3,1,'bookshelf');box(i*3,1,-3,i*3,3,-3,'bookshelf');
  put(i*4,2,0,'chiseled_bookshelf',{facing:i<0?'east':'west'});put(i*4,4,0,'ochre_froglight');
 }
 box(-2,1,-2,2,1,-2,'dark_oak_planks');put(-2,2,-2,'cartography_table');chest(2,2,-2,'charts');
 // A relief map shows the red carpet, compass point and central tree.
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)put(i,0,j,!i&&!j?'green_wool':!i&&j>0?'red_wool':Math.abs(i)+Math.abs(j)===1?'waxed_cut_copper':'white_wool');
 book(0,2,-2,'The Long Way Home','Quill',[
  'The first time Mara took the mail up here, she tied red thread to the pines so she could find her way down.\n\nThe wind took it.',
  'Holly wove the thread into a carpet instead. Stand on the red stripe with the spruce behind you. It leads home past the toy soldiers.',
  'For the journey back, use a compass on the lodestone in the striped pole at Mile Zero.\n\n- Quill'
 ]);
}
function iceworks(k){
 const {put,box,chest,lamp,plank,slab,sign,stairs}=k;
 square(k);
 box(-3,1,-4,3,4,-4,'packed_ice');box(-2,2,-4,2,3,-4,'light_blue_stained_glass');
 for(const s of both){
  box(4*s,1,-3,s*4,1,3,'tuff_bricks');box(4*s,1,0,4*s,5,0,'dark_oak_log');
  for(const z of [-4,0,4]){plank(-4,5,z,4,5,z);lamp(s*3,4,z,true)}
 }
 for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){
  const h=8-Math.floor(Math.abs(x)/2);
  put(x,h,z,z%4===0?'dark_oak_planks':x%2===0?'packed_ice':'light_blue_stained_glass');
  if(x%2===0&&x)put(x,h-1,z,'blue_ice');
  if(z%4===0)put(x,h+1,z,'snow');
 }
 sign(0,5,5,['','ICEWORKS','Lumen carves']);
 for(const i of both){
  for(const z of [4,-4]){
   box(4*i,1,z,4*i,3,z,'blue_ice');put(4*i,4,z,'pearlescent_froglight');
   k.banner(4*i,4,z>0?5:-5,'cyan',z>0?'south':'north');
  }
 }
 // Swan in profile on a mirror of blue ice.
 box(-2,0,-2,2,0,1,'blue_ice');box(-1,1,-1,1,1,0,'packed_ice');put(-2,2,-1,'packed_ice');
 box(-1,2,-1,0,2,0,'light_blue_stained_glass');box(1,2,-1,1,4,-1,'packed_ice');
 put(2,4,-1,'waxed_cut_copper_slab');put(1,4,0,'polished_blackstone_button',{facing:'south'});
 put(-3,1,2,'stonecutter',{facing:'east'});chest(3,1,2,'carving','west','barrel');
}
function peppermint(k){
 const {put,box,chest,sign,stairs,lamp}=k;
 chalet(k,{w:5,d:4,h:5,roof:'pink_concrete',wood:'stripped_cherry_wood',plaster:'white_concrete',accent:'red',trim:'cherry',awning:true,chimney:0});
 plaque(k,'PEPPERMINT','Twists & drops');
 for(let i of both){
  candy(k,i*5,5,-i,6);
  box(4*i,1,-2,4*i,1,2,'cherry_planks');
  for(let j=-2;j<=2;j++)put(4*i,2,j,j%2?'red_candle':'white_candle',{candles:3,lit:true});
 }
 for(let i=-3;i<=3;i++)put(i,1,-1,i%2?'red_concrete':'white_concrete');
 chest(0,2,-1,'peppermint');put(-2,2,-1,'red_candle_cake',{lit:true});put(2,2,-1,'white_candle_cake',{lit:true});
 for(let i=-2;i<=2;i++)for(let j=0;j<=2;j++)if(i||j)put(i,j+1,-3,(i+j)%2?'red_stained_glass':'white_stained_glass');
 runner(k,0,1,2,'pink');
}
module.exports=site=>{
 const k=site.local(...levels[site.name]);
 ({bell_loft,observatory,cocoa_house,winter_garden,runner_repair,route_archive,iceworks,peppermint})[site.name](k);
 // Tie the building into the approach without filling in the verge.
 k.box(-1,0,4,1,0,5,'spruce_planks');
 k.box(-1,1,5,1,1,5,'air');
 for(let x of [-1,1])if(!k.at(x,1,4)||k.at(x,1,4)==='snow')k.put(x,1,4,'air');
};
