import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {BoxGeometry, BufferGeometry, CatmullRomCurve3, Color, DodecahedronGeometry, TorusGeometry, TubeGeometry, Vector3} from 'three';
import {Rig, V3} from '../../../components/three/Stage';
import {assertPhysics, Body} from '../../../components/three/physics';
import {assertCamera, poseAt, TakeKey} from '../../../components/three/takeRules';
import {Halo, Pool} from '../../inkline/kit/SetKit';
import {box, cyl, gable, merge, plan} from '../../inkline/kit/geo';

// A schematic section through a waterworks. The parent supplies the ILUSTRASI credit.
// x is downstream, y=0 is street level and z=3 is the cut face. No geographic scale.
const shots: TakeKey[] = [
  {T: 0, pos: [-17, 10, 10], target: [-10.4, 0, 0], fov: 43},
  {T: 3, pos: [-10.4, 7, 11], target: [-7.3, 0.5, 0], fov: 39},
  {T: 6, pos: [-1.8, 12, 10], target: [0, 0.55, 0], fov: 41},
  {T: 8.5, pos: [7.8, 6.2, 12.8], target: [3.9, 0.25, 1], fov: 38},
  {T: 11, pos: [10.8, 2.8, 12.8], target: [10.5, -0.36, 2.4], fov: 40},
  {T: 13.5, pos: [18.6, 5.6, 15.6], target: [12.5, 0.05, 1.8], fov: 37},
];
const basins = [-2.6, 2.6];
const houses = [9, 12.6, 16.2];
const structure = (name: string, x: number, z: number, size: V3): Body =>
  ({name, size, ground: () => 0, at: () => ({p: [x, 0, z]})});
const bodies = [
  ...basins.map((x,i) => structure('basin ' + i, x, 0, [4.65, 2.35, 4.65])),
  ...houses.map((x,i) => structure('house ' + i, x, 0, [2.96, 3.1, 2.9])),
  structure('pump', -8.4, 0, [2.5, 2.8, 3.1]),
];
const cream = '#d8e1db';
const metal = '#738b9c';
const dark = '#253845';
const amber = '#ffab37';
const bright = '#ffdb88';
const cyan = '#63eee9';
const bank = (z: number) => -11.9 + 0.65 * Math.sin(z * 0.65);
const ring = (r: number, thickness: number) => new TorusGeometry(r, thickness, 8, 48).rotateX(Math.PI / 2);
const channel = (points: V3[], r: number) => new TubeGeometry(
  new CatmullRomCurve3(points.map(p => new Vector3(...p))), 72, r, 22, false);
const rand = (i: number) => {const n = Math.sin(i * 201.3) * 787; return n - Math.floor(n);};

