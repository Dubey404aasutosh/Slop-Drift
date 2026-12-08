import { Road } from './Road.js';

export const FLOOR_NAMES = ['B2', 'B1', '1F', '2F', '3F', '4F', '5F', '6F', '7F'];
export const FLOOR_RISE = 5.6;
const TAU = 2 * Math.PI;
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t*t*(3-2*t); };

// Cut the survey corners with quadratic arcs. Scale the finished centreline, preserving
// the junction at the first point while matching the event distance.
function circuit(vertices, target, anchor, height) {
  let points = [];
  vertices.forEach((b,i) => {
    const a=vertices[(i+vertices.length-1)%vertices.length], c=vertices[(i+1)%vertices.length];
    const entry=b.map((v,k)=>v+.18*(a[k]-v)), exit=b.map((v,k)=>v+.18*(c[k]-v));
    for(let j=0;j<=16;j++){
      const t=j/16;
      points.push(b.map((v,k)=>(1-t)**2*entry[k]+2*t*(1-t)*v+t*t*exit[k]));
    }
  });
  const lengths=points.map((p,i)=>Math.hypot(...p.map((v,k)=>v-points[(i+1)%points.length][k])));
  const scale=target/lengths.reduce((a,b)=>a+b);
  let s=0;
  return points.map(([x,z],i)=>{
    const p=[anchor[0]+(x-points[0][0])*scale,height(s/target),anchor[1]+(z-points[0][1])*scale];
    s+=lengths[i]*scale;
    return p;
  });
}

export function makeRoad(world,name,xyz,width,closed=false,clearances=[]) {
  const sample=world.constructor.resamplePolyline(xyz.flatMap(p=>[p[0],p[2]]),xyz.map(p=>p[1]),closed,3.4);
  // Ease the deck up or down on both approaches. The flat part spans the
  // entire intersecting carriageway, including the shoulder and soffit.
  for(const {x,z,rise} of clearances){
    for(let i=0;i<sample.points.length;i++){
      const [px,pz]=sample.points[i];
      sample.profile[i]+=rise*(1-smooth((Math.hypot(px-x,pz-z)-35)/115));
    }
  }
  const r=new Road({id:world.roads.length,name,closed,points:sample.points,heights:sample.profile,
    config:{...world.config.road,halfWidth:width,maxBank:0,hairpinExtraWidth:0}});
  world.roads.push(r);
  return r;
}

