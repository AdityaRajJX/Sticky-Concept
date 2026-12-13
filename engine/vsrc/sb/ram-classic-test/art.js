import { C, K } from '../../u4/common.js';
export const ink='#2C2118', cream='#FFF3DD', red='#E25A3C', gold='#F6BE55', teal='#3AA6A3', blue='#83CFEB', green='#8CC682', purple='#B39BDD';
export const box=(c,x,y,w,h,a,b='#0002',r=12)=>K.box(c,x,y,w,h,a,b,{r});
export function label(c,s,x,y,z=42,col=cream,font='Patrick'){
  C.txt(c,s,x,y,{size:z,font,fill:col,line:null,shadow:false});
}
export function line(c,pts,a=ink,w=6){c.save();c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.strokeStyle=a;c.stroke();c.restore();}
export function disc(c,x,y,rx,ry,col,l=ink,w=5){K.disc(c,x,y,rx,ry,col,l,w);}
export function obj(c,x,y,s,fn,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn(c);c.restore();}
export const wave=(f,v=1)=>Math.sin(f*v/23);
export function chip(c,x,y,s=1,name='',col='#354957'){
 obj(c,x,y,s,b=>{
  for (let i=-3;i<=3;i++) {box(b,i*24-6,-113,12,226,'#E9C882','#735D48',4);box(b,-113,i*23-6,226,12,'#E9C882','#735D48',4);}
  box(b,-94,-91,188,192,'#182735',ink,19);
  box(b,-90,-95,180,177,col,ink,16);
  line(b,[[-72,59],[-72,-75],[64,-75]],'#ffffff55',5); disc(b,-56,-57,7,7,gold,ink,3);
  if(name) label(b,name,0,12,name.length>5?27:36);
  else {box(b,-27,-25,54,54,'#55707B','#334952',6);line(b,[[-66,40],[54,40]],'#b6d1ce66',4);}
 });
}
export function factory(c,x,y,s,f,build=false){
 obj(c,x,y,s,b=>{
  box(b,-249,-91,501,225,'#46606A',ink,17);
  for(let i=0;i<3;i++){const x=-242+i*162; C.shape(b,[[x,-88],[x+109,-166],[x+155,-86]],{base:'#708890',shade:'#344650',shadeOff:[-8,-6],line:6});}
  for(let i=0;i<5;i++)box(b,-201+i*83,-50,49,55,i===Math.floor(f/18)%5?gold:'#ADCFCE','#263D49',6);
  box(b,-46,42,93,93,'#263E48',ink,13);
  if(build){line(b,[[214,-167],[214,-327],[-108,-327]],gold,9);line(b,[[-86,-329],[-86,-158+wave(f,.5)*15]],gold,4);line(b,[[214,-280],[155,-330]],gold,7);}
  else{box(b,154,-209,56,124,'#6A8081',ink,7); for(let i=0;i<4;i++)disc(b,181+((f+i*21)%90)*.37,-224-((f+i*21)%90),12+i*3,8+i*2,'#C4D7DD55','#0000',0);}
 });
}
