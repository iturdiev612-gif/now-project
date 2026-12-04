// Dependency-free cinematic fly-through. Sizes and distances are composed, not to scale.
export function mountSolar(canvas, onStage, reduced) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return () => {};
  let frame=0, disposed=false, width=1, height=1, start=0, last=0, texture;
  const sphere=document.createElement('canvas');
  const size=180; sphere.width=sphere.height=size;
  const sc=sphere.getContext('2d');
  const pixels=sc.createImageData(size,size), coords=[];
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const nx=(x+.5-size/2)/(size/2), ny=(y+.5-size/2)/(size/2), d=nx*nx+ny*ny;
    if(d<=1) { const z=Math.sqrt(1-d); coords.push([(y*size+x)*4,Math.atan2(nx,z)/(Math.PI*2),Math.asin(ny)/Math.PI+.5,Math.max(.07,-.5*nx-.25*ny+.8*z),z]); }
  }
  const planets=[
    ['Mercury',70,3,'#a2998b',.6,1.8],['Venus',108,6,'#d8b47a',2.1,1.3],
    ['Earth',153,8,'#3b9bca',-.55,.8],['Mars',199,5,'#bc6743',3.6,.65],
    ['Jupiter',286,21,'#c2a28a',.8,.28],['Saturn',393,17,'#d1be91',2.7,.19],
    ['Uranus',488,10,'#9fd7d7',4.2,.12],['Neptune',572,10,'#3c66ce',5.7,.1],
  ];
  const stars=Array.from({length:240},(_,i)=>({x:((i*137.508)%997)/997,y:((i*83.23)%991)/991,r:i%17===0?1.4:.55,a:.18+(i%7)/10}));
  let stage=-1;
  const clamp=v=>Math.max(0,Math.min(1,v));
  const ease=v=>{v=clamp(v);return v*v*v*(v*(v*6-15)+10);};
  function resize(){ width=canvas.clientWidth; height=canvas.clientHeight; const dpr=Math.min(devicePixelRatio||1,1.6); canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0); }
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  function earth(x,y,r,t) {
    ctx.save();
    const glow=ctx.createRadialGradient(x,y,r*.92,x,y,r*1.2);glow.addColorStop(0,'#82daff66');glow.addColorStop(1,'#168fff00');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r*1.2,0,Math.PI*2);ctx.fill();
    if(texture){
      const {data,width:w,height:h}=texture;
      for(const [p,lon,lat,light,z] of coords){const u=((lon+t*.025+.3)%1+1)%1;const index=(Math.floor(lat*(h-1))*w+Math.floor(u*(w-1)))*4;const rim=(1-z)**4;
        pixels.data[p]=data[index]*light+rim*12;
        pixels.data[p+1]=data[index+1]*light+rim*54;
        pixels.data[p+2]=data[index+2]*light+rim*100;
        pixels.data[p+3]=255;
      }
      sc.putImageData(pixels,0,0);ctx.drawImage(sphere,x-r,y-r,r*2,r*2);
    }else{const fill=ctx.createRadialGradient(x-r*.4,y-r*.4,0,x,y,r);fill.addColorStop(0,'#408e95');fill.addColorStop(.5,'#124554');fill.addColorStop(1,'#001219');ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
    ctx.strokeStyle='#9ae0ff99';ctx.lineWidth=Math.max(1,r*.004);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();ctx.restore();
  }
  function draw(now) {
    if(disposed)return;
    if(!start)start=now;
    if(last&&now-last<32){frame=requestAnimationFrame(draw);return;}last=now;
    // Reach Earth in five seconds; logo assembly begins at this handover.
    const t=reduced?10:Math.min((now-start)/1000*1.45,10.9), zoom=ease((t-3.1)/4.1);
    const next=t<3.1?0:t<7.2?1:2;if(next!==stage){stage=next;onStage(next);}
    ctx.fillStyle='#000b08';ctx.fillRect(0,0,width,height);
    const nebula=ctx.createRadialGradient(width*.6,height*.43,0,width*.6,height*.43,width*.65);nebula.addColorStop(0,'#003b284d');nebula.addColorStop(1,'#001b1400');ctx.fillStyle=nebula;ctx.fillRect(0,0,width,height);
    stars.forEach((s,i)=>{ctx.globalAlpha=s.a*(.8+.2*Math.sin(t*.4+i));ctx.fillStyle=i%8?'#b8d7d1':'#70ffe0';ctx.beginPath();ctx.arc((s.x*width+t*(s.r>.6?1.5:.4))%width,s.y*height,s.r,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
    const base=Math.min(width/1340,height/760), angle=-.25+t*.075, tilt=.46+zoom*.2;
    function position(p){const a=p[4]+t*p[5]*.18;const x=Math.cos(a)*p[1],z=Math.sin(a)*p[1];return [x*Math.cos(angle)-z*Math.sin(angle),(x*Math.sin(angle)+z*Math.cos(angle))*tilt];}
    const logoWidth=Math.min(620,width*.84,height*.8);
    const ep=position(planets[2]), target=logoWidth*.255, scale=base+(target/8-base)*zoom;
    const cx=width*.5-ep[0]*scale+ep[0]*base*(1-zoom),cy=height*.48-logoWidth*(1088/1456)*.02-ep[1]*scale+ep[1]*base*(1-zoom);
    const point=(x,y)=>[cx+x*scale,cy+y*scale];
    ctx.save();ctx.globalAlpha=1-ease((t-6.4)/.8);
    for(const p of planets){ctx.beginPath();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,x=Math.cos(a)*p[1],z=Math.sin(a)*p[1];const [px,py]=point(x*Math.cos(angle)-z*Math.sin(angle),(x*Math.sin(angle)+z*Math.cos(angle))*tilt);i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.strokeStyle='#70ffe025';ctx.lineWidth=1;ctx.stroke();}
    const [sx,sy]=point(0,0),sr=30*scale;
    const halo=ctx.createRadialGradient(sx,sy,sr*.4,sx,sy,sr*5);halo.addColorStop(0,'#ffe1a744');halo.addColorStop(.35,'#ffa23a16');halo.addColorStop(1,'#ff920000');ctx.fillStyle=halo;ctx.beginPath();ctx.arc(sx,sy,sr*5,0,Math.PI*2);ctx.fill();
    const sun=ctx.createRadialGradient(sx-sr*.25,sy-sr*.3,0,sx,sy,sr);sun.addColorStop(0,'#fff6c8');sun.addColorStop(.65,'#ffb74b');sun.addColorStop(1,'#d66e1c');ctx.fillStyle=sun;ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2);ctx.fill();
    for(let i=0;i<planets.length;i++){
      if(i===2)continue;const p=planets[i],[x,y]=point(...position(p)),r=p[2]*scale;
      if(x+r*2<0||x-r*2>width||y+r*2<0||y-r*2>height)continue;
      const fill=ctx.createRadialGradient(x-r*.35,y-r*.35,0,x+r*.2,y+r*.2,r*1.2);fill.addColorStop(0,p[3]);fill.addColorStop(.5,p[3]);fill.addColorStop(1,'#010c0c');ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
      if(i===4||i===5){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();for(let band=-5;band<=5;band++){ctx.fillStyle=band%2?'#39220e35':'#fff1cd25';ctx.fillRect(x-r,y+band*r/5,r*2,r*.08);}ctx.restore();}
      if(i===5){ctx.save();ctx.translate(x,y);ctx.rotate(-.35);ctx.scale(1,.32);ctx.strokeStyle='#c9b58e99';ctx.lineWidth=r*.3;ctx.beginPath();ctx.ellipse(0,0,r*1.8,r*1.8,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
      if(zoom<.05&&width>620){ctx.fillStyle='#adc7bd';ctx.font='11px Arial';ctx.textAlign='center';ctx.fillText(p[0].toUpperCase(),x,y+r+18);}
    }ctx.restore();
    // Hand the Earth over to the shared logo without leaving a second globe behind.
    const [ex,ey]=point(...ep);ctx.globalAlpha=1-ease((t-7.2)/.7);
    earth(ex,ey,8*scale,Math.min(t,7.2)*(.265/.025/7.2));ctx.globalAlpha=1;
    if(zoom<.15){ctx.fillStyle='#70ffe0';ctx.font='12px Arial';ctx.textAlign='center';ctx.fillText('EARTH',ex,ey+8*scale+20);ctx.strokeStyle='#70ffe060';ctx.beginPath();ctx.arc(ex,ey,8*scale+7,0,Math.PI*2);ctx.stroke();}
    if(!reduced&&t<10.9)frame=requestAnimationFrame(draw);
  }
  const img=new Image();img.onload=()=>{if(disposed)return;const map=document.createElement('canvas');map.width=1024;map.height=512;const mc=map.getContext('2d');mc.drawImage(img,0,0,1024,512);texture=mc.getImageData(0,0,1024,512);};img.src='assets/earth-day.jpg';
  frame=requestAnimationFrame(draw);
  return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();img.onload=null;};
}
