'use strict';
module.exports=({json,id,M,mc,van})=>{
 const roll=(min,max)=>min===max?min:{type:M('uniform'),min,max};
 const named=(text,color='gold',lore=[])=>({[M('item_name')]:{text,color,italic:false},...(lore.length?{[M('lore')]:lore.map(text=>({text,color:'gray',italic:false}))}:{})});
 const item=(kind,a=1,b=a,weight=1,props={})=>{
  const mod=[];
  if(a!==1||b!==1)mod.push({type:M('set_count'),count:roll(a,b)});
  if(Object.keys(props).length)mod.push({type:M('set_components'),components:props});
  return {type:M('item'),name:M(kind),...(weight!==1?{weight}:{}),...(mod.length?{modifier:mod}:{})};
 };
 const pool=(entries,a=1,b=a)=>({rolls:roll(a,b),entries});
 const empty=weight=>({type:M('empty'),weight});
 const table=(name,...pools)=>json('loot_table/chests/'+name,{type:M('chest'),pools,random_sequence:id('chests/'+name)});
 const chart={type:M('item'),name:M('snowy_village_map'),modifier:[
  {type:M('set_components'),components:{...named('North Pole Explorer Map','aqua',['Follow the snowy village marker.','Look for the star above the clouds.']),[M('custom_data')]:{northpole_chart:true}}},
  {type:M('exploration_map'),destination:'#northpole:on_polar_maps',decoration:M('village_snowy'),zoom:2,search_radius:12,skip_existing_chunks:false},
  {type:M('filtered'),item_filter:{predicates:{[M('map_id')]:{}}},on_fail:{type:M('discard')}}
 ]};
 table('explorer_map',pool([chart]));
 // A separate last pool preserves every existing entry, roll and map destination.
 for(const [name,odds] of [['abandoned_camp_common_chest',4],['abandoned_camp_secret_chest',2],['village/village_cartographer',3]]){
   const key='loot_table/chests/'+name,t=van(key);
   t.pools.push(pool([chart,empty(odds-1)]));mc(key,t);
 }
 const cookies=(a,b)=>item('cookie',a,b,1,{...named('Gingerbread Star','gold',['Baked at Tree Square.']),[M('food')]:{nutrition:4,saturation:2.4}});
 const fruit=item('sweet_berries',3,8,4,named('Frosted Berries','red'));
 const bells=item('gold_nugget',2,6,4,named('Jingle Bells','yellow'));
 const rocket=item('firework_rocket',2,5,3,{...named('Holly Star','green'),[M('fireworks')]:{flight_duration:1,explosions:[{shape:'star',colors:[13378857,2193737,16773304],fade_colors:[16771354],has_twinkle:true,has_trail:true}]}});
 const toy=item('waxed_copper_golem_statue',1,1,3,named('Wind-up Helper','gold'));
 const toys=[toy,rocket,item('minecart',1,1,2,named('Tin Train','aqua')),item('rail',3,8,5),item('note_block',1,2,4),item('snowball',3,7,4),item('music_disc_cat'),item('emerald',1,2,3)];
 const stocking=[fruit,bells,item('cookie',2,5,6),item('cocoa_beans',2,5,4),item('red_candle',1,3,3),item('honey_bottle',1,1,3),item('emerald',1,2,2),item('golden_carrot',1,2,2)];
 table('stocking',pool(stocking,2,4));
 table('under_the_tree',pool([cookies(2,5)]),pool(toys,1,2),pool(stocking,1,3));
 table('bakery',pool([cookies(5,10)]),pool([fruit,item('pumpkin_pie',1,3,4),item('cake',1,1,2),item('bread',2,4,4),item('milk_bucket',1,1,2),item('cookie',2,6,6)],3,5));
 table('baking_supplies',pool([item('wheat',3,7,6),item('sugar',2,5,5),item('egg',2,4,4),item('cocoa_beans',2,5,5),item('honey_bottle',1,1,2),item('milk_bucket',1,1,2)],3,5));
 table('toybench',pool([toy,bells]),pool(toys,2,4),pool([item('copper_ingot',2,4,5),item('redstone',2,5,4),item('iron_ingot',1,3,2),item('string',2,4,4)],1,3));
 const note=item('paper',1,1,3,named('Unsent Wish','aqua',['Dear Nicholas,','Can I bring my snowman inside?','He looks cold.']));
 table('letters',pool([item('paper',2,4)]),pool([item('paper',2,6,5),note,item('feather',1,3,3),item('ink_sac',1,3,3),item('book',1,2,3),item('writable_book',1,1,2),item('glow_ink_sac',1,3,2)],2,5));
 table('parcels',pool([item('compass'),item('map'),item('red_bundle')]),pool([item('paper',2,5,4),note,fruit,item('lead'),item('emerald',1,3,2),item('string',2,6,3)],2,4));
 table('stable',pool([item('wheat',4,10,6),item('apple',2,5,5),item('carrot',2,5,4),item('saddle'),item('leather',2,4,3),item('lead',1,2,3),item('golden_carrot',1,3,2)],3,5));
 table('sleigh',pool([rocket]),pool([bells,item('saddle'),item('leather_horse_armor'),item('golden_carrot',1,2,4),item('lead',1,2,3)],2,3));
 table('skate_hut',pool([item('leather_boots',1,1,1,{...named('Pond Skates','aqua'),[M('dyed_color')]:0x72cee7})]),pool([item('snowball',2,7,4),item('packed_ice',1,3,2),item('spruce_boat'),item('arrow',3,8,3),cookies(2,4)],2,4));
 table('weaver',pool([item('red_wool',2,6,4),item('green_wool',2,6,4),item('yellow_dye',1,3,3),item('red_banner'),item('shears'),item('string',2,4,3),item('emerald')],3,5));
 table('lanterns',pool([item('lantern',1,3,4),item('copper_lantern',1,2,3),item('iron_nugget',3,8,5),item('candle',2,5,3),item('amethyst_shard',1,3,3),item('glowstone_dust',1,4,2)],3,5));
 // Each road has a reason to follow it. Modest supplies fit the trade.
 table('bell_loft',pool([item('note_block',1,3)]),pool([bells,item('packed_ice',2,4),item('redstone',2,4)],1,2));
 table('starlight',pool([item('spyglass',1,1,1,named('Pole Star Spyglass','aqua',['The other stars dance around it.']))]),pool([item('amethyst_shard',1,3),item('blue_candle',1,3),item('glow_ink_sac',1,2)],1,2));
 table('charts',pool([item('compass')]),pool([item('map'),item('paper',3,6),item('ink_sac',1,3),item('feather',1,2)],2,3));
 table('runners',pool([item('spruce_boat',1,1,1,named('Practice Sleigh','green',['Best on a frozen pond.']))]),pool([item('leather',1,3),item('spruce_planks',2,5),item('copper_ingot',1,3),item('iron_nugget',2,5)],2,3));
 table('carving',pool([item('packed_ice',2,5)]),pool([item('snowball',2,5),item('light_blue_stained_glass',1,3),item('snow_block',1,5)],1,3));
 table('cocoa',pool([item('honey_bottle',1,2,1,named('Hot Cocoa','gold',['Sweetened with a spoonful of honey.']))]),pool([cookies(2,4),item('cocoa_beans',3,6),item('milk_bucket'),item('sugar',1,3)],2,3));
 table('peppermint',pool([item('sugar',3,6,1,{...named('Peppermint Drops','red',['Twisted by hand.']),[M('consumable')]:{consume_seconds:0.8},[M('food')]:{nutrition:2,saturation:0.8}})]),pool([cookies(1,2),item('red_dye',1,3),item('sweet_berries',1,4),item('white_candle',1,3)],1,3));
 table('garden',pool([item('cocoa_beans',3,7)]),pool([item('poppy',1,3),item('red_tulip'),item('bone_meal',3,7),item('flower_pot'),item('spruce_sapling',1,2)],2,4));
 table('snowball',pool([item('snowball',8,14)],2,3),pool([item('carved_pumpkin'),item('snow_block',1,3),item('leather_helmet',1,1,1,named("Finn's Helmet",'aqua'))]));
 table('expedition',pool([item('paper',2,4)]),pool([item('torch',4,7),item('bread',2,4),item('baked_potato',2,5)],2,3),pool([item('compass'),item('leather_boots',1,1,1,named("Eira's Snow Boots",'aqua')),item('lantern'),item('lead'),item('spruce_sapling',1,2)],1,2));
 table('trail',pool([item('compass')]),pool([item('torch',2,6),cookies(2,4),item('bread',1,2),item('paper',2,4)],2,3));
 table('carols',pool([item('music_disc_cat'),item('music_disc_chirp'),item('music_disc_wait'),item('music_disc_mellohi')]),pool([item('note_block'),item('candle',1,3),bells]));
 json('instrument/sleigh_bell',{description:{text:'Sleigh Bell'},range:64,use_duration:1.5,sound_event:M('block.bell.resonate')});
 const horn=item('goat_horn',1,1,1,{...named('Call of the Sleigh','gold',['A clear note over fresh snow.']),[M('instrument')]:id('sleigh_bell')});
 table('claus',pool([horn]),pool([cookies(3,6)]),pool([bells,rocket,item('emerald',1,4,4),item('golden_apple'),item('name_tag'),item('clock'),item('book',1,3,3)],2,4));
 const boots={id:M('leather_boots'),count:1,components:{
  ...named('Midnight Runners','aqua',['For the long way home.','- Nicholas']),
  [M('dyed_color')]:0xb61e30,[M('trim')]:{pattern:M('spire'),material:M('gold')},
  [M('enchantments')]:{[M('frost_walker')]:2,[M('feather_falling')]:4,[M('unbreaking')]:3}
 }};
 const present=item('red_bundle',1,1,1,{...named("Santa's Present",'gold',['Tied with a golden ribbon.']),[M('enchantment_glint_override')]:true,[M('bundle_contents')]:[boots],[M('custom_data')]:{northpole_present:true}});
 json('loot_table/rewards/midnight',{type:M('advancement_reward'),pools:[pool([present])]});
};

