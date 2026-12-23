'use strict';
// A single, cold campsite at the foot of a climb. Keep the canvas and the
// two most important interactables under cover even during a snowstorm.
const {hash}=require('./winter.cjs');
function pitch(k){
 const {box,put,slab,plank,stairs,sign,book,lamp,chest}=k;
 // Start nine blocks below the surface. Feather the edge of the snow apron
 // and leave the corners as native terrain. A solid core backs the tent.
 for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){
  const r=Math.hypot(x,z);
  if(r>4.72&&!(z===-4&&Math.abs(x)<=3))continue;
  const edge=Math.abs(x)===4||z===4;
  const height=edge&&!(z===-4&&Math.abs(x)<=3)&&hash(x,z)<0.55?-1:0;
  for(let y=-9;y<=height;y++)put(x,y,z,y===height?'snow_block':y>=-2?'dirt':hash(x,z,y)<0.4?'andesite':'stone');
  box(x,height+1,z,x,6,z,'air');
  if(!edge&&r>3.4&&hash(x,z)>0.6)put(x,1,z,'snow',{layers:2});
 }
 box(-2,0,-4,2,0,0,'spruce_planks');box(-1,1,-3,1,3,0,'air');
 for(const s of [-1,1]){
  box(2*s,1,-4,s*2,2,0,'red_wool');
  for(let z=-4;z<=0;z++){
   const mat=z===-1||z===-4?'white_wool':'red_wool';
   stairs(2*s,3,z,mat,s<0?'east':'west');
   put(s,3,z,mat);stairs(s,4,z,mat,s<0?'east':'west');
   slab(3*s,1,z,'spruce','top');if(z===-2)put(3*s,2,z,'snow');
  }
  box(s,1,-4,s,2,-4,'white_wool');
  for(let z of [-4,0])box(2*s,1,z,2*s,2,z,'stripped_spruce_log');
 }
 box(0,1,-4,0,4,-4,'red_wool');plank(0,4,-4,0,4,0,'z');box(0,5,-4,0,5,0,'snow');
 for(const s of [-1,1])put(s,2,0,'air');
 put(0,3,0,'white_wool');lamp(0,3,-2,true);
 box(-1,1,-3,-1,1,-2,'blue_carpet');put(-1,1,-1,'white_carpet');
 put(1,1,-3,'crafting_table');put(1,2,-3,'flower_pot');
 chest(-1,1,0,'expedition','south','barrel');
 book(1,1,0,'A Light in the Snow','Eira',[
   'Day 6\n\nWe ran out of dry wood. Then we found a lit lantern under the firs. A second waited a little higher up. Someone keeps this path.',
   'Day 7\n\nAbove the ice we saw a star in daylight. It was on a tree. A man named Bram brought us cocoa in a sleigh drawn by two very patient horses.',
   'We are heading uphill. Follow the lanterns through the grove, climb past the ice and look for a striped pole. Save a sheet of paper for the post office.\n\n- Eira'
 ]);
 for (const [x,z] of [[0,2],[1,2],[0,1],[-1,2],[0,3],[2,2],[-2,2]])put(x,0,z,hash(z,x)<0.6?'gravel':'coarse_dirt');
 put(0,1,2,'campfire',{lit:false,facing:'south'});
 for(let i of [-2,2])plank(i,1,2,i,1,3,'z');
 box(3,1,1,3,3,1,'spruce_fence');lamp(3,4,1);
 put(-3,1,1,'stripped_spruce_log');sign(-3,1,2,['EXPEDITION','CAMP  VII','Gone uphill','- Eira']);
}
function register({json,id,M}){
 const camp=id('expedition_camp');
 // At the projected bottom Y, an even patch reads 9..10. Reject corners
 // too far above or below that, as well as the high ridge and vanilla land.
 json('worldgen/density_function/terrain/camp_offset',{type:M('sub'),left:id('terrain/height'),right:M('y')});
 const corner=(key,acceptable_density)=>({density_function:id('terrain/'+key),corners:'bottom',padding:0,required_corners:4,acceptable_density});
 json('worldgen/template_pool/expedition_camp',{fallback:M('empty'),elements:[{weight:1,element:{
   element_type:M('single_pool_element'),location:camp,processors:M('empty'),projection:'rigid',
   corner_constraint:[corner('height',[76,128]),corner('camp_offset',[6,13])]
 }}]});
 json('worldgen/structure/expedition_camp',{
   type:M('jigsaw'),biomes:id('lantern_grove'),step:'surface_structures',
   spawn_overrides:{},terrain_adaptation:'none',start_pool:camp,start_jigsaw_name:id('origin'),
   size:1,start_height:{absolute:-9},project_start_to_heightmap:'WORLD_SURFACE_WG',
   max_distance_from_center:24,use_expansion_hack:false,liquid_settings:'ignore_waterlogging'
 });
 json('worldgen/structure_set/expedition_camps',{structures:[{structure:camp,weight:1}],placement:{
   type:M('random_spread'),spacing:10,separation:5,salt:7122496,spread_type:'linear'
 }});
}
module.exports={pitch,register};
