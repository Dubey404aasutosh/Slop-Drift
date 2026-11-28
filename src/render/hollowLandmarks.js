// Architecture is authored in local metres. x follows the street and positive z
// runs into the property, so entrances always face the approaching driver.
export function buildLandmarks(world,place,registerSign,obstacles,beam) {
  for(const p of Object.values(world.sites)){
    const side=Math.sign(p.offset), yaw=Math.atan2(p.rx,p.rz);
    const part=(key,x,y,z,w,h,d,turn=0)=>{
      const X=p.x+p.tx*x+p.rx*z*side,Z=p.z+p.tz*x+p.rz*z*side;
      place(key,X,p.y+y,Z,w,h,d,yaw+turn);
    };
    const solid=(key,x,z,w,h,d)=>{
      part(key,x,h*.5,z,w,h,d);
      const n=Math.max(1,Math.round(w/d));
      for(let i=0;i<n;i++)obstacles.push(p.x+p.tx*w*((i+.5)/n-.5)+p.tx*x+p.rx*z*side,
        p.z+p.tz*w*((i+.5)/n-.5)+p.tz*x+p.rz*z*side,Math.min(w/n,d)*.44);
    };
    const posts=(width,depth,h)=>{
      for(const x of [-width,width])for(const z of [-depth,depth])part('iron',x,h/2,z,.28,h,.28);
    };
    const plaque=(x,y,z,w=7)=>part(registerSign(p.name.toUpperCase()),x,y,z,w,1.05,.15);
    switch(p.id){
      case 'garage':
        solid('wall3',0,5.9,16,5,2);
        for(const x of [-7.4,7.4])part('wall3',x,2.5,0,.85,5,12);
        part('roof',0,5,0,16.3,1.9,13);part('lamp',-2,4.4,-4,2.3,.12,.22);
        part('wood',-4,1,3,4,.15,1.2);part('iron',5,.6,3,1.5,1.2,1);
        plaque(0,4.6,-6);break;
      case 'fuel':
        posts(6.6,3.2,5);part('paint',0,5,0,17,.65,9);
        solid('wall1',0,12,15,4.5,6);plaque(0,5.1,-4.6);
        for(const x of [-4,3]){
          part('stone',x,.16,0,2.5,.32,1.4);part('paint',x,1,0,.94,1.8,.75);
          part('iron',x,1.45,-.4,.7,.48,.07);part('lamp',x,1.5,-.45,.47,.12,.02);
        }break;
      case 'church':
        part('stone',0,-.8,3,10.8,2.4,20.8);part('stone',0,-.8,-8,5.8,2.4,5.8);
        solid('wall0',0,3,10,8,20);part('roof',0,8,3,11.3,5,21.2);
        solid('wall0',0,-8,5,14,5);part('spire',0,17,-8,7,8,7);
        part('iron',0,21.7,-8,.16,2,.16);part('iron',0,22,-8,1.1,.15,.16);
        // Candlelit gothic lancet windows along the nave and belfry + churchyard brazier.
        for(const s of [-1,1])for(const z of [-1,4,9])part('lamp',s*5.06,4.1,z,.12,2.1,.78);
        part('lamp',0,11.2,-10.56,1.1,2.4,.12);
        part('stone',7.6,.7,-8,1.2,1.4,1.2);part('iron',7.6,1.5,-8,1.5,.35,1.5);part('lamp',7.6,1.82,-8,.95,.45,.95);
        for(let i=0;i<16;i++)part('grave',8.8+(i%4)*2.2,.62,-6.5+Math.floor(i/4)*2.4,.68,1.22,.22);
        part('skull',9.2,.4,-1.2,.32,.36,.28);part('pumpkin',7.2,.28,-5.5,.85,.54,.85);
        plaque(8,1.7,-8);break;
      case 'rail': {
        // The station faces the road, but the abandoned train is parked on the
        // near side of the platform so the driver actually sees it: road, then
        // rails and rusted carriages, then the platform and the station.
        const local=(x,z)=>({X:p.x+p.tx*x+p.rx*z*side,Z:p.z+p.tz*x+p.rz*z*side});
        const groundAt=(x,z)=>{const q=local(x,z);return world.heightAt(q.X,q.Z);};
        const placeLocal=(key,x,y,z,w,h,d,turn=0,roll=0)=>place(key,local(x,z).X,p.y+y,local(x,z).Z,w,h,d,yaw+turn,roll);
        const trackZ=-9.5;
        const railY=x=>p.y+.45+x*.035;

        // Forecourt, building, platform and canopy.
        part('slab',0,-.01,1,46,.12,16);
        part('stone',0,-.55,3,32,2.2,8);
        solid('wall0',0,3.1,30,6.2,7.5);
        part('roof',0,6.65,3,32,2.6,8.6);
        for(const x of [-9,-4.5,4.5,9])part('iron',x,2.2,-5.55,.18,4.4,.18);
        part('trainWindow',0,1.6,-.82,3.2,3.1,.12);
        part('trainWindow',-8,3.05,-.82,2.4,1.8,.12);
        part('trainWindow',8,3.05,-.82,2.4,1.8,.12);
        part('window',-8,3.05,-.92,2.1,1.5,.06);
        plaque(0,5.3,-.95,11);
        part('clock',0,4.35,-1,1.5,1.5,.12);
        part('stone',0,.05,-5,48,1.7,6);
        part('slab',0,.98,-5,48,.18,6);
        part('roof',0,4.7,-5,40,.35,7.2);
        for(const x of [-14,-7,7,14])part('iron',x,2.35,-6.9,.2,4.7,.2);
        for(const x of [-12,0,12])part('trainLamp',x,4.05,-5,.3,.45,.3);
        // One lamp hangs over the track edge, where the driver can see it and
        // it can throw light onto the rusted carriage roofs.
        part('iron',0,4.42,-8.2,.06,.55,.06);
        part('trainLamp',0,4.02,-8.2,.34,.5,.34);
        // A gate lamp by the road lights the carriage sides from the front.
        part('iron',-2,1.65,-12.2,.14,3.3,.14);
        part('iron',-2,3.25,-12.2,.5,.1,.1);
        part('trainLamp',-2,3.02,-12.2,.34,.5,.34);
        for(const x of [-6,6]){
          part('wood',x,1.28,-4.1,3,.12,.6);
          part('wood',x,1.72,-3.85,3,.5,.1);
        }
        // Ivy, moss and wild shrubs reclaim the platform and rails.
        for(const [x,z,h] of [[-13,-.9,2.8],[-5,-.9,3.4],[7,-.9,2.5],[13,-.9,3.8],[-17,-7.2,3.1],[17,-7.2,3.3],[-2,-2.2,1.9],[9,-2.2,2.2]])
          placeLocal('vine',x,1.1+h*.5,z,.55,h,.18);
        for(const [x,z,s] of [[-18,-6.2,2.1],[-11,-3.4,1.7],[3,-3.1,2.2],[15,-5.4,1.9],[20,-3.6,2.4],[-22,-3.2,2.0],[-36,-8.6,1.8],[-24,-11.2,1.6],[-9,-11.1,1.9],[5,-11.2,2.1],[19,-11.1,1.8],[27,-9.0,1.7]])
          placeLocal('scrub',x,groundAt(x,z)-p.y,z,s,s*.95,s);
        for(const [x,z,h] of [[-40,7,10],[28,20,12],[-26,23,9],[38,9,11],[-39,-14,7.5],[32,-14,8.5]]){
          const q=local(x,z);place('willow',q.X,world.heightAt(q.X,q.Z),q.Z,h*.8,h,h*.8,yaw);
        }
        // A small goods shed on the far platform end & red signal semaphore.
        part('wall3',22,2.1,9,5.2,4.2,4.6);
        part('roof',22,4.35,9,5.8,1.2,5.2);
        part('trainWindow',22,2.4,6.65,1.6,1.2,.1);
        placeLocal('iron',28,railY(28)+2.4-p.y,trackZ-2.3,.16,4.8,.16);
        placeLocal('iron',28.4,railY(28)+4.3-p.y,trackZ-2.3,1.2,.24,.12,0,.22);
        placeLocal('redLamp',27.9,railY(28)+4.25-p.y,trackZ-2.45,.28,.28,.28);

        // Ballast, sleepers and rails follow the hillside grade.
        for(let x=-43;x<=43;x+=3.2)placeLocal('slab',x,railY(x)-p.y-.32,trackZ,3.4,.55,4.1);
        for(let x=-42;x<=42;x+=1.3)placeLocal('wood',x,railY(x)-p.y+.02,trackZ,.26,.12,2.7);
        for(const z of [trackZ-.75,trackZ+.75]){
          const a=local(-42,z),b=local(42,z);
          beam('iron',{x:a.X,y:railY(-42)+.12,z:a.Z},{x:b.X,y:railY(42)+.12,z:b.Z},.075);
        }

        // Derelict steam locomotive, coal tender & three overgrown passenger coaches.
        const locoX=15;
        const train=(x,y,z,w,h,d,key='trainBody',roll=0)=>placeLocal(key,x,y-p.y,z,w,h,d,0,roll);
        train(locoX,railY(locoX)+1.3,trackZ,11.2,1.2,2.75);
        train(locoX-4.6,railY(locoX)+2.4,trackZ,3.3,2.9,2.8);
        train(locoX-4.6,railY(locoX)+3.95,trackZ,3.8,.25,3.0,'trainRoof');
        train(locoX+.5,railY(locoX)+2.1,trackZ,7.6,1.95,1.95,'boiler');
        train(locoX+4.3,railY(locoX)+3.65,trackZ,.58,1.5,.58,'stack');
        train(locoX-.8,railY(locoX)+3.25,trackZ,1.2,1.15,1.2,'dome');
        train(locoX+1.4,railY(locoX)+3.15,trackZ,.9,.8,.9,'dome');
        // Cowcatcher pilot & dim ghost locomotive headlamp.
        train(locoX+5.9,railY(locoX)+.75,trackZ,1.4,.9,2.55,'iron');
        placeLocal('redLamp',locoX+5.5,railY(locoX)+2.25-p.y,trackZ,.38,.38,.25);
        // Side connecting rods & spoked wheels.
        for(const sideWheel of [-1,1])train(locoX-.5,railY(locoX)+.65,trackZ+sideWheel*1.48,7.4,.14,.1,'iron');
        for(const x of [locoX-4.2,locoX-1.6,locoX+1.0,locoX+3.4])for(const sideWheel of [-1,1])
          placeLocal('trainWheel',x,railY(x)+.62-p.y,trackZ+sideWheel*1.35,1.2,1.2,.24);
        // Overgrown vines & weeds climbing up the rusted locomotive.
        for(const [vx,vz,vh] of [[locoX-3.2,-1.4,2.8],[locoX+.4,1.1,2.6],[locoX+2.8,-1.1,2.5],[locoX+4.4,1.0,2.2]])
          placeLocal('vine',vx,railY(vx)+1.6-p.y,trackZ+vz,.75,vh,.35);
        // Coal tender & three weathered coaches (the last coach derailed & tilted off the sleepers).
        const cars=[[4.2,7.2,0,'trainBody'],[-6.2,12.2,0,'trainCoach'],[-19.8,12.2,0,'trainCoach'],[-33.4,12.2,.14,'trainCoach']];
        for(const [cx,len,tilt,bodyKey] of cars){
          const isTender=cx>0;
          train(cx,railY(cx)+(isTender?1.55:1.95),trackZ,len,isTender?1.65:2.45,2.6,bodyKey,tilt);
          if(!isTender){
            train(cx,railY(cx)+3.32,trackZ,len+.3,.32,2.8,'trainRoof',tilt);
            train(cx,railY(cx)+3.56,trackZ,len-1.6,.24,1.35,'trainRoof',tilt);
          }else{
            train(cx,railY(cx)+2.45,trackZ,len-.8,.45,2.1,'stone',tilt);
          }
          train(cx,railY(cx)+.92,trackZ,len-.9,.35,2.3,'iron',tilt);
          for(const bx of [cx-len*.33,cx+len*.33])for(const sideWheel of [-1,1])
            placeLocal('trainWheel',bx,railY(bx)+.48-p.y,trackZ+sideWheel*1.35,.95,.95,.22);
          if(!isTender){
            for(const sideWin of [-1,1])for(let wx=cx-4.6;wx<=cx+4.6;wx+=2.3){
              placeLocal('trainWindow',wx,railY(wx)+2.32-p.y,trackZ+sideWin*1.33,1.2,.9,.07);
              if(Math.abs(Math.round(wx))%3===0)placeLocal('wood',wx,railY(wx)+2.32-p.y,trackZ+sideWin*1.36,1.35,.16,.07,0,.25);
            }
          }
          for(const [vx,vz,vh] of [[cx-len*.36,-1.35,2.6],[cx+.9,1.35,3.1],[cx+len*.34,-1.35,2.4]])
            placeLocal('vine',vx,railY(vx)+1.6-p.y,trackZ+vz,.65,vh,.22);
          for(const [sx,sz,ss] of [[cx-len*.45,trackZ-2.0,1.7],[cx+len*.4,trackZ+2.1,2.0],[cx-.2,trackZ+2.2,1.6],[cx+1.5,trackZ-1.9,1.5]])
            placeLocal('scrub',sx,railY(sx)-.08-p.y,sz,ss,ss*.85,ss);
          for(let ox=cx-len*.42;ox<=cx+len*.42;ox+=2.1){
            const q=local(ox,trackZ);obstacles.push(q.X,q.Z,1.55);
          }
        }
        for(let ox=locoX-5.5;ox<=locoX+6.2;ox+=2){const q=local(ox,trackZ);obstacles.push(q.X,q.Z,1.55);}
        for(const ox of [-13,-26.6]){const q=local(ox,trackZ);obstacles.push(q.X,q.Z,.8);}

        // Skeletal waiting passenger on the bench, spilled crates, pumpkins & trackside candles.
        placeLocal('skull',-6,1.88,-3.9,.28,.32,.26);
        placeLocal('bone',-6,1.45,-4.05,.38,.52,.22);
        placeLocal('crate',-1.2,1.3,-3.6,.85,.7,.7);
        placeLocal('skull',-3,1.15,-4.7,.3,.34,.27);
        placeLocal('bone',-2.2,1.12,-4.5,.4,.07,.12);
        placeLocal('pumpkin',4,1.24,-3.4,.85,.55,.85);
        for(const [cx,cz] of [[-12,-11.5],[-2,-12.0],[8,-11.4],[17,-11.6]]){
          const fy=groundAt(cx,cz)-p.y;
          placeLocal('candle',cx,fy+.16,cz,.12,.32,.12);
          placeLocal('flame',cx,fy+.42,cz,.26,.36,.26);
        }
        break;
      }
      case 'hospital':
        solid('wall1',0,4,30,12,9);solid('wall2',-10,-2,8,15,7);
        part('roof',-10,15,-2,9,3,8);part('stone',3,3,-2,9,.45,5);
        posts(5,3,3);part('window',6,9,-.59,1.8,1.7,.1);plaque(3,3.6,-4);break;
      case 'mine':
        for(let i=0;i<9;i++){
          const f=world.roads[9].frameAt(world.roads[9].length*.58+i*3,{});
          const angle=Math.atan2(f.tx,f.tz);
          for(const sign of [-1,1])place('wood',f.x+sign*4.4*f.rx,f.y+2.4,f.z+sign*4.4*f.rz,.45,4.8,.56,angle);
          place('wood',f.x,f.y+4.8,f.z,9.5,.55,.6,angle);
          if(i<8)place('stone',f.x,f.y+5.55,f.z,11,1.05,3.6,angle);
        }
        plaque(0,3.5,0);part('wood',0,1.8,0,.28,3.6,.28);break;
      case 'factory':
        // Open street-facing loading bay with a clear 44 x 33 metre sliding floor.
        part('slab',0,.01,0,46,.08,35);
        part('roof',0,9,0,48,3,37);solid('wall3',0,18,48,9,1.4);
        for(const x of [-23,23]){
          part('wall3',x,5,4,1,8,27);
          for(let z=-16;z<=16;z+=8)part('iron',x,4.5,z,.55,9,.55);
        }
        for(let x=-21;x<=21;x+=7){
          part('iron',x,8.7,0,.26,.45,35);part('lamp',x,8.35,-4,1.6,.09,.19);
        }
        solid('wall3',26,16,3.6,22,3.6);plaque(0,8.6,-17.8);break;
      case 'wharf':
        for(let j=0;j<32;j++){
          part('wood',0,0,j*.66,3.35,.23,.63);
          if(j%4===0)for(const x of [-1.4,1.4])part('wood',x,-.65,j*.66,.22,3,.22);
        }
        solid('wall0',14,-6,7,4,7);part('roof',14,4,-6,8,2,8);plaque(14,3,-9.7);break;
    }
  }
}
