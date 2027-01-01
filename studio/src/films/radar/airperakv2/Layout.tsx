import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {PaksiLockup} from '../../../components/PaksiLogo';
import {MONO, SANS} from '../../../lib/fonts';
import {ARRIVE, prog} from '../../../lib/motion';

export const amber = '#ffb000';
export const blue = '#79e9ff';
export const ink = '#f5f5ef';
export const asset = (name:string) => staticFile('radar/airperakv2/' + name);
export const label: React.CSSProperties = {fontFamily:MONO,fontSize:28,fontWeight:600,letterSpacing:1.2};
export const bold: React.CSSProperties = {fontFamily:SANS,fontWeight:800,lineHeight:1.05,letterSpacing:-1.6};
export const reveal = (t:number) => {
  const k = prog(t,0,.36,ARRIVE);
  return {opacity:k,transform:`translateY(${(1-k)*24}px)`};
};

export const Page: React.FC<React.PropsWithChildren<{section:string; source:string; art?:boolean}>> = ({section,source,art,children}) =>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 41%, #163749, #081722 56%, #03070a 86%)',color:ink,fontFamily:SANS,overflow:'hidden'}}>
    {children}
    <div style={{position:'absolute',left:98,top:234,width:884,display:'flex',alignItems:'center',gap:20}}>
      <PaksiLockup height={36} color={ink} accent={amber}/>
      <span style={{...label,color:amber}}>FOKUS</span>
      <div style={{height:2,flex:1,background:'#ffffff52'}}/>
      <span style={label}>{section}</span>
    </div>
    <div style={{position:'absolute',left:100,top:1525,width:810,...label,fontSize:23,letterSpacing:0,color:'#c4d1db',lineHeight:1.4}}>
      {art && <span style={{color:amber,marginRight:18}}>ILUSTRASI</span>}{source}
    </div>
  </AbsoluteFill>;

export const Note:React.FC<React.PropsWithChildren<{t:number;top?:number;size?:number}>>=({t,top=1195,size=62,children})=>
  <div style={{position:'absolute',left:100,width:816,top,...bold,fontSize:size,lineHeight:1.11,...reveal(t)}}>{children}</div>;
