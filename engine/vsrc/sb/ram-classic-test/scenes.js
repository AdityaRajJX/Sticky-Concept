import { C, pop, sticky, RS } from '../../u4/common.js';
import * as E from '../science-boom/props.js';
import * as A from './art.js';
const { tag, stampT, paperBG, txt, glow }=C;
const { chip, factory, line, box }=A;
const paper='#EAD9B5', cream='#FFF8E8', gold='#FFD27A';
const cLabel=(ctx,s,x,y,size,o={})=>txt(ctx,s,x,y,{size,font:'Marker',fill:cream,line:null,shadow:false,...o});
const stk=(ctx,t,x,keys,R=135)=>sticky(ctx,t,x,930,R,keys);
const plates=[
  {x:724, name:'SAMSUNG',percent:'37.8%',back:'#91B9C1',chip:'#39496A'},
  {x:1138,name:'SK HYNIX',percent:'28.7%',back:'#C4AA85',chip:'#665646'},
  {x:1550,name:'MICRON',percent:'20.6%',back:'#A3BA8E',chip:'#506846'}
];
export function b04(D){
  // The published-style episode used the generated track directly at 24fps.
  // Opt out only for this reference test; other projects retain the anti-flap filter.
  D._calm=D.mouth;
  const c=C.cueMaker(D);
  const dram=c('DRAM',-3), q=c('third quarter',-2), trend=c('TrendForce',-2);
  const sams=c('Samsung',-2), v1=c('thirty-seven',-2);
  const sk=c('Hynix',-4), v2=c('twenty-eight',-2);
  const mi=c('Micron',-2), v3=c('twenty point six',-2);
  const add=c('Add them up',-2), total=c('eighty-seven percent',-2);
  const S=[];
  S.push({at:0,cam:[[0,960,540,1.05],[dram,960,540,1],[trend,950,540,1.015]],draw(ctx,t){
    const e=t.lf;
    paperBG(ctx,paper);
    E.chalkboard(ctx,1130,470,1380,640);
    tag(ctx,'THE DRAM TRIPOLY',960,110,e,6,{size:69,bg:'#FFC44A',rot:-.03});
    cLabel(ctx,'WHO MAKES THE CHIPS?',1130,238,57);
    plates.forEach(({x,back},i)=>{
      const at=12+i*11;
      pop(ctx,x,484,e,at,()=>{
        A.obj(ctx,x,530,.57,b=>{factory(b,0,-75,1,e+11*i);});
        cLabel(ctx,'?',x,389,114,{fill:back});
      },1,'pop');
    });
    if(e>=dram)cLabel(ctx,'GLOBAL DRAM REVENUE',1130,693,42,{fill:gold});
    if(e>=q)stampT(ctx,'Q3 2026',1210,817,e,q,{size:82,rot:-.045,back:'#FFF3DC'});
    stk(ctx,t,235,[[0,'point','grin',[1,-.5]],[q,'think','thinking',[.65,-.38]]]);
  }});
  S.push({at:sams,cam:[[0,970,538,1.035],[mi-sams,958,540,1.0],[add-sams,958,540,1.015]],draw(ctx,t){
    const e=t.lf, L=n=>n-sams, names=[sams,sk,mi], vals=[v1,v2,v3];
    paperBG(ctx,paper);
    E.chalkboard(ctx,1130,490,1390,675);
    tag(ctx,'THE THREE BIG CHIPMAKERS',1045,105,e,0,{size:61,bg:'#FFC44A',rot:.025});
    cLabel(ctx,'Q3 2026  ·  GLOBAL DRAM REVENUE',1131,247,40);
    line(ctx,[[511,723],[1752,723]],'#CFDAC5',5);
    plates.forEach(({x,name,percent,back,chip:col},j)=>{
      const at=L(names[j]), amount=L(vals[j]);
      if(e<at){
        cLabel(ctx,'?',x,511,104,{fill:'#74867A'});
        return;
      }
      pop(ctx,x,480,e,at,()=>{
        box(ctx,x-145,324,290,290,back,'#4C514B',12);
        glow(ctx,x,465,115,'#FAEAB1',.58);
        chip(ctx,x,432,.83,'',col);
        cLabel(ctx,name,x,587,name.length>7?34:42,{fill:'#2D211B'});
      },1,'pop');
      if(e>=amount)stampT(ctx,percent,x,691,e,amount,{size:72,rot:j%2?.035:-.03,back:'#FFF3DC'});
    });
    cLabel(ctx,'Source: TrendForce',1449,790,26,{fill:'#C8DCC7'});
    stk(ctx,t,248,[[0,'point','grin',[1,-.4]],[L(sk),'phone','thinking',[.8,-.4]],[L(mi),'point','grin',[1,-.48]]]);
  }});
  S.push({at:add,cam:[[0,961,543,1.0],[Math.max(3,total-add),955,543,1.035],[95,955,543,1.045]],draw(ctx,t){
    const e=t.lf, show=total-add;
    paperBG(ctx,paper);
    const y=460; plates.forEach(({chip:col},i)=>{
      const x=864+i*319; pop(ctx,x,y,e,i*4,()=>chip(ctx,x,y,1.00,'',col),1,'pop');
    });
    stk(ctx,t,332,[[0,'think','thinking',[.45,-.38]],[show,'wow','grin',[1,-.4]]],152);
    tag(ctx,'ADD THEM UP',1075,165,e,2,{size:71,bg:'#FFC44A',rot:-.03});
    stampT(ctx,'87.1%',1180,694,e,show,{size:152,rot:-.045,back:'#FFF3DC'});
    if(e>=show)cLabel(ctx,'OF GLOBAL DRAM REVENUE',1170,843,38,{fill:'#574938'});
  }});
  return {N:D.N,frame:RS(D,S,null)};
}