// The tour doubles back at the port. Its cubic centreline pinches to a 3.5 m
// radius there, far below the 8 m half width, so the inner ribbon folds across
// the carriageway. Rebuild the tightest cusp with a circular cap and tangent
// joins. Every sample outside the window stays exactly where it was; the height
// profile is remapped by arc length so the crest and the joins keep their shape.
function relaxHairpin(points,capRadius=14,back=130){
  const n=points.length;
  if(n<16)return false;
  const gap=(i,j)=>Math.hypot(points[j][0]-points[i][0],points[j][2]-points[i][2]);
  let apex=-1,tightest=Infinity;
  for(let i=0;i<n;i++){
    const a=(i-1+n)%n,c=(i+1)%n;
    const ab=gap(a,i),bc=gap(i,c),ac=gap(a,c);
    const area=Math.abs((points[i][0]-points[a][0])*(points[c][2]-points[a][2])-
      (points[i][2]-points[a][2])*(points[c][0]-points[a][0]))*.5;
    const r=area>1e-9?(ab*bc*ac)/(4*area):Infinity;
    if(r<tightest){tightest=r;apex=i;}
  }
  if(tightest>10)return false;
  const step=(from,dir,metres)=>{
    let j=from,left=metres;
    while(left>0){
      const k=(j+dir+n)%n,d=gap(j,k);
      if(d>=left)return k;
      left-=d;j=k;
      if(j===from)return from;
    }
    return j;
  };
  const iA=step(apex,-1,back),iB=step(apex,1,back);
  if(iB<=iA)return false;
  const A=[points[iA][0],points[iA][2]],B=[points[iB][0],points[iB][2]];
  const tangent=(i)=>{
    const a=(i-1+n)%n,c=(i+1)%n;
    const dx=points[c][0]-points[a][0],dz=points[c][2]-points[a][2],l=Math.hypot(dx,dz)||1;
    return [dx/l,dz/l];
  };
  const TA=tangent(iA),TB=tangent(iB);
  const apex2=[points[apex][0],points[apex][2]];
  let dx=(A[0]+B[0])*.5-apex2[0],dz=(A[1]+B[1])*.5-apex2[1];
  const dl=Math.hypot(dx,dz);
  if(dl<1e-6)return false;
  dx/=dl;dz/=dl;
  const nx=dz,nz=-dx;
  let pw=[apex2[0]+capRadius*dx-capRadius*nx,apex2[1]+capRadius*dz-capRadius*nz];
  let pe=[apex2[0]+capRadius*dx+capRadius*nx,apex2[1]+capRadius*dz+capRadius*nz];
  let flipped=false;
  if(Math.hypot(pw[0]-A[0],pw[1]-A[1])>Math.hypot(pe[0]-A[0],pe[1]-A[1])){
    [pw,pe]=[pe,pw];flipped=true;
  }
  const hermite=(P0,T0,P1,T1,steps,tension)=>{
    const L=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]);
    const m0=[T0[0]*L*tension,T0[1]*L*tension],m1=[T1[0]*L*tension,T1[1]*L*tension];
    const out=[];
    for(let i=0;i<=steps;i++){
      const t=i/steps,t2=t*t,t3=t2*t;
      const h00=2*t3-3*t2+1,h10=t3-2*t2+t,h01=-2*t3+3*t2,h11=t3-t2;
      out.push([h00*P0[0]+h10*m0[0]+h01*P1[0]+h11*m1[0],
        h00*P0[1]+h10*m0[1]+h01*P1[1]+h11*m1[1]]);
    }
    return out;
  };
  const capPoint=(phi,offset)=>[apex2[0]+(capRadius+offset)*dx-capRadius*nx*Math.cos(phi)-capRadius*dx*Math.sin(phi),
    apex2[1]+(capRadius+offset)*dz-capRadius*nz*Math.cos(phi)-capRadius*dz*Math.sin(phi)];
  const buildPath=(offset)=>{
    const cap=[];
    const steps=180;
    for(let i=0;i<=steps;i++){
      const phi=i/steps*Math.PI;
      cap.push(capPoint(phi,offset));
    }
    if(flipped)cap.reverse();
    const w0=cap[0],w1=cap[1],e0=cap[cap.length-1],e1=cap[cap.length-2];
    const wn=Math.hypot(w1[0]-w0[0],w1[1]-w0[1])||1;
    const en=Math.hypot(e0[0]-e1[0],e0[1]-e1[1])||1;
    const west=hermite(A,TA,w0,[(w1[0]-w0[0])/wn,(w1[1]-w0[1])/wn],120,.75);
    const east=hermite(e0,[(e0[0]-e1[0])/en,(e0[1]-e1[1])/en],B,TB,120,.75);
    return west.concat(cap.slice(1,-1),east);
  };
  const pathLength=(p)=>{
    let len=0;
    for(let i=1;i<p.length;i++)len+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
    return len;
  };
  // Preserve the old window's arc length. The road resampler places stations at
  // total / spacing, so a longer window shifts every station on the tour and
  // reshuffles the shared placement stream in already-accepted sectors. A full
  // 14 m semicircle through the old cusp tip is ~7 m longer than the cusp
  // window, so slide the 14 m cap along the bisector: each metre forward cuts
  // about two metres of join, the radius stays 14 m, and the apex simply moves
  // that far inside the old pinch point.
  let oldLen=0;
  const oldSeg=[];
  for(let i=iA;i<iB;i++){const d=gap(i,i+1);oldSeg.push(d);oldLen+=d;}
  let offset=0;
  let path=buildPath(offset);
  let newLen=pathLength(path);
  if(newLen>oldLen+1e-6){
    let lo=0,hi=12;
    const shortest=pathLength(buildPath(hi));
    if(shortest>oldLen)return false;
    for(let iter=0;iter<48;iter++){
      const mid=(lo+hi)*.5;
      if(pathLength(buildPath(mid))>oldLen)lo=mid;else hi=mid;
    }
    offset=(lo+hi)*.5;
    path=buildPath(offset);
    newLen=pathLength(path);
  }
  if(Math.abs(newLen-oldLen)>1e-3)return false;
  // Numeric guards: a valid cap, and two legs that stay a deck apart.
  let minR=Infinity;
  for(let i=1;i<path.length-1;i++){
    const a=path[i-1],b=path[i],c=path[i+1];
    const ab=Math.hypot(b[0]-a[0],b[1]-a[1]),bc=Math.hypot(c[0]-b[0],c[1]-b[1]),ac=Math.hypot(c[0]-a[0],c[1]-a[1]);
    const area=Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))*.5;
    const r=area>1e-12?(ab*bc*ac)/(4*area):Infinity;
    if(r<minR)minR=r;
  }
  const arc=[0];
  for(let i=1;i<path.length;i++)arc.push(arc[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
  let selfMin=Infinity;
  for(let i=0;i<path.length;i+=4){
    for(let j=i+4;j<path.length;j+=4){
      if(arc[j]-arc[i]<40)continue;
      const d=Math.hypot(path[i][0]-path[j][0],path[i][1]-path[j][1]);
      if(d<selfMin)selfMin=d;
    }
  }
  if(minR<capRadius*.9||selfMin<20)return false;
  // Remap the old height profile across the rebuilt window: joins and crest keep
  // their heights, and the grade is stretched rather than kinked.
  const oldFrac=[],oldY=[];
  let run=0;
  for(let i=iA;i<=iB;i++){
    oldFrac.push(run/oldLen);oldY.push(points[i][1]);
    if(i<iB)run+=oldSeg[i-iA];
  }
  let apexRun=0;
  for(let i=iA;i<apex;i++)apexRun+=gap(i,i+1);
  const oldApexFrac=apexRun/oldLen;
  const newFrac=[];
  newLen=0;
  for(let i=0;i<path.length;i++){
    if(i>0)newLen+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
    newFrac.push(newLen);
  }
  // The apex is the path point coincident with the old apex; find it instead of
  // assuming the hermite/cap point counts.
  let apexIndex=0,apexBest=Infinity;
  for(let i=0;i<path.length;i++){
    const d=Math.hypot(path[i][0]-apex2[0],path[i][1]-apex2[1]);
    if(d<apexBest){apexBest=d;apexIndex=i;}
  }
  const newApexFrac=newFrac[apexIndex]/newLen;
  const heightAt=(f)=>{
    const g=f<=newApexFrac?f/newApexFrac*oldApexFrac:
      oldApexFrac+(f-newApexFrac)/(1-newApexFrac)*(1-oldApexFrac);
    let k=0;
    while(k<oldFrac.length-2&&oldFrac[k+1]<g)k++;
    const span=oldFrac[k+1]-oldFrac[k]||1;
    return oldY[k]+(oldY[k+1]-oldY[k])*(g-oldFrac[k])/span;
  };
  const rebuilt=path.map((p,i)=>[p[0],heightAt(newFrac[i]/newLen),p[1]]);
  points.splice(iA,iB-iA+1,...rebuilt);
  return true;
}

export function race(world,id,road,dir=1, start, finish) {
  const l=road.length;
  const a=start??(road.closed?40:dir===1?22:l-22), b=finish??(road.closed?a:dir===1?l-14:14);
  const length=road.closed?l:Math.abs(b-a);
  const count=Math.max(3,Math.ceil(length/(road.id===4?73:300)));
  world.routes[id]={id,roadId:road.id,closed:road.closed,direction:dir,startS:a,finishS:b,length,
    checkpoints:Array.from({length:count-1},(_,i)=>(a+dir*length*(i+1)/count+l)%l)};
}

export async function buildTokyo(world,stage){
  await stage(.05,'Surveying the Tokyo night circuits');
  world.layered=true;
  const downtown=[[0,0],[2,-6],[8,-6],[8,-2],[12,-2],[12,4],[8,5],[6,2],[2,3]];
  const neon=[[0,0],[-3,-1],[-3,-4],[-6,-4],[-7,-1],[-5,1],[-5,4],[-1,4]];
  const express=[[0,0],[5,-2],[12,-5],[13,-10],[8,-13],[0,-12],[-3,-8],[-1,-4]];
  const port=[[0,0],[4,0],[5,2],[9,2],[9,5],[6,5],[5,4],[2,5],[-1,3]];
  const window=(t,a,b,k)=>smooth((t-a)/k)*smooth((b-t)/k);
  const main=makeRoad(world,'Tokyo Midnight Circuit',circuit(downtown,5000,[0,0],()=>0),9,true);
  const shibuya=makeRoad(world,'Shibuya Neon Circuit',circuit(neon,3000,[0,0],()=>0),6.8,true);
  const start=main.frameAt(1280,{});
  const highway=makeRoad(world,'Metropolitan Expressway',circuit(express,9000,[start.x,start.z],
    t=>19*window(t,0,.63,.045)-9*window(t,.66,.97,.038)),8.5,true);
  const dock=main.frameAt(3000,{});
  const bay=makeRoad(world,'Tokyo Bay Run',circuit(port,4000,[dock.x,dock.z],t=>12*window(t,.32,.60,.06)),7.5,true);

  const gate=shibuya.frameAt(360,{});
  // Set the garage back from the street. Its entrance crosses the outer wall
  // radially at the level 1F landing, away from the sloped section.
  const cx=gate.x+gate.rx*115, cz=gate.z+gate.rz*115;
  world.parkade={cx,cz,gate,ax:-gate.rx,az:-gate.rz,bx:gate.tx,bz:gate.tz,rise:FLOOR_RISE};
  const deck=[];
  for(let i=0;i<=8*128+56;i++){
    const revolutions=i/128, t=revolutions%1, angle=revolutions*TAU;
    const u=55*Math.cos(angle), v=29*Math.sin(angle);
    const level=Math.min(8,Math.floor(revolutions)+smooth((t-.47)/.41));
    deck.push([cx+u*(-gate.rx)+v*gate.tx,(level-2)*FLOOR_RISE,cz+u*(-gate.rz)+v*gate.tz]);
  }
  const garage=makeRoad(world,'Midnight Parkade',deck,8.1);
  // The parkade has a real concrete parapet on its deck edge. Put the barrier
  // collider on the parapet face instead of the usual gravel-shoulder offset,
  // otherwise the car crosses the visible wall and hits a rail past the slab.
  garage.railInset=1.185;
  makeRoad(world,'Parkade entrance',[[gate.x,0,gate.z],deck[256]],6.3);
  // Pin the long tour to real district junctions. Stretch only the port and
  // expressway outskirts to calibrate distance without moving those junctions.
  const station=(r,s)=>{const p=r.frameAt(s,{});return [p.x,p.y,p.z]};
  const anchors=[station(bay,825),[2500,0,1350],[2790,6,1780],[2100,15,2190],
    station(main,3760),[290,0,1230],[-900,0,750],station(shibuya,1800),
    [-1060,-9,-760],[-520,-9,-1390],station(main,910),[790,9,-1630],
    station(highway,1820),[2620,24,-1770],[3120,18,-1200],station(main,1730),
    [1280,0,-190],station(main,3000)];
  const fixed=new Set([0,4,7,10,12,15,17]);
  function tourSurvey(scale){
    const a=anchors.map(([x,y,z],i)=>fixed.has(i)?[x,y,z]:[x*scale,y,z*scale]);
    const points=[];
    for(let i=0;i<a.length;i++){
      const p=a[(i+a.length-1)%a.length],b=a[i],c=a[(i+1)%a.length],d=a[(i+2)%a.length];
      for(let j=0;j<48;j++){
        const t=j/48,u=1-t;
        points.push(b.map((v,k)=>k===1?v+(c[k]-v)*smooth(t):
          (1+2*t)*u*u*v+t*u*u*(c[k]-p[k])*.36+t*t*(3-2*t)*c[k]+t*t*(t-1)*(d[k]-v)*.36));
      }
    }
    return points;
  }
  let lo=.7,hi=1.8;
  for(let i=0;i<18;i++){
    const m=(lo+hi)/2,points=tourSurvey(m);
    const length=points.reduce((sum,p,i)=>{const q=points[(i+1)%points.length];return sum+Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);},0);
    if(length<15000)lo=m;else hi=m;
  }
  const tourLine=tourSurvey((lo+hi)/2);
  relaxHairpin(tourLine);
  const tour=makeRoad(world,'Grand Tokyo Tour',tourLine,8,true,[
    {x:-773,z:-355,rise:-4.1},{x:2286,z:-1331,rise:5.3},{x:1225,z:-709,rise:4.2}
  ]);
  // Through streets give each district multiple approaches.
  for(const [a,as,b,bs] of [[main,1850,shibuya,1690],[main,2200,highway,5400],[main,3620,bay,900],[bay,2300,tour,2300]]){
    const f=a.frameAt(as,{}),g=b.frameAt(bs,{});
    makeRoad(world,'District link',[[f.x,f.y,f.z],[g.x,g.y,g.z]],6,false,
      a===bay?[{x:2069,z:1176,rise:1.7}]:[]);
  }

  const apron=bay.frameAt(820,{}),yard=[];
  for(let j=0;j<120;j++){
    const a=j*TAU/120,u=53*Math.sin(a),v=28*(1-Math.cos(a))+6*Math.sin(a*2)**2;
    yard.push([apron.x+apron.tx*u+apron.rx*v,0,apron.z+apron.tz*u+apron.rz*v]);
  }
  world.gymkhana=makeRoad(world,'Shibaura Dock Arena',yard,6.4,true);
  for(const [id,r] of [['loop',main],['shibuya',shibuya],['express',highway],['bay',bay],['parkade',garage],['tour',tour]])race(world,id,r);
  race(world,'parkdown',garage,-1);
  race(world,'underground',highway,1,6080,8270);
  // A timed sector of a circuit is point-to-point.
  const sector=world.routes.underground;
  sector.closed=false; sector.length=sector.finishS-sector.startS;
  sector.checkpoints=[6650,7240,7780];

  const tower=main.frameAt(910,{});
  world.tower={x:tower.x+tower.rx*67,z:tower.z+tower.rz*67};
  world.tokyoSites=[
    [0,43,'Shibuya Crossing','渋谷'],[1,360,'Midnight Parkade','深夜駐車場'],[0,910,'Minato Tower','港区'],
    [2,1820,'Midnight Expressway','首都高'],[0,1730,'Akihabara Electric Town','秋葉原'],
    [1,1800,'Shinjuku Backstreets','新宿'],[0,3760,'Midnight Auto Meet','深夜集会'],[3,820,'Tokyo Bay','東京湾'],
  ].map(([id,s,name,jp])=>({...world.roads[id].frameAt(s,{}),id,s,name,jp}));
  world.labels=world.tokyoSites.map(({x,z,name})=>({x,z,name}));
  // Barriers follow graded segments and open where another street physically meets this deck.
  for(const r of world.roads){
    for(let i=0;i<r.count;i++){
      if(r.id!==4 && Math.abs(r.py[i])<.65)continue;
      for(const side of [-1,1]){
        const offset=side*(r.halfWidth[i]+1);
        const x=r.px[i]+r.rx[i]*offset,z=r.pz[i]+r.rz[i]*offset,y=r.py[i];
        const q={};
        const fork=world.roads.some(other=>other!==r && other.locate(x,z,q,y) && q.distance<q.halfWidth+2 && Math.abs(q.y-y)<1.4);
        if(!fork)(side<0?r.railLeft:r.railRight)[i]=1;
      }
    }
  }
  world.grid.heights.fill(-.35);
  world.grid.updateRange();
  world.built=true;
  await stage(.91,'Opening Shibuya Crossing');
  return world;
}
