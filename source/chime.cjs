'use strict';
module.exports=({json,fn,id,M,ground})=>{
 const structure='#northpole:on_polar_maps';
 const display=(item,title,description,extra={})=>({icon:{id:M(item)},title:{text:title},description:{text:description},...extra});
 json('advancement/arrival',{parent:M('adventure/root'),
  display:display('spruce_sapling','Above the Snow Line','Visit the North Pole and find the night shift at the toy workshop.',{announce_to_chat:false}),
  criteria:{visit:{trigger:M('location'),conditions:{player:{type:M('entity_properties'),entity:'this',predicate:{[M('location')]:{structures:structure}}}}}},
  rewards:{function:id('arrival')}});
 fn('arrival',[
  'title @s actionbar {text:"The North Pole",color:"gold",bold:true}',
  'playsound minecraft:block.note_block.chime player @s ~ ~ ~ 0.7 1.5',
  'particle minecraft:snowflake ~ ~1 ~ 1.2 0.8 1.2 0.02 36 normal @s'
 ]);
 json('advancement/midnight',{parent:id('arrival'),
  display:display('red_bundle','The Midnight Chime','Wake the music box hidden beneath the toy workshop.',{frame:'challenge',hidden:true}),
  criteria:{melody:{trigger:M('impossible')}},
  rewards:{experience:50,loot:[id('rewards/midnight')],function:id('chime/celebrate')}});
 // Keep the last note ready if the player's 36 normal slots are full.
 json('predicate/parcel_space',{type:M('any_of'),terms:['hotbar.*','inventory.*'].map(slot=>({
  type:M('entity_properties'),entity:'this',predicate:{[M('slots')]:{[slot]:{count:0}}}
 }))});
 const notes=['red','light_blue','lime','yellow'];
 const msg=(s,c)=>'title @s actionbar '+JSON.stringify({text:s,color:c});
 const play=(sound,p)=>'playsound minecraft:'+sound+' player @s ~ ~ ~ 0.9 '+p;
 const reset=[1,2,3].map(i=>'tag @s remove np.chime_'+i);
 fn('chime/miss',[...reset,play('block.note_block.bass',0.6),msg('The tune slipped away. Start again at I.','gray')]);
 fn('chime/celebrate',[...reset,play('block.amethyst_block.resonate',1),play('block.bell.resonate',1.35),
  'particle minecraft:totem_of_undying ~ ~1 ~ 0.6 0.5 0.6 0.32 48 normal @s',
  'tellraw @s {text:"A little red parcel tumbles out of the music box.",color:"gold",italic:true}',
  'tellraw @s {text:"Look up when you get outside! Ring the Tree Square bell for an encore.",color:"yellow"}',
  'tellraw @s {text:"Mara has a postcard for you. Bring plain paper to the post office.",color:"aqua"}',
  'execute at @e[type=minecraft:marker,tag=np.square,sort=nearest,distance=..84,limit=1] run function northpole:lights/welcome']);
 for(const [j,c] of notes.entries()){
   const name='chime/'+c;
   json('advancement/'+name,{criteria:{button:{trigger:M('default_block_use'),conditions:{location:{type:M('all_of'),terms:[
    {type:M('match_block'),blocks:M('polished_blackstone_button'),state:{face:'floor'}},
    {type:M('location_check'),predicate:{structures:structure,position:{y:{min:ground-6,max:ground-3.01}}}},
    {type:M('location_check'),offsetY:-1,predicate:{block:{blocks:M(c+'_concrete')}}},
    {type:M('location_check'),offsetY:-2,predicate:{block:{blocks:M('waxed_chiseled_copper')}}}
   ]}}}},rewards:{function:id(name)}});
   const lines=['advancement revoke @s only '+id(name),
      'execute if entity @s[advancements={northpole:midnight=true}] run return run '+play('block.note_block.chime',[0.8,1,1.2,1.6][j])];
   if(!j)lines.push(...reset);
   else {
     lines.push('execute unless entity @s[tag=np.chime_'+j+'] run return run function northpole:chime/miss');
     if(j===3)lines.push('execute unless predicate northpole:parcel_space run return run '+msg('Free one slot, then play the last note again.','gold'));
     lines.push('tag @s remove np.chime_'+j);
   }
   lines.push(play('block.note_block.chime',[0.8,1,1.2,1.6][j]));
   if(j<3)lines.push('tag @s add np.chime_'+(j+1),msg(['I     .     .     .','I     II     .     .','I     II     III     .'][j],'yellow'));
   else lines.push('advancement grant @s only northpole:midnight');
   fn(name,lines);
 }
};
