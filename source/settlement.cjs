'use strict';
module.exports=ctx=>{
 const {M,id,json,mc,spacing,ground}=ctx;
 require('./blocks.cjs')(ctx);
 const village=id('north_pole');
 json('worldgen/structure/north_pole',{
   type:M('jigsaw'),biomes:id('polar_plateau'),step:'top_layer_modification',
   spawn_overrides:{monster:{bounding_box:'full',spawns:[]}},
   terrain_adaptation:'none',start_pool:id('village/tree_square'),start_jigsaw_name:id('origin'),
   size:5,start_height:{absolute:ground+1},use_expansion_hack:false,
   max_distance_from_center:{horizontal:72,vertical:48},dimension_padding:{bottom:8,top:4},liquid_settings:'ignore_waterlogging'
 });
 json('worldgen/structure_set/north_poles',{structures:[{structure:village,weight:1}],placement:{type:M('random_spread'),spacing,separation:spacing-2,salt:25122026,spread_type:'linear'}});
 json('tags/worldgen/structure/on_polar_maps',{values:[village]});
 mc('tags/worldgen/structure/village',{values:[village]});
};

