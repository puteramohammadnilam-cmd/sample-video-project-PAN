// PAKSI FOKUS, 12 Dis 2026. Keep the approved map opening from the first cut.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS} from '../../lib/theme';
import {FollowPill} from '../../components/silent/Follow';
import {kitSound, sfxFile, KitJob} from '../../lib/sfxKit';
import {airperak, FokusAirPerak} from './stories_airperak';
import {Maps} from './airperakv2/Maps';
import {Demand, Evidence} from './airperakv2/Evidence';
import {Plant} from './airperakv2/Plant';
import {amber, asset, blue, bold, label, Note, Page, reveal} from './airperakv2/Layout';

const frames=(t:number)=>Math.round(t*FPS);
const Speech: React.FC<{t:number;last?:boolean}>=({t,last})=>
  <Page section="12 DIS 2026" source="Berita RTM dan Pejabat Perdana Menteri, 12 Dis 2026">
    <div style={{position:'absolute',top:346,left:100,...label,color:amber}}>GOMBAK, SELANGOR</div>
    <div style={{position:'absolute',top:398,left:100,...bold,fontSize:65}}>Anwar Ibrahim</div>
    <div style={{position:'absolute',top:484,left:100,fontSize:39}}>Perdana Menteri</div>
    <OffthreadVideo src={asset('pm.mp4')} trimBefore={frames(last ? 14.05 : 0)}
      volume={last ? f => (f < frames(.24) ? 0 : 1) : 1}
      style={{position:'absolute',top:575,left:36,width:1008,borderTop:'5px solid #ffb000'}}/>
    <Note t={t} size={57}>{last ? <>Anwar tidak menyebut <span style={{color:amber}}>tarikh baharu</span> dalam ucapannya.</> :
      <>Mengapa Pulau Pinang memerlukan <span style={{color:blue}}>air dari Perak?</span></>}</Note>
  </Page>;

const Treatment:React.FC<{t:number}>=({t})=>{
  const i=t<4?0:t<8?1:2;
  return <Page section="BEKALAN AIR" source="PBA Holdings, 12 Nov 2026, halaman 3 dan 4" art>
    <div style={{position:'absolute',top:305,width:1080,height:900,maskImage:'linear-gradient(transparent,black 12%,black 91%,transparent)'}}>
      <Plant t={t}/>
    </div>
    <div style={{position:'absolute',top:362,left:100,background:'#06131af0',padding:'14px 23px',...label,color:i===2?blue:amber}}>
      {['AIR MENTAH','LOJI RAWATAN AIR','AIR TERAWAT'][i]}
    </div>
    <Note t={t-i*4} size={59} top={1210}>{[
      'Bagi Pulau Pinang, air sungai itu perlu dirawat dahulu.',
      'Perak merancang untuk membina loji khas bagi projek ini.',
      'Pulau Pinang bercadang membeli 300 hingga 500 juta liter air terawat sehari.',
    ][i]}</Note>
  </Page>;
};

const Closing:React.FC<{t:number}>=({t})=>
  <Page section="SUNGAI PERAK" source="PBA Holdings, 12 Nov 2026. Pejabat Perdana Menteri, 12 Dis 2026.">
    <AbsoluteFill style={{overflow:'hidden',maskImage:'linear-gradient(transparent 180px,black 480px,black 850px,transparent 1240px)'}}>
      <Img src={asset('north.jpg')} style={{position:'absolute',width:1664,left:-198-5*t,top:-190,filter:'brightness(.62)'}}/>
    </AbsoluteFill>
    <div style={{position:'absolute',top:545,left:100,background:'#061417ed',padding:'34px 40px',borderLeft:'8px solid #ffb000',...reveal(t)}}>
      <div style={{...label,color:blue}}>SASARAN MULA MEMBELI AIR</div>
      <div style={{...bold,fontSize:92,marginTop:12}}>31 Mac 2032</div>
    </div>
    <Note t={t-.7} top={970} size={75}><span style={{color:amber}}>Bilakah</span> kerajaan patut<br/>mengumumkan<br/>jadual terkini?</Note>
    <div style={{position:'absolute',top:1398,left:100}}><FollowPill t={t-2} dur={4.7} floor/></div>
  </Page>;

const chapters: [number,React.FC<{t:number}>][]=[
  [6.3,Speech],
  [11.3,({t})=><Maps t={t} kind="muda"/>],
  [19.3,Demand],
  [30.3,({t})=><Maps t={t} kind="perak"/>],
  [37.3,Treatment],
  [50.3,({t})=><Maps t={t} kind="districts"/>],
  [57.3,Evidence],
  [66.3,({t})=><Speech t={t} last/>],
  [73.4,Closing],
];
const duration=80.4;
const cues:[number,KitJob,number][]=[
  [11.3,'dive',.21],[14.9,'pin',.22],[19.3,'cut',.26],[21.8,'tick',.28],[24.9,'tick',.28],[25.1,'pin',.17],
  [30.3,'dive',.17],[31.9,'pin',.25],[37.3,'cut',.24],[41.3,'tick',.24],[45.3,'pin',.2],
  [50.3,'dive',.2],[50.8,'pin',.2],[52.6,'pin',.2],[57.3,'cut',.28],[60.2,'tick',.29],[73.4,'hit',.2],[74.1,'type',.16],
];
const Chapter:React.FC<{Scene:React.FC<{t:number}>}>=({Scene})=><Scene t={useCurrentFrame()/FPS}/>;
const Film:React.FC<{noMusic?:boolean}>=()=>(
  <AbsoluteFill style={{background:'#07121a'}}>
    <Sequence durationInFrames={frames(chapters[0][0])}><FokusAirPerak noMusic/></Sequence>
    {chapters.map(([at,Scene],i)=><Sequence key={at} from={frames(at)} durationInFrames={frames(chapters[i+1]?.[0]??duration)-frames(at)}>
      <Chapter Scene={Scene}/>
    </Sequence>)}
    {cues.map(([time,sound,volume])=><Sequence key={time} from={frames(time)}>
      <Audio src={staticFile(sfxFile(kitSound(sound,airperak.kit!),''))} volume={volume}/>
    </Sequence>)}
  </AbsoluteFill>
);
export const FokusAirPerakV2=Object.assign(Film,{dur:duration});
