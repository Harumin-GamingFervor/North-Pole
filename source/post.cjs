'use strict';
module.exports=({json,fn,id,M,ground})=>{
 // Use the map's actual component and filled map ID. A renamed village map
 // cannot award this advancement. The map is optional for the puzzle.
 json('advancement/letter',{parent:M('adventure/root'),display:{
   icon:{id:M('snowy_village_map')},title:{text:'A Letter from the North'},
   description:{text:'Find a North Pole Explorer Map and follow the snowy village marker.'},
   announce_to_chat:false
 },criteria:{chart:{trigger:M('inventory_changed'),conditions:{items:[{
   items:M('snowy_village_map'),predicates:{[M('custom_data')]:{northpole_chart:true},[M('map_id')]:{}}
 }]}}}});
 // The press is a floor button on the post office counter, distinct from
 // the musical keys. Account for each possible floor height and rotation.
 const used='post/press';
 json('advancement/'+used,{criteria:{stamp:{trigger:M('default_block_use'),conditions:{location:{type:M('all_of'),terms:[
   {type:M('match_block'),blocks:M('polished_blackstone_button'),state:{face:'floor'}},
   {type:M('location_check'),predicate:{structures:'#northpole:on_polar_maps',position:{y:{min:ground+1,max:ground+3.99}}}},
   {type:M('location_check'),offsetY:-1,predicate:{block:{blocks:M('waxed_chiseled_copper')}}},
   {type:M('location_check'),offsetY:-2,predicate:{block:{blocks:M('red_glazed_terracotta')}}}
 ]}}}},rewards:{function:id(used)}});
 const text=(text,color='black',extra={})=>({text,color,...extra});
 const label=(s,c)=>text(s,c,{italic:false});
 const tree=[text('    NORTH POLE\n','dark_red',{bold:true}),text('     *  Mile Zero  *\n\n','dark_aqua')];
 // Text illustration uses only the default font and fits a 114-pixel book line.
 for(const [i,line] of ['*','^','^o^','^*^^^','^','^^^','^o^*^','^^^o^^^','^^*^^^*^^','||'].entries()){
  tree.push(text(' '.repeat(i===9?13:Math.round((110-line.length*6)/8))));
  for(const c of line)tree.push(text(c,c==='*'?'gold':c==='o'?'dark_red':c==='|'?'dark_gray':'dark_green',{bold:i===0}));
  tree.push(text('\n'));
 }
 tree.push(text('   Christmas Eve','dark_red',{italic:true}));
 const back=[text('Dear friend,\n\n','dark_red',{bold:true}),
   text('I heard the last note all the way up here.\n\nFor once I was the one waiting for a present. You brought the music back.\n\n'),
   text('Yours,\n','dark_green'),text('Nicholas','dark_red',{italic:true})];
 const book={title:'North Pole Postcard',author:'Nicholas',resolved:true,pages:[tree,back].map(extra=>({raw:{text:'',extra}}))};
 const card={
   [M('item_name')]:label('North Pole Postcard','gold'),[M('item_model')]:M('paper'),
   [M('written_book_content')]:book,[M('enchantment_glint_override')]:false,
   [M('custom_data')]:{northpole_postcard:true}
 };
 // Resolve the selector at stamping time. Passing the card to a friend
 // leaves the original postmark intact even when another player reads it.
 const modifier=[{type:M('set_components'),components:card},
   {type:M('set_lore'),entity:'this',mode:'replace_all',lore:[
     label('Mile Zero  •  24 DEC','dark_aqua'),
     {...label('Stamped for ','gray'),extra:[{selector:'@s',color:'aqua',italic:false}]},
     label('Use to read both sides.','gray')
   ]}];
 json('loot_table/rewards/postcard',{type:M('chest'),pools:[{rolls:1,entries:[{type:M('item'),name:M('written_book'),modifier}]}]});
 json('item_modifier/take_sheet',{type:M('set_count'),count:-1,add:true});
 const msg=s=>'title @s actionbar '+JSON.stringify(text(s,'gold'));
 const noSheet=msg('Hold plain paper in your main hand.');
 fn(used,[
   'advancement revoke @s only northpole:post/press',
   'execute unless entity @s[advancements={northpole:midnight=true}] run return run '+msg('Mend the music box at the toy workshop first.'),
   'execute unless items entity @s weapon.mainhand minecraft:paper run return run '+noSheet,
   'execute if data entity @s SelectedItem.components run return run '+noSheet,
   'execute if items entity @s weapon.mainhand minecraft:paper[count=1] run return run function northpole:post/single',
   'execute unless predicate northpole:parcel_space run return run '+msg('Make room for a card, or hold just one sheet.'),
   // Give before paying. One free slot guarantees no entity is dropped.
   'execute unless function northpole:post/issue run return 0',
   'item modify entity @s weapon.mainhand northpole:take_sheet',
   'function northpole:post/stamped'
 ]);
 fn('post/issue',['return run loot give @s loot northpole:rewards/postcard']);
 fn('post/single',[
   'execute if function northpole:post/exchange run function northpole:post/stamped'
 ]);
 fn('post/exchange',['return run loot replace entity @s weapon.mainhand 1 loot northpole:rewards/postcard']);
 fn('post/stamped',[
  'playsound minecraft:block.cartography_table.use player @s ~ ~ ~ 0.85 1.05',
  'playsound minecraft:block.note_block.bell player @s ~ ~ ~ 0.55 1.5',
  'particle minecraft:wax_on ~ ~1 ~ 0.36 0.25 0.36 0.1 12 normal @s',
  msg('Stamped at Mile Zero. Use the postcard to read it.')
 ]);
};