// One draw per material for the buildings, vegetation, land and fixed details.
const works = () => {
  const pieces = new Map<string, BufferGeometry[]>();
  const put = (paint: string, ...parts: BufferGeometry[]) => {
    if (!pieces.has(paint)) pieces.set(paint, []);
    pieces.get(paint)!.push(...parts);
  };
  const tree = (x: number, z: number, h: number) => {
    put(dark, cyl(0.08, h * 0.58, 0, x, z, 7));
    for (let j=0; j<3; j++) {
      const s = h * (0.34 - j * 0.037);
      put(['#2f7270','#409385','#569985'][j], new DodecahedronGeometry(s,0)
        .scale(0.9, 1.17, 1).translate(x + (j-1) * s * 0.65, h * (j===1 ? 0.78 : 0.61), z));
    }
  };
  const side = (sign: number) => {
    const edge: [number,number][] = Array.from({length: 23}, (_, i) => {
      const z = i * 0.5 - 8;
      return [bank(z) + sign * 2.55, z];
    });
    const limit = sign > 0 ? 18.6 : -19;
    const points: [number,number][] = [...edge, [limit,3], [limit,-8]];
    put('#34414b', plan(points, 2.85, -3.18));
    put('#705a43', plan(points, 0.19, -0.33));
    put('#2b605d', plan(points, 0.14, -0.14));
    put('#1c2c36', plan(points, 0.18, -3.36));
    const start = edge[edge.length-1][0];
    const end = sign===1 ? 3.88 : limit;
    for(const y of [-0.65,-1.18,-2.11,-2.72]) {
      put('#4e5656',box(Math.abs(end-start),0.095,0.03,y,(start+end)/2,3.01));
    }
    for (const [i,[x,z]] of edge.entries()) {
      if (sign < 0 || Math.abs(z) > 2.35) {
        if (i % 2 === 1 && (sign < 0 || z < -3)) tree(x+sign*(0.65+rand(i)*0.6),z,1.2+rand(i+12)*1.5);
        put('#64777c',new DodecahedronGeometry(0.18+0.28*rand(i),0).translate(x,-0.34,z));
      }
    }
  };
  side(-1);
  side(1);
  put('#135365', box(9, 2.85, 10.98, -3.36, -11.9, -2.5));
  put('#46616a', box(14.3,0.13,8.7,-0.12,-0.65,-1.5));

  // Intake platform with grilles, four piles, skid pumps and safety rail.
  const px = -8.4;
  put(cream, box(2.55,0.25,3.1,0.06,px,0));
  for (const x of [px-1,px+1]) for (const z of [-1.3,1.3]) {
    put(metal, cyl(0.12,0.9,-0.8,x,z));
    put(dark, cyl(0.07,2.13,0.31,x,z));
  }
  put(metal, box(2.88,0.15,3.45,2.44,px,0));
  put(amber, box(2.91,0.07,3.47,2.59,px,0));
  for (let i=0; i<12; i++) put(metal,box(0.06,0.05,3.44,2.66,px-1.28+i*0.23,0));
  for (const z of [-0.65,0.65]) {
    put(amber,cyl(0.45,0.65,0.31,px,z),cyl(0.35,0.85,0.96,px,z));
    put(dark,cyl(0.46,0.08,0.93,px,z),cyl(0.36,0.1,1.73,px,z));
    put(cream,cyl(0.36,0.08,1.5,px,z));
  }
  for (const z of [-1.49,1.49]) {
    for (let i=0;i<6;i++) put(amber,box(0.04,0.71,0.04,0.31,px-1.15+i*0.46,z));
    for (const y of [0.6,1]) put(amber,box(2.38,0.045,0.045,y,px,z));
  }
  for (let i=0;i<11;i++) put(metal,box(0.06,0.9,0.07,-0.84,px-1.22,-1.2+i*0.24));

  for (const x of [-9.96,-6.08]) {
    put(dark,ring(0.35,0.055).rotateZ(Math.PI/2).translate(x,0.78,0));
    put(amber,ring(0.37,0.048).rotateZ(Math.PI/2).translate(x,0.78,0));
  }
  put(metal,box(0.22,0.45,0.32,0,-6.08,0));
  put(dark,box(0.72,0.08,0.68,0.02,-6.08,0));
  // Clarifier catwalks, concentric walls and handrails. The rims are open to expose the water.
  for (const x of basins) {
    put(dark, cyl(2.32,0.18,0.015,x,0,48));
    put(metal, cyl(2.21,1.03,0.19,x,0,48));
    put(cream, ring(2.19,0.105).translate(x,1.21,0),ring(2.19,0.044).translate(x,0.41,0));
    put(dark,ring(2.11,0.035).translate(x,1.23,0));
    put(x<0 ? amber : cyan,ring(2.21,0.048).translate(x,0.95,0));
    for (let i=0;i<24;i++){
      const a=i*Math.PI/12;
      const sx=x+2.21*Math.sin(a), sz=2.21*Math.cos(a);
      put(cream,cyl(0.029,0.41,1.25,sx,sz,6));
      if (i%2===0) put(metal,box(0.15,0.94,0.15,0.19,sx,sz));
    }
    put(amber,ring(2.21,0.03).translate(x,1.65,0));
    put(dark, cyl(0.39,0.7,1.24,x,0),box(0.45,0.08,2.2,1.7,x,-1.1));
    put(cream,cyl(0.33,0.34,1.92,x,0));
    put(amber,cyl(0.34,0.08,2.26,x,0));
    for (const sign of [-1,1]) {
      put(amber,box(0.04,0.035,2.05,2.07,x+sign*0.22,-1.2));
      for (let j=1;j<=4;j++) put(metal,box(0.03,0.36,0.03,1.74,x+sign*0.22,-0.55*j));
    }
  }
  put(metal,box(1,0.62,0.65,0.45,0,0));
  put(amber,box(1.02,0.09,0.7,1.06,0,0));
  // Filter hall and service road
  put('#1f3441',box(38,0.05,1.7,0,-0.3,-6.6));
  for(let i=-17;i<18;i+=2) put(cream,box(0.9,0.015,0.06,0.05,i,-6.6));
  put(cream,box(8.9,1.87,2.1,0.01,0,-4.2));
  put(metal,box(9.1,0.18,2.3,1.88,0,-4.2));
  for(let i=-5;i<=5;i++) {
    put(dark,box(0.56,0.74,0.04,0.72,i*0.76,-3.14));
    put(i%3===0 ? bright : '#85cece',box(0.48,0.63,0.055,0.78,i*0.76,-3.135));
    put(dark,box(0.44,0.2,1.2,2.06,i*0.76,-4.3));
  }
  for (let i=0;i<26;i++) tree(-7.2+i,-7.65,0.9+rand(i)*1.25);
  // Earth cutaway, pipe hangers and risers. Layered slabs frame an exposed utility gallery.
  for (const [y,h,color] of [[-2.99,0.36,'#68594a'],[-2.59,0.16,'#51493b'],[-2.39,0.12,'#806854'],[-0.88,0.32,'#7a634b'],[-0.51,0.15,'#786553']] as const)
    put(color,box(14.7,h,0.075,y,11.25,3.02));
  for(const x of [7.25,8.46,9.54,11.92,13.13,15.66,16.74]) {
    put(metal,box(0.16,1.4,0.18,-2.27,x,3.06), ring(0.465,0.08).rotateZ(Math.PI/2).translate(x,-1.59,3.47));
    put(amber,ring(0.548,0.026).rotateZ(Math.PI/2).translate(x,-1.59,3.47));
  }
  for (const z of [0.45,1.86]) {
    put(dark,ring(0.447,0.06).rotateX(Math.PI/2).translate(5.85,0.7,z));
    put(metal,box(0.25,0.32,0.26,0,5.85,z));
    put(dark,box(0.78,0.08,0.68,0.05,5.85,z));
  }
  put('#354657',box(12.6,0.04,1.36,0,12.2,2.26));
  for (let j=0;j<12;j++) put(cream,box(0.5,0.015,0.04,0.04,6.5+j,2.26));
  for(const x of houses) {
    for(const z of [0,-4]) {
      put(cream,box(2.6,1.95,2.5,0,x,z),gable(2.6,2.5,0.76,1.95).translate(x,0,z));
      for(const k of [-1,1]) put('#bd5d37',new BoxGeometry(2.98,0.13,1.67)
        .rotateX(k*0.547).translate(x,2.35,z+k*0.69));
      put(dark,box(0.53,1.02,0.04,0,x,z+1.26),box(2.84,0.08,0.55,1.01,x,z+1.32));
      for(const dx of [-0.78,0,0.78]) for (const y of [0.26,1.25]) {
        if(dx===0 && y<1) continue;
        put(dark,box(0.54,0.57,0.04,y,x+dx,z+1.26));
        put(bright,box(0.45,0.48,0.055,y+0.04,x+dx,z+1.26));
        put(dark,box(0.035,0.51,0.02,y+0.04,x+dx,z+1.29));
      }
      put('#9badae',box(0.78,0.06,0.29,0.005,x,z+1.4));
      for (let j=0;j<16;j++) put('#ce7449',box(0.025,0.04,1.64).rotateX(0.547)
        .translate(x-1.4+j*0.186,2.4,z+0.743));
      for (const dx of [-1.26,1.26]) put(metal,box(0.06,0.99,0.06,0.04,x+dx,z+1.48));
      tree(x-1.74,z+0.4,1.7);
    }
    put(metal,ring(0.2,0.046).translate(x,-0.84,3.47));
    put(amber,ring(0.232,0.027).translate(x,-0.84,3.47));
  }
  return [...pieces.entries()].map(([paint, parts])=>({paint, geometry:merge(parts)}));
};

