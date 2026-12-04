import { useEffect, useRef } from 'react';

export default function Earth({ paused }) {
  const ref = useRef(null);
  const rotation = useRef(.565);
  useEffect(() => {
    const canvas=ref.current,ctx=canvas.getContext('2d');
    if(!ctx)return;
    const size=360,sphere=document.createElement('canvas');sphere.width=sphere.height=size;
    const sc=sphere.getContext('2d'),pixels=sc.createImageData(size,size),coords=[];
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const nx=(x+.5-size/2)/(size/2),ny=(y+.5-size/2)/(size/2),d=nx*nx+ny*ny;
      if(d<=1){const z=Math.sqrt(1-d);coords.push([(y*size+x)*4,Math.atan2(nx,z)/(Math.PI*2),Math.asin(ny)/Math.PI+.5,Math.max(.12,-.4*nx-.25*ny+.88*z),z]);}
    }
    let disposed=false,frame=0,last=0,visible=false,texture;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    function draw(now=0){
      frame=0;if(disposed)return;
      if(last&&now-last<45){frame=requestAnimationFrame(draw);return;}
      if(last&&!paused&&!motion.matches)rotation.current+=Math.min(now-last,100)*.000012;
      last=now;ctx.clearRect(0,0,512,512);
      const halo=ctx.createRadialGradient(256,256,223,256,256,255);halo.addColorStop(0,'#82daff88');halo.addColorStop(.3,'#168fff33');halo.addColorStop(1,'#168fff00');ctx.fillStyle=halo;ctx.fillRect(0,0,512,512);
      if(texture){const {data,width:w,height:h}=texture;
        for(const [p,lon,lat,light,z] of coords){const u=((lon+rotation.current)%1+1)%1,index=(Math.floor(lat*(h-1))*w+Math.floor(u*(w-1)))*4,rim=(1-z)**4;
          pixels.data[p]=data[index]*light+rim*12;pixels.data[p+1]=data[index+1]*light+rim*54;pixels.data[p+2]=data[index+2]*light+rim*100;pixels.data[p+3]=255;
        }sc.putImageData(pixels,0,0);ctx.drawImage(sphere,29,29,454,454);
      }else{
        const ocean=ctx.createRadialGradient(175,160,15,256,256,227);ocean.addColorStop(0,'#296f97');ocean.addColorStop(.6,'#0b344f');ocean.addColorStop(1,'#020f22');ctx.fillStyle=ocean;ctx.beginPath();ctx.arc(256,256,227,0,Math.PI*2);ctx.fill();
      }
      ctx.beginPath();ctx.arc(256,256,227,0,Math.PI*2);ctx.strokeStyle='#9ae0ff99';ctx.lineWidth=1.5;ctx.stroke();
      if(visible&&!document.hidden&&!paused&&!motion.matches)frame=requestAnimationFrame(draw);
    }
    // Paint a persistent frame even while the intro hides this canvas.
    // Intersection controls rotation only, never whether the planet exists.
    function sync(){cancelAnimationFrame(frame);last=0;draw();}
    const image=new Image();image.onload=()=>{if(disposed)return;const map=document.createElement('canvas');map.width=1024;map.height=512;const mc=map.getContext('2d');mc.drawImage(image,0,0,1024,512);texture=mc.getImageData(0,0,1024,512);sync();};image.src='assets/earth-day.jpg';
    sync();
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(canvas);
    document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
    return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();image.onload=null;document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync);};
  },[paused]);
  return <canvas className="natural-earth" ref={ref} width="512" height="512" aria-label="Земля: океаны, материки, облака и атмосфера" role="img" />;
}
