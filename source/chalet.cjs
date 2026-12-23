'use strict';
const {hash}=require('./winter.cjs');
// Local +Z is the front, with all rotations baked into the exported template.
function chalet(k,{w=5,d=5,h=5,wood='stripped_spruce_wood',plaster='white_terracotta',beam='dark_oak_log',roof='red_concrete',trim='spruce',accent='red',chimney=1,loft=true,side='spruce',awning=false,emblem='star'}={}){
 const {put,box,at,plank,stairs,slab,door,lamp,banner}=k;
 const log=(x,y,z,a,j,c,axis)=>plank(x,y,z,a,j,c,axis,beam);
 // Continue the finished grade for one block beneath the eaves. Keep any
 // through-path, then let the snow roll up or down beyond the window boxes.
 for(let x=-w-1;x<=w+1;x++)for(let z=-d-1;z<=d+1;z++){
   if(Math.abs(x)<=w&&Math.abs(z)<=d)continue;
   if(!at(x,0,z))put(x,0,z,'snow_block');
   if(at(x,1,z)==='snow')put(x,1,z,'air');
 }
 box(-w,-1,-d,w,0,d,'stone_bricks');
 box(-w+1,0,-d+1,w-1,0,d-1,side+'_planks');
 box(-w+1,1,-d+1,w-1,h-1,d-1,'air');
 for(const s of [-1,1]){
  box(-w,1,s*d,w,h,s*d,plaster);
  box(s*w,1,-d,s*w,h,d,plaster);
  box(-w,1,s*d,w,1,s*d,wood);box(s*w,1,-d,s*w,1,d,wood);
  log(s*w,h,-d-1,s*w,h,d+1,'z');log(-w,h,s*d,w,h,s*d,'x');
  for(const j of [-1,1])log(s*w,1,d*j,s*w,h,d*j,'y');
  const mid=Math.floor(w*0.62);
  for(const j of [-1,1]){
   let l=mid*j;
   for(let u=-(w>=6?1:0);u<=(w>=6?1:0);u++){
    box(l+u,2,s*d,l+u,3,s*d,'light_blue_stained_glass_pane');
    if(at(l+u,0,s*(d+1))==='dirt_path')put(l+u,0,s*(d+1),'stone_bricks');
    slab(l+u,1,s*(d+1),trim,'top');
    if(u===0)put(l,2,s*(d+1),j===s?'potted_spruce_sapling':'potted_poppy');
   }
   // Keep the space beside a one-block window box clear. Open shutters
   // directly beside a flowerpot can catch a villager stepping off the sill.
   if(w>=6)for(const a of [-1,1]){
    const v=l+a*2;
    if(Math.abs(v)>1&&Math.abs(v)<w)put(v,2,s*(d+1),trim+'_trapdoor',{facing:s>0?'south':'north',open:true});
   }
  }
  for(let j=-d+2;j<=d-2;j+=4){
    box(s*w,2,j,s*w,3,j+1,'light_blue_stained_glass_pane');
    if(j+2<d)log(s*w,1,j+2,s*w,h-1,j+2,'y');
    for(let b=j;b<=j+1;b++)slab(s*(w+1),1,b,trim,'top');
  }
  for(const m of [-1,1])log(m,1,s*d,m,h-1,s*d,'y');
 }
 // Front gable, contrasting frame and a central mullioned window at the back.
 for(let v=1;v<=w;v++)for(const s of [-1,1]){
   let span=w-v;
   box(-span,h+v,s*d,span,h+v,s*d,v===1?wood:plaster);
   put(0,h+v,s*d,beam);
   if(span>0)for(const j of [-span,span])put(j,h+v,s*d,wood);
 }
 for(let v=2;v<=Math.min(4,w-1);v++)for(const x of [-1,1])put(x,h+v,-d,'yellow_stained_glass');
 if(loft){
  box(-w+1,h,-d+1,w-1,h,d-1,side+'_planks');
  for(let z=-d+2;z<=d-2;z+=4)log(-w+1,h,z,w-1,h,z,'x');
  put(0,h+1,0,'ochre_froglight');
 }
 // Deep projecting eaves with alternating snow and colored stair runs.
 for(let x=-w-1;x<=w+1;x++){
  const v=w+1-Math.abs(x),y=h+v;
  for(let z=-d-1;z<=d+1;z++){
    const gable=Math.abs(z)===d+1,material=gable?trim:roof;
    if(!x){
     put(x,y,z,trim+'_planks');slab(x,y+1,z,'white_concrete');
    }else{
     const uphill=x<0?'east':'west',back=x>0?'east':'west';
     if(v>0)stairs(x,y-1,z,material,back,'top');
     if(gable||v===0||hash(x,z,d)<0.26||Math.abs(z)===d)stairs(x,y,z,material,uphill);
     else{
       put(x,y,z,material==="brick"?"bricks":material==="deepslate_tile"?"deepslate_tiles":material);put(x,y+1,z,'snow',{layers:1+Math.floor(3*hash(z,x,4))});
     }
    }
  }
 }
 // Carved gable crest.
 const cz=d+1,cy=h+Math.max(2,Math.floor(w*0.44));
 if(emblem==='clock'&&w>=6){
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    if(Math.abs(i)+Math.abs(j)>3)continue;
    put(i,cy+j,cz,Math.max(Math.abs(i),Math.abs(j))===2?'waxed_cut_copper':'smooth_quartz');
   }
   put(0,cy,cz+1,'waxed_chiseled_copper');put(0,cy+1,cz+1,'black_concrete');put(1,cy,cz+1,'black_concrete');
 }else if(emblem==='wreath'){
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)put(i,cy+j,cz,i||j?'spruce_leaves':'ochre_froglight',i||j?{persistent:true}:{});
   put(0,cy-1,cz+1,'red_wool');
 }else{
   for(const [u,v] of [[-1,0],[1,0],[0,1],[0,-1]])put(u,cy+v,cz,accent+'_concrete');
   put(0,cy,cz,'ochre_froglight');
 }
 // Recessed entrance, shelter and two sidelights.
 door(0,d,'south',side);put(0,0,d,side+'_planks');put(0,3,d,'yellow_stained_glass');
 for(const x of [-1,1]){
   put(x,3,d+1,trim+'_fence');lamp(x,2,d+1,true);
 }
 for(let i=-2;i<=2;i++){
   const c=awning?(Math.abs(i)%2?'white':accent)+'_wool':trim;
   stairs(i,4,d+1,c,'north');slab(i,4,d+2,c);
 }
 box(-1,0,d+1,1,0,d+2,side+'_planks');
 box(0,1,d+1,0,2,d+2,'air');
 for(const s of [-1,1])for(const j of [-1,1]){
   const x=(w-2)*s,z=(d-2)*j;
   put(x,h,z,beam);lamp(x,h-1,z,true);
 }
 if(chimney)stack(k,chimney*(w-2),-d+2,h+6);
}
function stack(k,x,z,h){
 const {box,put,slab,stairs}=k;
 box(x,1,z,x,h,z,'bricks');put(x,h-1,z,'polished_blackstone_bricks');
 put(x,h+1,z,'campfire',{lit:true});
 for(let i of [-1,1]){
   put(x+i,h+1,z,'spruce_trapdoor',{open:true,facing:i>0?'east':'west'});
   put(x,h+1,z+i,'spruce_trapdoor',{open:true,facing:i>0?'south':'north'});
 }
}
function runner(k,x,z1,z2,color){
 for(let z=z1;z<=z2;z++)for(let i=-1;i<=1;i++)k.put(x+i,1,z,(i&&z%3===0?'white':color)+'_carpet');
}
function table(k,x,z,n=3){
 const {put,stairs}=k;
 for(let i=0;i<n;i++){
   put(x+i,1,z,'spruce_slab',{type:'top'});
   if(i%2===0){stairs(x+i,1,z-1,'dark_oak','north');stairs(x+i,1,z+1,'dark_oak','south')}
 }
 put(x+Math.floor(n/2),2,z,'red_candle',{lit:true,candles:3});
}
function hearth(k,x,z){
 const {box,put,plank,slab}=k;
 box(x-2,1,z-1,x+2,4,z-1,'bricks');box(x-2,1,z,x+2,3,z,'bricks');
 box(x-1,1,z,x+1,2,z,'air');put(x,1,z,'campfire');
 box(x-1,1,z+1,x+1,1,z+1,'iron_bars');
 for(let i=-2;i<=2;i++)slab(x+i,3,z+1,'dark_oak','top');
 for(let i of [-1,1])put(x+i,4,z+1,i<0?'potted_spruce_sapling':'red_candle',i<0?{}:{lit:true,candles:2});
}
module.exports={chalet,runner,table,hearth,stack};