// u follows physical distance along each tube. Bands ride inside the sleeve independently
// of the camera. The two bores never meet, and each ends inside its own treatment vessel.
const Flow: React.FC<{t:number; points:V3[]; r:number; paint:string}> = ({t,points,r,paint}) => {
  const geo = useMemo(()=>({sleeve:channel(points,r),bore:channel(points,r*0.78),
    length:new CatmullRomCurve3(points.map(p=>new Vector3(...p))).getLength()}),[points,r]);
  const uniforms = useMemo(()=>({clock:{value:0}, water:{value:new Color(paint)},len:{value:geo.length}}),[geo,paint]);
  uniforms.clock.value=t;
  return <>
    <mesh geometry={geo.sleeve}>
      <meshPhongMaterial color="#95c4d7" transparent opacity={0.19} shininess={85} depthWrite={false} />
    </mesh>
    <mesh geometry={geo.bore}>
      <shaderMaterial uniforms={uniforms} toneMapped={false}
        vertexShader={`#include <common>
          varying vec2 st;
          varying vec3 n;
          void main(){
            n=normalMatrix * normal;
            st=uv;
            gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.);
          }`}
        fragmentShader={`#include <common>
          uniform vec3 water;
          uniform float clock, len;
          varying vec2 st;
          varying vec3 n;
          void main(){
            float d=st.x*len-clock*1.8;
            float pulse=pow(0.5 + 0.5*cos(d*PI2/1.85), 6.);
            float edge=abs(normalize(n).z);
            vec3 base=water * (0.16 + 0.67*edge);
            gl_FragColor=vec4(mix(base,vec3(1.),pulse*0.7 + 0.23*pow(1.-edge,2.)),1.);
            #include <colorspace_fragment>
          }`}/>
    </mesh>
  </>;
};
const inlet: V3[] = [[-10.9,-0.82,0],[-10.9,0.45,0],[-10.5,0.78,0],[-8.4,0.78,0],[-4.6,0.78,0]];
const outlet: V3[] = [[4.45,0.7,0],[5.35,0.7,0],[5.85,0.7,0.56],[5.85,0.7,1.3],[5.85,0.7,2.85],[5.85,0.16,3.47],
  [5.85,-1.1,3.47],[6.36,-1.59,3.47],[7.05,-1.59,3.47],[10,-1.59,3.47],[14,-1.59,3.47],[16.9,-1.59,3.47],[17.52,-1.59,3.47],[18.1,-1.59,2.68]];
