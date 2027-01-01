import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {DoubleSide} from 'three';
import {CAMERA, prog} from '../../../lib/motion';

// Same bore and zero point. Orthographic projection keeps volume proportional
// to height, including when the camera tips down to reveal the menisci.
const bore = 1.39;
const full = 5.55;
const liquid = `#include <common>
  varying vec2 v;
  varying vec3 n;
  void main(){
    v=uv; n=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`;
const surface = `#include <common>
  varying vec2 v;
  varying vec3 n;
  uniform float clock;
  void main(){
    float u=v.x*6.2831853;
    float side=1.-abs(n.z);
    float glint=pow(abs(cos(u*3.+clock*.08)),45.);
    float caustic=sin(15.*u+4.*sin(u*6.+clock)+12.*v.y+clock);
    vec3 col=mix(vec3(.005,.13,.24), vec3(.01,.76,.95),pow(v.y,1.75));
    col+=vec3(.03,.48,.54)*(side*side+.12*glint+.045*caustic);
    col+=vec3(.42,.88,.9)*smoothstep(.98,1.,v.y);
    gl_FragColor=vec4(col,1.);
  }
`;

const Vessel: React.FC<{t:number; x:number; amount:number; start:number}> = ({t,x,amount,start}) => {
  const h = Math.max(0.002, full * amount/1100 * prog(t, start, start+2.4,CAMERA));
  return <group position={[x,-2.93,0]}>
    {[[-.19,1.64,.23],[-.045,1.52,.12],[6.04,1.46,.075]].map(([y,r,d]) =>
      <mesh position={[0,y,0]} key={y}>
        <cylinderGeometry args={[r,r,d,96,1,y>0]}/>
        <meshPhongMaterial color="#436178" specular="#f2fcff" shininess={52} side={DoubleSide}/>
      </mesh>)}
    {[-0.13,0.04,5.95,6.09].map(y=>
      <mesh key={y} position={[0,y,0]} rotation={[Math.PI/2,0,0]}>
        <torusGeometry args={[y<0?1.644:1.465,0.021,8,96]}/>
        <meshBasicMaterial color={y<0?'#ffa500':'#b1dbed'}/>
      </mesh>)}
    <mesh position={[0,3,0]} renderOrder={2}>
      <cylinderGeometry args={[1.458,1.458,6,96,1,true]}/>
      <meshPhongMaterial transparent opacity={0.12} depthWrite={false} color="#8ed4ea" specular="#ffffff" shininess={75} side={DoubleSide}/>
    </mesh>
    <mesh position={[0,h/2,0]}>
      <cylinderGeometry args={[bore,bore,h,128,1,true]}/>
      <shaderMaterial vertexShader={liquid} fragmentShader={surface} uniforms={{clock:{value:t}}}/>
    </mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,h,0]}>
      <circleGeometry args={[bore,96]}/>
      <meshPhongMaterial color="#66ecfa" shininess={35} specular="#ffffff"/>
    </mesh>
    {[0,1,2].map(j=>
      <mesh key={j} position={[0,h+.008,0]} rotation={[Math.PI/2,0,0]}>
        <torusGeometry args={[.25+((j+.78*t)%3)*.36,.008,6,64]}/>
        <meshBasicMaterial color="#d2feff" transparent opacity={.58}/>
      </mesh>)}
    {Array.from({length:23},(_,j)=>
      <mesh key={j} position={[-.85,.25*(j+1),1.21]} rotation={[0,-.61,0]}>
        <boxGeometry args={[j%4===3?.36:.16,.019,.012]}/>
        <meshBasicMaterial color="#edfcff"/>
      </mesh>)}
    {[-1,1].map(side=>
      <mesh key={side} position={[1.32*side,3,.63]} rotation={[0,side*1.13,0]}>
        <boxGeometry args={[.048,5.83,.008]}/>
        <meshBasicMaterial transparent opacity={.45} color="#d7f5ff"/>
      </mesh>)}
  </group>;
};

export const Tanks: React.FC<{t:number}> = ({t}) => {
  const tilt = .24-.12*prog(t,0,11,CAMERA);
  return <ThreeCanvas width={1080} height={810} dpr={1} orthographic
    camera={{position:[0,20*Math.sin(tilt),20*Math.cos(tilt)],rotation:[-tilt,0,0],zoom:107,near:1,far:80}}>
    <ambientLight intensity={.85}/>
    <directionalLight intensity={2.2} position={[-5,9,5]}/>
    <directionalLight intensity={1.3} position={[4,2,-3]} color="#64e0ff"/>
    <Vessel x={-2.06} t={t} amount={865} start={.12}/>
    <Vessel x={2.06} t={t} amount={1100} start={3.2}/>
  </ThreeCanvas>;
};
