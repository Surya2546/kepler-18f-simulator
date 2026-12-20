import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function noise(x,z){return Math.sin(x*.65)*Math.cos(z*.42)*1.8+Math.sin(x*1.7+z*.8)*.55+Math.cos(z*1.5-x*.3)*.35;}
export default function Surface({ gravity = 9.81 }){
 const mount=useRef(null);
 useEffect(()=>{const host=mount.current;if(!host)return;const scene=new THREE.Scene();scene.background=new THREE.Color('#a8bac0');scene.fog=new THREE.Fog('#a8bac0',25,90);
 const camera=new THREE.PerspectiveCamera(65,host.clientWidth/host.clientHeight,.1,120);camera.position.set(0,2.2,8);
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.shadowMap.enabled=true;host.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xdde8e3,0x53604b,2));const sun=new THREE.DirectionalLight(0xffd8a1,2.5);sun.position.set(-8,14,5);sun.castShadow=true;scene.add(sun);
 const geo=new THREE.PlaneGeometry(120,120,150,150);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,noise(x,z));}geo.computeVertexNormals();const ground=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x728b69,roughness:1}));ground.receiveShadow=true;scene.add(ground);
 // Distant ridgeline.
 for(let i=0;i<9;i++){const h=5+Math.random()*9;const m=new THREE.Mesh(new THREE.ConeGeometry(5+Math.random()*4,h,5),new THREE.MeshStandardMaterial({color:i%2?0x687d79:0x83918a,roughness:1}));m.position.set(-35+i*9,h/2-1,-34-Math.random()*8);m.rotation.y=Math.random();scene.add(m)}
 // Scattered stylized trees.
 for(let i=0;i<75;i++){const x=(Math.random()-.5)*85,z=(Math.random()-.5)*85;if(Math.abs(x)<5&&z>0)continue;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.2,1.6,6),new THREE.MeshStandardMaterial({color:0x55483a}));trunk.position.set(x,noise(x,z)+.8,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(.9+Math.random()*.6,3.2,7),new THREE.MeshStandardMaterial({color:i%3?0x496b4f:0x70875b}));crown.position.set(x,noise(x,z)+3,z);scene.add(crown)}
 const avatar=new THREE.Mesh(new THREE.CapsuleGeometry(.35,.9,4,8),new THREE.MeshStandardMaterial({color:0xd6e4df}));avatar.position.set(0,1.1,3);scene.add(avatar);
 let yaw=0, keys={},velocityY=0,onGround=true;const keydown=e=>{keys[e.code]=true;if(e.code==='Space'&&onGround){velocityY=4.2;onGround=false;}},keyup=e=>keys[e.code]=false;window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);
 const clock=new THREE.Clock();let frame;const animate=()=>{frame=requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);const speed=7;let forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);yaw+=(keys.KeyQ?1:0)-(keys.KeyE?1:0);const dx=(side*Math.cos(yaw)-forward*Math.sin(yaw))*speed*dt,dz=(side*Math.sin(yaw)+forward*Math.cos(yaw))*speed*dt;avatar.position.x+=dx;avatar.position.z+=dz;velocityY-=gravity*dt;avatar.position.y+=velocityY*dt;const floor=noise(avatar.position.x,avatar.position.z)+1.1;if(avatar.position.y<floor){avatar.position.y=floor;velocityY=0;onGround=true;}camera.position.set(avatar.position.x+Math.sin(yaw)*8,avatar.position.y+3,avatar.position.z+Math.cos(yaw)*8);camera.lookAt(avatar.position.x,avatar.position.y,avatar.position.z);renderer.render(scene,camera)};animate();
 const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)};const ro=new ResizeObserver(resize);ro.observe(host);
 return()=>{cancelAnimationFrame(frame);ro.disconnect();window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);renderer.dispose();host.removeChild(renderer.domElement)};
 },[]);
 return <div className="surface-wrap"><div className="surface-canvas" ref={mount}/><div className="surface-overlay"><span>W A S D / ARROWS · MOVE</span><span>SPACE · JUMP</span><span>Q / E · TURN</span></div></div>
}
