'use strict';
const {chalet,runner,stack}=require('./chalet.cjs');
const {candy,post,parcel,evergreen}=require('./winter.cjs');
module.exports=site=>{
 const k=site.local(0,-30);
 const {put,box,plank,lamp,stairs,slab,book,chest,sign,bed,resident,banner}=k;
 chalet(k,{w:9,d:9,h:6,plaster:'bricks',wood:'polished_tuff',trim:'dark_oak',roof:'red_concrete',emblem:'clock',chimney:0});
 // North-light windows, double smokestacks and striped factory caps.
 for(const s of [-1,1]){
  const u=7*s;
  stack(k,u,-6,s>0?16:13);
  for(let y=9;y<(s>0?15:12);y++)put(u,y,-6,y%2?'smooth_quartz':'red_concrete');
  for(const j of [-3,1,5]){
   for(let i=4;i<=6;i++){
    const y=16-i;box(s*i,y-1,j,s*i,y,j+1,'cyan_stained_glass');
    box(s*i,y+1,j,s*i,y+1,j+1,'air');
   }
  }
  banner(8*s,5,10,s>0?'green':'red');
  candy(k,s*8,11,-s,7);
  post(k,s*10,12);
  // The side street enters between the beds and benches. Villagers outside the
  // rear windows can get back inside without walking around to the clock.
  const entry=-2;
  for(const z of [entry-1,entry+1]){
   box(9*s,1,z,9*s,5,z,'dark_oak_log');
   put(10*s,1,z,'air');
  }
  put(10*s,1,entry,'air');
  k.door(9*s,entry,s<0?'west':'east','spruce',s<0?'right':'left');
  put(9*s,3,entry,'yellow_stained_glass');
  put(9*s,0,entry,'spruce_planks');
  put(10*s,5,entry,'dark_oak_log',{axis:'x'});lamp(10*s,4,entry,true);
  for(let i=10;i<=12;i++)put(i*s,0,entry,i===10?'spruce_planks':'stone_bricks');
  // Raised spindles on the clock face.
  for(let v=1;v<=4;v++)put(4*s,6+v,10,v%2?'waxed_chiseled_copper':'waxed_copper_grate');
  put(4*s,8,11,'waxed_copper_bulb',{lit:true});
 }
 sign(0,3,10,['','TOY WORKSHOP','Night shift']);
 runner(k,0,2,7,'red');
 // Belt of part-built wind-up toys, a repair bench, and a wrapping station.
 for(let z=-5;z<=5;z++){
  put(-4,1,z,z%2?'waxed_exposed_cut_copper':'polished_blackstone');
  if(z%2===0)put(-4,2,z,'rail',{shape:'north_south'});
  else put(-4,2,z,z===-5?'waxed_oxidized_copper_golem_statue':'waxed_copper_golem_statue',{facing:'east',copper_golem_pose:['sitting','standing','running','star','running','standing'][(z+5)/2]});
 }
 for(let i of [-7,7])for(let j of [-1,4]){
  box(i,1,j,i,4,j,'bookshelf');put(i,5,j,'waxed_chiseled_copper');
 }
 for(let i=-2;i<=2;i++){
  put(i,1,-8,'spruce_planks');put(i,2,-8,i%2?'crafting_table':'waxed_chiseled_copper');
  put(i,3,-8,'waxed_copper_bulb',{lit:true});
 }
 for(const x of [-2,2])for(const j of [-5,0,5]){box(x,5,j,x,5,j,'iron_chain');lamp(x,4,j,true)}
 box(4,1,-2,4,1,4,'spruce_planks');
 for(let i=0;i<3;i++)parcel(k,4,2,2*i-2,['green','red','blue'][i],'yellow');
 put(4,2,4,'waxed_copper_golem_statue',{facing:'west',copper_golem_pose:'sitting'});
 put(7,1,2,'smithing_table');put(-7,1,2,'grindstone',{facing:'east',face:'floor'});
 put(7,1,6,'crafting_table');put(-7,1,-3,'chipped_anvil',{facing:'south'});
 chest(4,2,3,'toybench','west');chest(-7,1,6,'toybench','east');
 bed(-7,-7,'lime');bed(-5,-7,'red');
 resident(6,2,'toolsmith');resident(-6,2,'weaponsmith');
 book(2,1,6,'Night Shift','Pip',[
  'The toys keep dancing after we stop the belt. There is music in the floorboards!\n\nI saw Claus lift a hatch in the far right corner, behind the wrapping bench.',
  'Tess found four brass labels. Ginger has the first at the bakery. Ask Mara at the post office, then Bram at the barn. The last is by the tree.\n\nKeep the words in order.\n- Pip'
 ]);
 // The cellar has no exposed switch or open hole. Lift the hinged panel to reach the ladder.
 box(-9,-8,-8,9,-1,6,'stone_bricks');
 box(-8,-7,-7,8,-2,5,'air');
 box(-8,-8,-7,8,-8,5,'polished_tuff');
 box(-8,-1,-7,8,-1,5,'dark_oak_planks');
 for(let x of [-8,-4,0,4,8]){
  box(x,-7,-7,x,-2,-7,'dark_oak_log');box(x,-7,5,x,-2,5,'dark_oak_log');
  plank(x,-2,-7,x,-2,5,'z','dark_oak_log');
  for(let z of [-2,3])lamp(x,-3,z,true);
 }
 for(let x of [-6,-2,2,6])for(let z of [0,4])put(x,-8,z,'pearlescent_froglight');
 for(let i=-5;i<=5;i++)for(let j=-1;j<=3;j++)if(Math.abs(i)+Math.abs(j-1)<6)put(i,-8,j,(i+j)%2?'red_wool':'red_terracotta');
 box(8,-7,-4,8,0,-4,'ladder',{facing:'west'});
 put(8,1,-4,'spruce_trapdoor',{half:'bottom',facing:'west'});
 sign(8,2,-5,['','Staff only','v  v  v'],'west','white');
 // The same support pattern is required by the four advancement listeners.
 const keys=[['yellow','GOLD','Star'],['lime','GREEN','Fir'],['red','RED','Berry'],['light_blue','BLUE','Frost']];
 for(let i=0;i<keys.length;i++){
  let x=i*4-6;const [c,txt,symbol]=keys[i];
  put(x,-7,-4,'waxed_chiseled_copper');put(x,-6,-4,c+'_concrete');
  put(x,-5,-4,'polished_blackstone_button',{face:'floor',facing:'south'});
  sign(x,-6,-3,['',txt,symbol]);
  box(x-1,-7,-7,x+1,-2,-7,c+'_stained_glass');
  box(x-1,-7,-8,x+1,-2,-8,'ochre_froglight');
  for(let j=-1;j<=1;j++){
    const len=[2,5,3][j+1]+(i+j)%2;
    box(x+j,-7,-6,x+j,-8+len,-6,'waxed_cut_copper');
    put(x+j,-8+len,-6,'waxed_chiseled_copper');
  }
 }
 book(0,-7,1,'The Midnight Chime','Nicholas',[
  'Four notes wake the midnight sleigh.\n\nSeek the brass signs marked Chime I to IV. Read the words in number order, then press the four matching buttons here.',
  'I     Bakery\nII    Post office\nIII   Sleigh barn\nIV    Tree square\n\nA low note resets the tune. Each visitor can earn a present.\n\n- Nicholas'
 ]);
 for(let s of [-1,1]){
  put(s*6,-7,3,'spruce_planks');put(s*6,-6,3,'waxed_copper_golem_statue',{facing:'north',copper_golem_pose:'star'});
  banner(s*4,-4,4,'red','north');
 }
};

