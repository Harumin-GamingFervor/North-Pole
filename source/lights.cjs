'use strict';
// The star holds a silent marker. Each village owns its own short sequence.
// No clock, weather, block, gamerule or persistent scoreboard is changed.
module.exports=({json,fn,M,id,ground})=>{
 const structure='#northpole:on_polar_maps';
 const marker='@e[type=minecraft:marker,tag=np.square,sort=nearest,distance=..84,limit=1]';
 const locals='@a[distance=..72]';
 const location=(predicate,extra={})=>({type:M('entity_properties'),entity:'this',predicate:{...extra,[M('location')]:predicate}});
 // An immediate volley celebrates the solve for everyone already outside.
 // The longer finale waits until the solver gets back under open sky.
 json('advancement/lights/outside',{criteria:{sky:{trigger:M('location'),conditions:{player:location({
   structures:structure,can_see_sky:true,position:{y:{min:ground}}
 },{[M('type_specific/player')]:{advancements:{[id('midnight')]:true}}})}}},rewards:{function:id('lights/encore')}});
 json('advancement/lights/bell',{criteria:{bell:{trigger:M('default_block_use'),conditions:{location:{type:M('all_of'),terms:[
   {type:M('match_block'),blocks:M('bell'),state:{attachment:'floor'}},
   {type:M('location_check'),predicate:{structures:structure,position:{y:{min:ground+2,max:ground+2.99}}}},
   {type:M('location_check'),offsetY:-1,predicate:{block:{blocks:M('polished_blackstone_bricks')}}}
 ]}}}},rewards:{function:id('lights/bell')}});
 fn('lights/bell',[
   'advancement revoke @s only northpole:lights/bell',
   'execute if entity @s[advancements={northpole:midnight=true}] run function northpole:lights/encore'
 ]);
 fn('lights/encore',['execute as '+marker+' at @s run function northpole:lights/start']);
 const num=n=>Math.abs(n)<0.001?'~':'~'+Number(n.toFixed(2));
 const xyz=(...p)=>p.map(num).join(' ');
 const particles=(type,x,y,z,spread,speed,n)=>'particle minecraft:'+type+' '+xyz(x,y,z)+' '+spread+' '+speed+' '+n+' force '+locals;
 const sound=(key,pitch,volume=3)=>'playsound minecraft:'+key+' ambient '+locals+' ~ ~-12 ~ '+volume+' '+pitch;
 const gold='[1.0,0.76,0.08]',green='[0.1,1.0,0.32]',red='[1.0,0.06,0.12]',white='[1.0,0.98,0.8]';
 const dust=(color,scale=1.7)=>'dust{color:'+color+',scale:'+scale+'}';
 // The launch is a real, uncharged rocket. Its colored burst is rendered
 // exclusively with particles, including for players flying through it.
 const rocket=(x,z)=>'summon minecraft:firework_rocket '+xyz(x,-5,z)+' {Tags:["np.launch"],LifeTime:18,Motion:[0.0d,0.4d,0.0d],FireworksItem:{id:"minecraft:firework_rocket",count:1,components:{"minecraft:fireworks":{flight_duration:1,explosions:[]}}}}';
 const burst=(x,z,c)=>[
   sound('entity.firework_rocket.blast',c===red?1.1:0.9,2.7),
   particles('firework',x,10,z,'0.4 0.4 0.4',0.32,65),
   particles(dust(c,2.2),x,10,z,'1.65 1.65 1.65',0.09,55),
   particles('end_rod',x,10,z,'0.2 0.2 0.2',0.21,22)
 ];
 // A bright five-point star facing each pair of streets.
 const shape=[];
 for(let i=0;i<10;i++){
   const p=t=>{const r=t%2?2.65:6,a=t*Math.PI/5;return [r*Math.sin(a),r*Math.cos(a)]};
   const [x,y]=p(i),[u,v]=p(i+1);
   for(let j=0;j<5;j++){
    const a=x+(u-x)*j/5,b=y+(v-y)*j/5;
    for(const [dx,dz] of [[a,0],[0,a]])shape.push(particles(dust(gold,2.25),dx,12+b,dz,'0.09 0.09 0.09',0,3));
   }
 }
 fn('lights/star',shape);
 fn('lights/welcome',[
   particles('glow',0,-20,0,'5.3 1.8 5.3',0.1,74),
   ...burst(0,0,gold),sound('block.note_block.bell',1.5,3)
 ]);
 const play='@e[type=minecraft:marker,tag=np.square,tag=np.lit]';
 const next='schedule function northpole:lights/pulse 5t replace';
 fn('lights/start',[
   // If the chunk was unloaded mid-show, ringing the bell resumes it.
   'execute if entity @s[tag=np.lit] run return run '+next,
   'tag @s add np.lit','tag @s add np.f0',
   'title @a[distance=..58] actionbar {text:"Christmas Eve  •  Look up above the star!",color:"gold"}',
   'function northpole:lights/step',next
 ]);
 fn('lights/pulse',[
  'execute in minecraft:overworld as '+play+' at @s run function northpole:lights/step',
  'execute in minecraft:overworld if entity '+play+' run '+next
 ]);
 const frames=28;
 const dispatch=[];
 for(let i=0;i<frames;i++){
   const name='lights/frame/'+i;
   dispatch.push('execute if entity @s[tag=np.f'+i+'] run return run function '+id(name));
   const lines=['tag @s remove np.f'+i];
   if(i<frames-1)lines.push('tag @s add np.f'+(i+1));
   else lines.push('tag @s remove np.lit');
   // Two ribbons climb the tree. At the foot, the lights form a ring
   // just outside the branches so people beside the bell can see them.
   const u=(i%12)/11;
   for(let j=0;j<2;j++){
     const a=i*0.99+j*Math.PI,r=9-6.9*u;
     lines.push(particles(dust(j?red:green,2),Math.sin(a)*r,-21+24*u,Math.cos(a)*r,'0.48 0.42 0.48',0.02,17));
     lines.push(particles('glow',Math.cos(a)*9,-21,Math.sin(a)*9,'0.8 0.6 0.8',0,8));
   }
   if(i%3===0)lines.push(sound('block.note_block.chime',[0.79,1,1.19,1.59,1.19,1,1.19,1.59,2,1.59][i/3]));
   if(i%4===0)lines.push(particles('snowflake',0,-13,0,'6 3 6',0.04,50));
   if([0,6,12,18].includes(i)){
     const r=i%12?13:9;
     lines.push(rocket(-r,0),rocket(r,0));
     if(i>=12)lines.push(rocket(0,-r),rocket(0,r));
   }
   if([4,10,16,22].includes(i)){
     let r=i%12===4?9:13;
     lines.push(...burst(-r,0,i===4?red:green),...burst(r,0,i===4?green:red));
     if(i>=16)lines.push(...burst(0,-r,white),...burst(0,r,gold));
   }
   if([5,11,17,23].includes(i))lines.push(sound('entity.firework_rocket.twinkle',1.2,2.2));
   if([21,23,25].includes(i))lines.push('function northpole:lights/star');
   if(i===26)lines.push(...burst(0,0,gold),sound('block.amethyst_block.resonate',1.2,2.2));
   fn(name,lines);
 }
 fn('lights/step',dispatch);
};
