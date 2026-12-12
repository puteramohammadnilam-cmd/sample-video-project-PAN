import React from 'react';
import {Img} from 'remotion';
import {CAMERA, prog} from '../../../lib/motion';
import {amber,asset,blue,bold,label,Note,Page,reveal} from './Layout';
import {Tanks} from './Tanks';

export const Demand: React.FC<{t:number}> = ({t}) =>
  <Page section="PULAU PINANG" source="PBAPP, 24 Nov 2026" art>
    <div style={{position:'absolute',top:340,width:'100%',textAlign:'center',...bold,fontSize:60}}>Penggunaan air sehari</div>
    <div style={{position:'absolute',top:427,width:'100%',textAlign:'center',...label,color:blue}}>JUTA LITER</div>
    <div style={{position:'absolute',top:476}}><Tanks t={t}/></div>
    {['2025','UNJURAN 2032'].map((s,j)=>
      <div key={s} style={{position:'absolute',left:320+j*440-158,width:316,top:713,textAlign:'center',textShadow:'0 4px 14px #001526',...reveal(t-.25-j*3.2)}}>
        <div style={{...label,background:j?amber:blue,color:'#051017',padding:'6px 14px',display:'inline-block',textShadow:'none'}}>{s}</div>
        <div style={{...bold,fontSize:100,marginTop:8,...reveal(t-2.42-j*3.08)}}>{j?'1,100':'865'}</div>
      </div>)}
    <Note t={t-5.7} top={1260} size={56}>Unjuran ini menunjukkan peningkatan harian sebanyak <span style={{color:amber}}>235 juta liter.</span></Note>
    <div style={{position:'absolute',top:1573,left:100,...label,fontSize:22,...reveal(t-5.7)}}>DIKIRA PAKSI</div>
  </Page>;

// Page coordinates are points measured with pdftotext -bbox. The complete
// date and its row heading stay in the aperture throughout the push-in.
export const Evidence:React.FC<{t:number}>=({t})=>{
  const k=prog(t,.4,3,CAMERA);
  const z=1.51+1.44*k+.05*prog(t,3,9,CAMERA);
  const x=297.72-62*k;
  const y=422+6*k;
  return <Page section="12 NOV 2026" source="PBA Holdings, 12 Nov 2026, halaman 3">
    <div style={{position:'absolute',left:100,top:350,...label,color:amber}}>CADANGAN PEMBELIAN AIR TERAWAT</div>
    <div style={{position:'absolute',left:100,top:407,width:820,...bold,fontSize:73}}>Bilakah pembelian ini dijangka bermula?</div>
    <div style={{position:'absolute',left:66,top:655,width:948,height:428,overflow:'hidden',background:'#fff',boxShadow:'0 20px 55px #0009'}}>
      <div style={{position:'absolute',transformOrigin:'0 0',transform:`translate(${474-x*z}px,${214-y*z}px) scale(${z})`}}>
        <Img src={asset('pba.png')} style={{width:595.44,height:841.68,display:'block'}}/>
        <div style={{position:'absolute',left:96,top:421,width:280*prog(t,2.45,3.32),height:14,background:'#ffc02d99',mixBlendMode:'multiply'}}/>
      </div>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(#fff, transparent 43%, transparent 57%, #fff)'}}/>
      <div style={{position:'absolute',inset:0,opacity:prog(t,2.05,2.65),background:'linear-gradient(#fff 39%, transparent 45%, transparent 55%, #fff 61%)'}}/>
    </div>
    <Note t={t-3.35} top={1158} size={55}>
      PBA Holdings menyasarkan pembelian bermula pada
      <div style={{...bold,fontSize:105,color:amber,marginTop:20}}>31 Mac 2032.</div>
    </Note>
  </Page>;
};
