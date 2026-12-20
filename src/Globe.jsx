import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function makePlanetTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 2048; canvas.height = 1024;
  const c = canvas.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0, '#9aab91'); g.addColorStop(.48, '#4e725d'); g.addColorStop(1, '#a2a58a');
  c.fillStyle = g; c.fillRect(0, 0, 2048, 1024);
  // Procedural, Earth-inspired landmasses: illustrative geography, not a real map.
  const blobs = [
    [350,260,220,120], [520,350,130,220], [850,230,190,110], [1050,330,130,210],
    [1400,260,250,140], [1640,500,180,110], [720,700,230,90], [1200,760,190,90], [1800,760,130,70]
  ];
  blobs.forEach(([x,y,rx,ry],i)=>{
    c.save(); c.translate(x,y); c.rotate((i%3-.8)*.3);
    c.beginPath();
    for(let a=0;a<=Math.PI*2+.05;a+=.12){const wobble=1+Math.sin(a*5+i)*.12+Math.cos(a*9)*.06;const px=Math.cos(a)*rx*wobble,py=Math.sin(a)*ry*wobble;if(a===0)c.moveTo(px,py);else c.lineTo(px,py)}
    c.closePath(); c.fillStyle=i%2?'#b0a77c':'#8d9b70'; c.fill();
    c.strokeStyle='rgba(35,65,49,.55)';c.lineWidth=10;c.stroke();
    c.fillStyle='rgba(225,218,174,.55)'; for(let j=0;j<18;j++){c.beginPath();c.arc((Math.random()-.5)*rx,(Math.random()-.5)*ry,3+Math.random()*10,0,Math.PI*2);c.fill()}
    c.restore();
  });
  // Polar ice caps are a visual assumption.
  c.fillStyle='rgba(218,226,211,.8)'; c.fillRect(0,0,2048,55); c.fillRect(0,970,2048,54);
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

export default function Globe({ onSelectSurface }) {
  const mount = useRef(null);
  useEffect(() => {
    const host = mount.current; if (!host) return;
    const scene = new THREE.Scene(); scene.background = new THREE.Color('#05090d');
    const camera = new THREE.PerspectiveCamera(42, host.clientWidth/host.clientHeight, .1, 100); camera.position.set(0,0,4.2);
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(host.clientWidth,host.clientHeight); renderer.outputColorSpace=THREE.SRGBColorSpace; host.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0x9fb8cf,1.2)); const sun=new THREE.DirectionalLight(0xffe4bd,2.7);sun.position.set(-3,2,4);scene.add(sun);
    const group=new THREE.Group();scene.add(group);
    const planet=new THREE.Mesh(new THREE.SphereGeometry(1,96,64),new THREE.MeshStandardMaterial({map:makePlanetTexture(),roughness:1}));group.add(planet);
    const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(1.025,96,64),new THREE.MeshBasicMaterial({color:0x75b6a1,transparent:true,opacity:.10,side:THREE.BackSide}));group.add(atmosphere);
    const starsGeo=new THREE.BufferGeometry(), positions=[];for(let i=0;i<1800;i++){const r=12;positions.push((Math.random()-.5)*r,(Math.random()-.5)*r,(Math.random()-.5)*r)}starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));scene.add(new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xc6d2dc,size:.018})));
    let down=false,px=0,py=0, userMoved=false;
    const pointerDown=e=>{down=true;px=e.clientX;py=e.clientY;}; const pointerUp=()=>down=false;
    const pointerMove=e=>{if(!down)return;group.rotation.y+=(e.clientX-px)*.006;group.rotation.x+=(e.clientY-py)*.006;px=e.clientX;py=e.clientY;userMoved=true;};
    const wheel=e=>{camera.position.z=Math.max(2.1,Math.min(7,camera.position.z+e.deltaY*.003));};
    renderer.domElement.addEventListener('pointerdown',pointerDown);window.addEventListener('pointerup',pointerUp);window.addEventListener('pointermove',pointerMove);renderer.domElement.addEventListener('wheel',wheel,{passive:true});
    let frame;const animate=()=>{frame=requestAnimationFrame(animate);if(!userMoved)group.rotation.y+=.0008;renderer.render(scene,camera)};animate();
    const resize=()=>{if(!host.clientWidth)return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)};const ro=new ResizeObserver(resize);ro.observe(host);
    return()=>{cancelAnimationFrame(frame);ro.disconnect();renderer.domElement.removeEventListener('pointerdown',pointerDown);window.removeEventListener('pointerup',pointerUp);window.removeEventListener('pointermove',pointerMove);renderer.domElement.removeEventListener('wheel',wheel);renderer.dispose();host.removeChild(renderer.domElement);};
  },[]);
  return <div className="globe-wrap"><div className="globe-canvas" ref={mount}/><div className="globe-hint">DRAG TO ROTATE · SCROLL TO ZOOM</div><button className="primary explore-btn" onClick={onSelectSurface}>Explore surface <span>↗</span></button></div>;
}
