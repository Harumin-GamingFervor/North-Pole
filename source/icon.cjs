'use strict';
// Original 64-pixel crest. Scale with nearest-neighbour sampling for the pack list.
module.exports=({write})=>{
 const z=require('node:zlib'),size=64,pixels=new Uint8Array(size*size*3);
 function dot(x,y,hex){
  if(x<0||y<0||x>=64||y>=64)return;
  let a=(x+y*64)*3,n=parseInt(hex,16);
  pixels[a]=n>>16;pixels[a+1]=n>>8;pixels[a+2]=n;
 }
 function fill(x,y,w,h,c){
  for(let i=0;i<w;i++)for(let j=0;j<h;j++)dot(i+x,j+y,c);
 }
 const white='fffde9',ice='c6edf3',dark='12243c',red='e73642';
 for(let y=0;y<64;y++)fill(0,y,64,1,['0b1b36','102649','173560','205070','3a7895','7faace','c5e2ef','ebf4f2'][y>>3]);
 for(let i=0;i<88;i++)dot(((i+7)*331*i+i*43+31)%64,(i*37+11)%42,ice);
 for(let [x,y]of [[9,11],[55,26],[39,16],[32,5],[22,30]]){
  fill(x-1,y,3,1,white);fill(x,y-2,1,5,white);
 }
 for(let x=0;x<64;x++){
  const m=Math.round(40+3*Math.sin(x/6)+6*Math.sin(x/10));
  fill(x,m,1,64-m,'6082a7');fill(x,m,1,3,'bedae7');
  const s=Math.round(50+5*Math.sin(x/13));
  fill(x,s,1,64-s,'d7e8f9');fill(x,s,1,3,'f8fcff');
 }
 for(let [x,y,r] of [[6,47,6],[34,48,6],[57,49,10],[49,49,7]]){
   for(let d=0;d<r*2;d++){
     const a=Math.max(0,Math.floor(d*.38)-(d%5===0?1:0));
     fill(x-a,y-r*2+d,2*a+1,1,'194055');
   }
 }
 fill(40,11,8,45,dark);
 for(let j=0;j<43;j++)for(let i=0;i<6;i++)dot(41+i,12+j,(i+j)%10<5?(i<4?red:'a22234'):(i<4?white:'94c6d1'));
 fill(39,12,10,2,'d6772d');fill(39,12,8,1,'ffd56b');
 fill(40,5,8,7,'ec8c38');fill(39,6,10,5,'ffc147');fill(41,5,6,7,'ffe379');fill(41,6,4,4,white);
 fill(33,20,22,9,dark);fill(34,21,20,7,'924425');fill(35,22,18,5,'c5783e');fill(33,19,21,2,white);fill(34,21,5,1,white);
 for(let i=0;i<3;i++){fill(38+i*6,24,3,1,white);fill(39+i*6,23,1,3,white)}
 fill(17,48,6,10,'743627');
 for(let [cy,len]of [[33,16],[24,12],[15,9]]){
  for(let j=0;j<len+3;j++){
   const r=Math.floor(j*.81);
   fill(20-r,cy+j,2*r+1,2,'0b3534');fill(20-r,cy+j,r+1,1,'146851');fill(20-r,cy+j,2,1,'319365');
   if(j===len+2)for(let x=-r;x<=r;x++)fill(20+x,cy+j+1+Math.floor(Math.cos(x)),1,2,x>0?ice:white);
  }
 }
 for(let [x,y,c]of [[18,22,'ffbd38'],[23,26,red],[16,31,red],[24,34,'ffbf3e'],[30,44,red],[11,44,'ffc344'],[19,40,red],[23,47,'ffce50']]){
  fill(x-1,y-1,3,3,c);dot(x-1,y-1,white);
 }
 fill(19,7,3,11,'ffb82d');fill(15,11,11,3,'ffb82d');fill(18,10,5,5,'ffea86');fill(19,11,3,3,white);
 for(let [x,y,c,r]of [[29,51,'e52836','ffd651'],[8,55,'239969','fff5c6'],[44,54,'af2538','ffbf45']]){
  fill(x,y,11,8,dark);fill(x+1,y,9,7,c);fill(x+4,y-1,2,8,r);fill(x,y+1,11,1,r);fill(x+2,y-2,3,2,r);fill(x+6,y-2,3,2,r);
 }
 for(let x=0;x<64;x++)fill(x,61+(x%17<8?1:0),1,3,white);
 const w=256,bytes=Buffer.alloc((w*3+1)*w);
 for(let y=0;y<w;y++)for(let x=0;x<w;x++)for(let c=0;c<3;c++)bytes[y*(w*3+1)+x*3+c+1]=pixels[((y>>2)*64+(x>>2))*3+c];
 function chunk(type,data){
  let b=Buffer.alloc(12+data.length);b.writeUInt32BE(data.length);b.write(type,4);data.copy(b,8);
  b.writeUInt32BE(z.crc32(b.subarray(4,b.length-4)),b.length-4);return b;
 }
 const hdr=Buffer.alloc(13);hdr.writeUInt32BE(w);hdr.writeUInt32BE(w,4);hdr[8]=8;hdr[9]=2;
 write('pack.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',hdr),chunk('IDAT',z.deflateSync(bytes)),chunk('IEND',Buffer.alloc(0))]));
};
