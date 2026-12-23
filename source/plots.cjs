'use strict';
// Each number is a distance from the village origin to a template edge, paired
// with the desired snow sample on that same axis. Rotation swaps axes and signs.
// The paired corners use the same point for a shop and its attached neighbor.
const profiles={
 side:[[12,0],[13,28],[43,28]],
 quarter:[[13,28],[28,28],[29,28],[43,28]],
 entrance:[[9,0],[44,53],[62,53]],
 outer:[[8,15],[10,15],[22,15],[44,51],[57,51]]
};
const profile={
 toyworks:'side', bakery:'side', post_office:'side',
 sleigh_barn:'quarter', claus_lodge:'quarter',
 skating_pond:'quarter', skate_hut:'quarter',
 weavers:'quarter', lantern_makers:'quarter', mile_zero:'entrance',
 bell_loft:'outer',observatory:'outer',cocoa_house:'outer',winter_garden:'outer',
 runner_repair:'outer',route_archive:'outer',iceworks:'outer',peppermint:'outer'
};
function selectors({x,z,field,mul,max,abs,when,reliefAt}){
 for(const [group,axes] of Object.entries(profiles)){
  // Starts are at 0 or 16 in each grid cell. In midpoint coordinates the
  // start is +8 or -8, so the observed edge position identifies its offset.
  const shifts=new Map();
  for(const [edge,dest] of axes)for(const a of [edge-8,edge+8]){
    if(a===0)continue; // At the midpoint the sign of the edge is ambiguous.
    const delta=dest-edge;
    if(!shifts.has(a))shifts.set(a,delta);
    else if(shifts.get(a)!==delta)shifts.set(a,null);
  }
  // The 13 and 29 edges may both have magnitude 21. Ignore that ambiguous
  // sample. Every allowed footprint retains at least one unambiguous corner.
  const delta=(q,key)=>{
    let d=99;
    for(const [edge,shift] of shifts)if(shift!==null)d=when(abs(q),edge-0.5,edge+0.5,shift,d);
    return field('plots/'+group+'_'+key,mul(when(q,-100,0,-1,1),d));
  };
  const dx=delta(x,'x'),dz=delta(z,'z');
  // Even the furthest sample lies inside the one-step snowfield.
  const h=reliefAt({shift_x:dx,shift_z:dz});
  field('plots/'+group,when(max(abs(dx),abs(dz)),0,20,h,0));
 }
}
function checkGrid(t){
 const group=profile[t.name];
 if(!group)return;
 const spans=profiles[group];
 for(const a of [-8,8])for(const b of [-8,8]){
   const identify=(p,delta)=>{
     if(p+delta===0)return null;
     const m=spans.filter(([edge])=>Math.abs(Math.abs(p+delta)-edge)===8);
     return m.length===1?p+Math.sign(p)*(m[0][1]-m[0][0]):null;
   };
   const xs=new Set([t.x,t.a].map(p=>identify(p,a)).filter(v=>v!==null));
   const zs=new Set([t.z,t.c].map(p=>identify(p,b)).filter(v=>v!==null));
   if(xs.size!==1||zs.size!==1)throw Error('No unique height sample for '+t.name);
 }
}
module.exports={profile,selectors,checkGrid};

