'use strict';
// Keep the vanilla router under and between mountains. New rows are far from ordinary climate.
module.exports=({mc,json,id,M,report,van,spacing,ground})=>{
 const field=(name,def)=>{json('worldgen/density_function/'+name,def);return id(name)};
 const op=(type,args)=>({type:M(type),...args});
 const unary=type=>input=>op(type,{input}),bin=type=>(left,right)=>op(type,{left,right});
 const sq=unary('square'),abs=unary('abs'),cache=unary('cache'),sqrt=unary('sqrt');
 const plus=bin('add'),minus=bin('sub'),min=bin('min'),max=bin('max'),mul=bin('mul');
 const clamp=(input,min,max)=>op('clamp',{input,min,max});
 const when=(input,a,b,i,o)=>op('range_choice',{input,min_inclusive:a,max_exclusive:b,when_in_range:i,when_out_of_range:o});
 const gradient=(axis,a,b,v,w,tiling='clamp_to_edge')=>op('gradient',{axis,from_coordinate:a,from_value:v,to_coordinate:b,to_value:w,tiling});
 const noise=(name,scale,shifts={})=>op('noise',{noise:name,xz_scale:scale,y_scale:0,...shifts});
 const ramp=(x,a,b)=>clamp(mul(minus(x,a),1/(b-a)),0,1);
 const v=k=>M('overworld/'+k);
 // random_spread can pick only offsets 0 or 16. This is measured from their midpoint.
 const half=spacing*8;
 const [x,z]=['x','z'].map(a=>field('grid/'+a,gradient(a,8-half,8+half,-half,half,'repeat')));
 const r=field('grid/radius',cache(sqrt(plus(sq(x),sq(z)))));
 // Shift by the negative local coordinate AFTER scaling, so the entire cell samples once at its centre.
 const sample=k=>noise(M(k),0.25,{shift_x:mul(-0.25,x),shift_z:mul(-0.25,z)});
 const land=field('grid/land',sample('continentalness')),temp=field('grid/winter',sample('temperature'));
 const erosion=field('grid/erosion',sample('erosion'));
 // Only cool, inland, low-erosion cells are eligible. Keep the origin cell ordinary.
 const origin=max(...['x','z'].map(a=>abs(gradient(a,-800,800,-800,800))));
 const active=field('grid/active',cache(when(r,0,450,when(origin,700,801,when(land,0.1,10,when(temp,-10,0,when(erosion,-10,0,1,0),0),0),0),0)));
 const n=(name,oct,count)=>{json('worldgen/noise/'+name,{base_amplitude:0.935,base_octave:oct,octave_count:count});return noise(id(name),1)};
 const spurs=field('terrain/spurs',cache(plus(mul(n('spurs',-7,3),42),plus(mul(n('gullies',-5,3),11),mul(n('drifts',-3,2),2.8)))));
 // Broad swells run through the town. The inner plots stay within one block
 // of the square, and open snowfields on the rim can reach two blocks either way.
 n('snowfields',-5,2);n('hillocks',-4,1);
 const swellAt=shift=>plus(mul(noise(id('snowfields'),1,shift),1.38),mul(noise(id('hillocks'),1,shift),0.27));
 const swells=field('terrain/swells',cache(swellAt({})));
 // The most distant contact with a path is at (10,71), less than 72 from
 // the midpoint. Keep that whole disc within a step of the common road.
 const reliefAt=shift=>mul(shift?1.38:plus(1.38,mul(0.62,ramp(r,71,77))),clamp(shift?swellAt(shift):swells,-1,1));
 const relief=field('terrain/relief',cache(mul(reliefAt(null),minus(1,ramp(r,76,94)))));
 require('./plots.cjs').selectors({x,z,field,mul,max,abs,when,reliefAt});
 // Fade back into the original ridge and grove without changing the approach.
 const drop=mul(0.71,max(0,minus(r,85)));
 const texture=mul(ramp(r,81,124),clamp(spurs,-51,51));
 const height=field('terrain/height',cache(when(active,0.5,2,plus(plus(minus(ground+0.5,drop),texture),relief),-128)));
 const y=M('y'),vanilla=v('final_density');
 const rock=field('terrain/mass',clamp(mul(0.06,minus(height,y)),-1,1));
 // Retain the deeps, ease into the host mountain, and clip any original peaks above the town.
 const addition=min(rock,clamp(mul(0.045,minus(y,40)),-1,1));
 const shape=min(max(vanilla,addition),plus(rock,mul(2,ramp(r,84,118))));
 const density=field('terrain/final',when(active,0.5,2,when(y,18,321,shape,vanilla),vanilla));
 const surface=k=>when(active,0.5,2,when(r,0,90,minus(height,10),max(v(k),minus(height,12))),v(k));
 const prelim=field('terrain/preliminary',surface('preliminary_surface_level'));
 const level=field('terrain/chunk_surface',surface('chunk_surface_level'));
 // Bands follow the actual height field, so glacial ribs can descend into the forest.
 const band=field('climate/band',cache(when(height,73,350,when(r,0,77,1,when(height,156,350,2,3)),0)));
 const signal=field('climate/zone',cache(when(y,56,321,band,0)));
 const settings=van('worldgen/noise_settings/overworld'),router=settings.noise_router;
 const source=report('biome_parameters/minecraft/overworld');
 if(source.biomes.length!==7595)throw Error('Expected 26.4.1 climate report');
 const biomes=['polar_plateau','frosted_ridge','lantern_grove'].map(id);
 const names={temperature:'temperature',humidity:'vegetation',erosion:'erosion',depth:'depth',weirdness:'ridges',continentalness:'continents'};
 const key=i=>i-2;
 for(const [param,chan] of Object.entries(names)){
   router[chan]=field('climate/'+chan,when(signal,0.5,3.5,param==='continentalness'?minus(signal,2):-1.95,router[chan]));
 }
 for(let i=1;i<=3;i++){
   const parameters={temperature:-1.95,humidity:-1.95,erosion:-1.95,depth:-1.95,weirdness:-1.95,continentalness:key(i),offset:0};
   source.biomes.push({biome:biomes[i-1],parameters});
 }
 router.final_density=density;
 router.chunk_surface_level=level;
 settings.aquifers.surface_level=prelim;
 settings.material_rule=id('winter');
 settings.debug_functions.push({label:'Polar elevation',function:height},{label:'Polar district',function:signal});
 json('worldgen/noise_settings/overworld',settings);
 const dim=van('worldgen/world_preset/normal').dimensions[M('overworld')];
 dim.generator.biome_source={type:M('multi_noise'),biomes:source.biomes};
 dim.generator.settings=id('overworld');
 mc('dimension/overworld',dim,true);
 const block=b=>op('block',{result_state:M(b)}),seq=(...sequence)=>op('sequence',{sequence});
 const cond=(if_true,then_run)=>op('condition',{if_true,then_run});
 const is=biome_is=>op('biome',{biome_is});
 const ice=cond(op('noise_threshold',{noise:M('packed_ice'),min_threshold:-0.12,max_threshold:0.12}),block('packed_ice'));
 const slope=seq(ice,cond(op('steep',{}),v('biome_surface/stony_peaks')),block('snow_block'));
 const snow=cond(M('on_floor'),cond(M('not_underwater'),seq(cond(is(biomes[1]),slope),block('snow_block'))));
 const below=cond(M('under_floor'),seq(cond(is(biomes[2]),block('dirt')),cond(is(biomes[1]),seq(ice,block('stone'))),block('snow_block')));
 json('worldgen/material_rule/winter',seq(cond(op('above_preliminary_surface',{}),cond(is(biomes),seq(snow,below))),M('overworld')));
 // Occasional taller spruces and post lanterns guide the climb.
 const spruce=van('worldgen/feature/spruce');
 spruce.trunk_placer.base_height=7;
 const air=dy=>op('matching_block_tag',{tag:M('air'),offset:[0,dy,0]});
 const base=op('matching_blocks',{blocks:M('snow_block'),offset:[0,-1,0]});
 // Keep the grove's spruce crowns and lamps out of the tent opening.
 // Look for camp materials only in a small volume around a placement attempt.
 const clearOfCamp=op('block_predicate_filter',{predicate:op('volume_match',{
   min:[-4,-5,-4],max:[4,3,4],match:op('not',{predicate:op('matching_blocks',{
    blocks:['red_wool','spruce_planks','coarse_dirt','stripped_spruce_log','campfire','lectern'].map(M)
   })})
 })});
 const layer=(name,height)=>({height,provider:{id:M(name)}});
 json('worldgen/feature/trail_lamp',op('block_column',{allowed_placement:air(0),direction:'up',prioritize_tip:false,
  layers:[layer('stripped_spruce_log',1),layer('spruce_fence',1),layer('lantern',1)]}));
 json('worldgen/placed_feature/trail_lamp',{feature:id('trail_lamp'),placement:[
  op('rarity_filter',{chance:2}),op('in_square',{}),op('heightmap',{heightmap:'MOTION_BLOCKING_NO_LEAVES'}),
  op('block_predicate_filter',{predicate:op('all_of',{predicates:[base,air(0),air(1),air(2),air(3)]})}),op('biome',{}),clearOfCamp
 ]});
 json('worldgen/feature/lantern_spruce',spruce);
 const checked=van('worldgen/placed_feature/spruce_on_snow');
 checked.feature=id('lantern_spruce');
 json('worldgen/placed_feature/lantern_spruce',checked);
 const mix=van('worldgen/feature/trees_grove');
 mix.features.unshift({chance:0.24,feature:id('lantern_spruce')});
 json('worldgen/feature/lantern_woods',mix);
 // A monster room can be written into the previous chunk after its village
 // has generated. Keep the vanilla rolls and discard starts above the safe
 // ceiling in the plateau and its adjoining ridge. Deep rooms stay vanilla.
 const rooms=van('worldgen/placed_feature/monster_room');
 rooms.placement.push(op('block_predicate_filter',{predicate:op('height_range',{
   min_inclusive:{absolute:0},max_inclusive:{absolute:ground-15}
 })}));
 json('worldgen/placed_feature/below_the_square',rooms);
 const trees=van('worldgen/placed_feature/trees_grove');
 trees.feature=id('lantern_woods');
 trees.placement.push(clearOfCamp);
 json('worldgen/placed_feature/lantern_woods',trees);
 trees.placement.pop();
 trees.placement[0].count={type:M('uniform'),min_inclusive:1,max_inclusive:3};
 json('worldgen/placed_feature/ridge_firs',trees);
 for(const [i,idName] of biomes.entries()){
   const b=van('worldgen/biome/'+(i===1?'frozen_peaks':'grove'));
   b.attributes[M('visual/sky_color')]=['#709ae2','#7396de','#8eb6ef'][i];
   b.attributes[M('visual/fog_color')]=['#c7e2fa','#c1d7f4','#cddff7'][i];
   b.attributes[M('gameplay/increased_fire_burnout')]=true;
   b.effects.water_color=['#3776b4','#3268a8','#398eb6'][i];
   b.temperature=[-0.75,-0.85,-0.45][i];
   b.downfall=0.9;
   const mob=b.attributes[M('gameplay/natural_mob_spawns')].argument.spawns_by_category;
   if(i===0){mob.monster=[];mob.creature=[]}
   b.features[1]=[]; // No surface lava pools in the snow.
   if(i!==2)b.features[3]=b.features[3].map(key=>key===M('monster_room')?id('below_the_square'):key);
   b.features[8]=[];
   b.features[9]=[M('glow_lichen'),...(i===2?[id('lantern_woods'),id('trail_lamp')]:i===1?[id('ridge_firs'),id('trail_lamp')]:[])];
   if(!i){b.features[10]=[];b.carvers=[]}
   json('worldgen/biome/'+idName.split(':')[1],b);
 }
 for(const tag of ['is_overworld','spawns_cold_variant_farm_animals','spawns_cold_variant_frogs','spawns_white_rabbits','spawns_snow_foxes','has_structure/trial_chambers','has_structure/mineshaft'])mc('tags/worldgen/biome/'+tag,{values:biomes});
 mc('tags/worldgen/biome/without_zombie_sieges',{values:[biomes[0]]});
 json('tags/worldgen/biome/mountain',{values:biomes});
};