const feeds: V3[][] = houses.map(x=>[[x,-1.59,3.47],[x,-0.8,3.47],[x,-0.53,3.28],[x,-0.53,2.81]]);

const surfaces = () => {
  // Keep the ripples between the banks of the model river.
  const center: V3[] = Array.from({length:23},(_,i)=>[bank(i*0.5-8),-0.46,i*0.5-8]);
  const river = plan([...center.map(([x,,z])=>[x-2.54,z] as [number,number]),
    ...center.reverse().map(([x,,z])=>[x+2.54,z] as [number,number])],0.05,-0.51);
  return [river, ...basins.map(x=>cyl(2.085,0.08,1.18,x,0,64))];
};
const Water:React.FC<{t:number}>=({t})=>{
  const disks = useMemo(surfaces,[]);
  const uniforms = useMemo(()=>['#188596','#b97f43','#00b6c4'].map((c,i)=>({
    paint:{value:new Color(c)}, clock:{value:0}, index:{value:i}, centreX:{value:basins[i-1]??0},
  })),[]);
  uniforms.forEach(u => u.clock.value=t);
  return <>{disks.map((d,i)=><mesh key={i} geometry={d}>
    <shaderMaterial uniforms={uniforms[i]} toneMapped={false}
      vertexShader={`#include <common>
        varying vec2 xz;
        void main(){
          xz=position.xz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`}
      fragmentShader={`#include <common>
        varying vec2 xz;
        uniform float clock, index, centreX;
        uniform vec3 paint;
        void main(){
          vec2 p=xz-vec2(centreX,0.);
          float r=length(p);
          float m=index<0.5 ? p.y-0.8*clock : r-0.22*clock;
          float w=sin(17.2*m + 1.8*sin(4.3*p.x + 0.8*clock) + 0.8*cos(5.*p.y+clock));
          float v=sin(27.*m + 2.1*cos(p.x*8.1-clock*0.8));
          float caustic=smoothstep(1.6,2.,w+v);
          float shade=index<0.5 ? 0.7 + 0.28*cos((p.x+11.9)*0.7) : 0.94-smoothstep(1.6,2.23,r)*0.58;
          gl_FragColor=vec4(shade*(paint*(0.86+w*0.11+0.12*v) + vec3(0.36)*caustic),1.);
          #include <colorspace_fragment>
        }`}/>
  </mesh>)}</>;
};
const Scene:React.FC<{t:number}>=({t})=>{
  const parts=useMemo(works,[]);
  return <>
    <Rig pose={poseAt(t,shots)}/>
    <color attach="background" args={['#07121a']}/>
    <fog attach="fog" args={['#07121a',16,33]}/>
    <hemisphereLight args={['#c8e7ff','#8296ad',1.15]}/>
    <directionalLight position={[-6,9,4]} intensity={2.15} color="#ffedce"/>
    <directionalLight position={[6,3,-4]} intensity={1.6} color="#8acffb"/>
    {parts.map(({paint,geometry})=><mesh key={paint} geometry={geometry}>
      {paint===bright||paint===cyan ? <meshBasicMaterial color={paint}/> : <meshPhongMaterial color={paint} shininess={20}/>}
    </mesh>)}
    <Water t={t}/>
    <Flow t={t} points={inlet} paint="#ffad43" r={0.34}/>
    <Flow t={t} points={outlet} paint="#00e7ff" r={0.44}/>
    {feeds.map((points,i)=><Flow key={i} t={t} points={points} r={0.19} paint="#00e7ff"/>)}
    <Pool pos={[-8.4,-0.454,0]} size={[5.5,5]} opacity={0.7}/>
    {basins.map((x,i)=><React.Fragment key={x}>
      <Pool pos={[x,0.014,0]} size={[7,7]} opacity={0.93}/>
      <Halo pos={[x,2.38,0]} size={1.45} opacity={0.52} color={i===0 ? amber : cyan}/>
    </React.Fragment>)}
    <Pool pos={[0,0.014,-4.1]} size={[15.8,6.6]} opacity={0.9}/>
    {houses.map(x=><React.Fragment key={x}>
      <Pool pos={[x,0.01,0]} size={[5.5,4.6]} opacity={0.8}/>
      <Halo pos={[x,1.51,1.31]} size={1.75} color={bright} opacity={0.35}/>
      <Halo pos={[x,-1.55,3.94]} size={2.45} color="#00eaff" opacity={0.45}/>
    </React.Fragment>)}
  </>;
};

export const Plant: React.FC<{t:number}>=({t})=>{
  assertPhysics('airperak waterworks',bodies,[0,13]);
  assertCamera('airperak waterworks',shots,bodies,[0,13]);
  return <ThreeCanvas width={1080} height={900} dpr={1} camera={{near:0.1,far:80}}
    style={{position:'absolute',left:0,top:0}}>
    <Scene t={t}/>
  </ThreeCanvas>;
};
