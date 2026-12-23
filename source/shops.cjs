'use strict';
const {chalet,runner,table,hearth,stack}=require('./chalet.cjs');
const {post,parcel,gift,candy,evergreen,bench}=require('./winter.cjs');
function bakery(k){
 const {put,box,sign,lamp,stairs,chest,bed,resident,banner}=k;
 chalet(k,{w:7,d:7,h:5,roof:'brick',wood:'bricks',plaster:'terracotta',accent:'white',awning:true,emblem:'wreath',chimney:-1});
 // Icing follows the gable. Bright gumdrops frame the wreath.
 for(const s of [-1,1]){
   for(let i=1;i<=8;i++){
    const y=13-i;
    stairs(i*s,y,8,'white_concrete',s<0?'east':'west');
    if(i%2===0)put(i*s,y-1,8,['red_concrete','lime_concrete','yellow_concrete','red_concrete'][i/2-1]);
   }
   for(let j=1;j<=4;j++)put(7*s,j,8,j%2?'white_concrete':'red_concrete');
 }
 runner(k,0,1,5,'red');
 sign(0,3,8,['','GINGERBREAD','Bakery']);
 for(let j of [-1,1])banner(j*6,4,8,'red');
 // Two ovens with a copper flue. Cakes and lit candles are ordinary edible blocks.
 box(-6,1,-6,-3,4,-4,'bricks');
 for(let i of [-5,-4]){
  put(i,1,-4,'furnace',{facing:'south'});put(i,2,-5,'shroomlight');
  put(i,3,-4,'waxed_cut_copper_stairs',{facing:'north'});
  put(i,2,-4,'waxed_copper_grate');
 }
 box(-6,1,1,-2,1,1,'spruce_planks');
 for(let i of [-6,-4,-2])put(i,2,1,i===-4?'cake':'red_candle_cake',i===-4?{}:{lit:true});
 chest(-3,2,1,'bakery');put(-5,2,1,'decorated_pot');
 sign(-4,1,2,['* Bakery *','Chime I','RED','Berry']);
 put(-6,1,-2,'crafting_table');put(-6,1,-1,'smoker',{facing:'east'});
 table(k,3,3);table(k,3,-1);
 box(1,1,-4,6,1,-4,'spruce_planks');put(1,2,-4,'potted_poppy');
 chest(4,2,-4,'baking_supplies');bed(4,-5,'white');bed(2,-5,'red');
 resident(-4,-2,'butcher');
 post(k,-9,8);post(k,9,8);
 evergreen(k,8,-10,10);evergreen(k,-8,-11,9);
 // Woodpile behind the kitchen.
 for(let x=-3;x<=3;x++)box(x,1,-12,x,2-(Math.abs(x)===3?1:0),-10,'spruce_log',{axis:'z'});
}
function postOffice(k){
 const {box,put,resident,lamp,plank,sign,book,bed,chest,banner,stairs}=k;
 chalet(k,{w:7,d:7,h:6,roof:'waxed_oxidized_cut_copper',wood:'stripped_dark_oak_wood',plaster:'white_concrete',accent:'cyan',emblem:'star',trim:'dark_oak',chimney:1});
 runner(k,0,0,5,'cyan');
 // A big sealed envelope, relieved from the face of the gable.
 for(let i=-3;i<=3;i++)for(let j=0;j<=3;j++){
   put(i,8+j,8,j===Math.abs(i)?'light_gray_concrete':'white_concrete');
 }
 put(0,9,9,'red_concrete');sign(0,3,8,['','NORTH POLE','Post Office']);
 box(-6,1,1,-2,1,1,'dark_oak_planks');put(-3,2,1,'waxed_copper_golem_statue',{facing:'south'});
 sign(-4,1,2,['* Post Office *','Chime II','BLUE','Frost']);
 chest(-5,2,1,'letters');
 for(let j=-5;j<=-1;j++){
  for(let y=1;y<=4;y++)put(-6,y,j,(y+j)%2?'chiseled_bookshelf':'bookshelf',{...((y+j)%2?{facing:'east'}:{})});
 }
 put(-4,1,-3,'cartography_table');put(-3,1,-3,'crafting_table');
 resident(-4,-2,'cartographer');
 box(3,1,-2,3,1,4,'spruce_planks');
 for(let i=0;i<=2;i++)parcel(k,3,2,i*2-2,['blue','green','red'][i],'white');
 chest(3,2,4,'parcels','west');
 bed(-3,-5,'cyan');bed(2,-5,'green');
 book(5,1,4,'Returned to Sender','Mara',[
   'To the child who asked for a star,\n\nThe real ones are too hot to wrap. We made one for the spruce instead. Look up from the bell.\n\nWith love,\nThe night shift',
   'P.S. If you see Pip, remind him to shut the hatch behind the wrapping bench. Quill is tired of hearing music through the floor.\n\n- Mara, Postmaster',
   'Did you mend the music box? Hold plain paper in your main hand and press the button on the copper stamp. Each sheet makes a postcard. Take one home for a friend.'
 ],'west');
 resident(5,3,'librarian');
 // A public hand press next to Mara's outgoing counter, reachable from the aisle.
 put(-1,0,1,'red_glazed_terracotta');put(-1,1,1,'waxed_chiseled_copper');
 put(-1,2,1,'polished_blackstone_button',{face:'floor',facing:'south'});
 sign(-1,1,2,['POSTCARD PRESS','After the chime','Hold paper','Press above']);
 put(-2,2,1,'red_candle',{candles:2,lit:true});
 // Postbox at the street with a raised flag.
 put(5,1,10,'dark_oak_fence');chest(5,2,10,'letters','south','barrel');
 put(5,3,10,'red_concrete_slab');box(6,1,10,6,4,10,'spruce_fence');put(7,4,10,'red_wool');
 sign(5,2,11,['','OUTGOING','Letters']);
 post(k,-9,8);evergreen(k,-8,-11,10);
 // Short beacon at the far corner. Bell-like roof and a glowing four-sided lantern.
 const x=8,z=-8;
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
  if(Math.abs(i)+Math.abs(j)===4)continue;
  const side=Math.max(Math.abs(i),Math.abs(j))===2;
  if(side){
   box(x+i,1,z+j,x+i,10,z+j,Math.abs(i)+Math.abs(j)===3?'dark_oak_log':'stripped_spruce_wood');
   put(x+i,11,z+j,'waxed_cut_copper');put(x+i,12,z+j,'waxed_oxidized_cut_copper');
   box(x+i,13,z+j,x+i,15,z+j,Math.abs(i)+Math.abs(j)===3?'dark_oak_log':'yellow_stained_glass');
   put(x+i,16,z+j,'dark_oak_planks');
  }
  if(!side){put(x+i,12,z+j,'dark_oak_planks');put(x+i,16,z+j,'dark_oak_planks')}
 }
 box(x,13,z,x,15,z,'ochre_froglight');
 for(let r=3;r>=0;r--){
  const y=20-r;
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(Math.abs(i)+Math.abs(j)<=Math.max(1,2*r-1)){
   put(x+i,y,z+j,'waxed_oxidized_cut_copper');put(x+i,y+1,z+j,'snow');
  }
 }
 put(x,21,z,'waxed_lightning_rod',{facing:'up'});
}
module.exports=site=>site.name==='bakery'?bakery(site.local(-28,0,'east')):postOffice(site.local(28,0,'west'));

