'use strict';
// The three short lanes share foundations with their neighboring buildings.
function shelter(k){
 const {put,box,sign,plank,lamp,chest,stairs,slab,book}=k;
 box(-3,0,-2,3,0,2,'spruce_planks');
 box(-2,1,-2,2,3,-2,'stripped_spruce_wood');
 for(const s of [-1,1]){
  for(const z of [-2,2])box(2*s,1,z,2*s,4,z,'dark_oak_log');
  plank(2*s,4,-2,2*s,4,2,'z');
  box(2*s,1,-1,2*s,1,1,'spruce_planks');
  box(2*s,2,-1,2*s,2,0,'yellow_stained_glass_pane');
  lamp(s,3,1,true);
  for(let i=1;i<=3;i++)for(let z=-3;z<=2;z++){
   // The two back corners of the ridge sit beside the Cocoa House eave.
   // Slabs at the ridge keep the two roofs independent at every lot height.
   if(z===-3&&i===1)slab(s,6,z,'green_concrete');
   else stairs(s*i,7-i,z,z===2?'dark_oak':'green_concrete',s<0?'east':'west');
   if(i<=2)stairs(s*i,6-i,z,'spruce',s<0?'west':'east','top');
  }
 }
 plank(0,7,-3,0,7,2,'z');box(0,8,-3,0,8,2,'snow');
 box(-1,4,-2,1,4,2,'spruce_planks');put(0,5,2,'ochre_froglight');
 sign(0,4,3,['','TRAIL SHELTER','Warm up here']);
 stairs(-1,1,-1,'dark_oak','north');chest(1,1,-1,'trail','south','barrel');
 book(0,1,-1,'At Mile Zero','Mara',[
  'Welcome to the North Pole!\n\nUse a compass on the lodestone in the striped pole.\n\nFace the toy soldiers. Cocoa House is on your left and the winter garden is on your right.',
  'Beyond the fair, follow the red carpet to the bell. Left for Ginger and her bakery. Right for my post office. Straight on for Pip and his noisy workshop.',
  'Take a sheet of paper with you. Our postmark is for people who fix things.\n\n- Mara, Postmaster'
 ]);
}
function fort(k){
 const {put,box,sign,lamp,banner,chest,stairs}=k;
 box(-3,0,-4,3,0,3,'packed_ice');box(-2,0,-3,2,0,3,'snow_block');
 for(const s of [-1,1]){
  box(3*s,1,-3,3*s,2,3,'snow_block');
  for(let i=-3;i<=3;i+=2)put(3*s,3,i,'blue_ice');
  box(2*s,1,3,2*s,3,3,'snow_block');
  for(let i=2;i<=3;i++)box(i*s,3,2,i*s,3,3,'packed_ice');
  box(s*2,4,3,s*2,5,3,'spruce_fence');lamp(2*s,6,3);
  banner(s*2,3,4,s>0?'light_blue':'red');
  box(s*3,3,-3,s*3,4,-3,'blue_ice');
  lamp(3*s,5,-3);
  for(let i=1;i<=2;i++)put(i*s,3,-3,'snow_block');
 }
 box(-2,1,-3,2,2,-3,'snow_block');put(0,2,-3,'target');
 put(0,3,-3,'ochre_froglight');put(0,4,-3,'carved_pumpkin',{facing:'south'});
 put(0,5,-3,'red_wool_slab');
 chest(2,1,1,'snowball','west','barrel');sign(1,1,1,['SNOWBALL FORT','Aim for the','bullseye!','- Finn'],'west');
 stairs(-2,1,-1,'spruce','west');box(-2,1,1,-2,1,2,'snow_block');
}
function carols(k){
 const {put,box,sign,plank,lamp,stairs,slab,chest}=k;
 box(-3,0,-3,3,0,3,'spruce_planks');box(-3,1,-3,3,1,3,'air');
 for(const i of [-1,1]){
  for(const j of [-1,1]){
   box(i*3,1,j*3,i*3,4,j*3,'dark_oak_log');lamp(i*2,3,j*2,true);
   put(i*2,4,j*2,'waxed_chiseled_copper');
  }
  plank(-3,4,i*3,3,4,i*3);plank(i*3,4,-3,i*3,4,3,'z');
  sign(0,4,i*4,['','CAROL PAVILION','Play a record'],i>0?'south':'north');
  for(let j=-2;j<=2;j++)stairs(2*i,1,j,'spruce',i>0?'east':'west');
  for(const j of [-1,1])put(i*3,1,j*2,'note_block');
 }
 put(-2,1,0,'jukebox');chest(2,1,0,'carols','west','barrel');
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  let r=Math.max(Math.abs(i),Math.abs(j)),y=8-r;
  if(r===4){if(!i||i*j&&Math.abs(i)+Math.abs(j)===8)continue;slab(i,y,j,'waxed_oxidized_cut_copper','top')}
  else {put(i,y,j,Math.abs(i)===Math.abs(j)?'waxed_cut_copper':'waxed_weathered_cut_copper');if(!i||!j)put(i,y+1,j,'snow')}
 }
 put(0,9,0,'ochre_froglight');put(0,10,0,'waxed_lightning_rod',{facing:'up'});
}
module.exports={shelter,fort,carols};
