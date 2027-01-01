import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {CAMERA, prog} from '../../../lib/motion';
import {amber,asset,blue,bold,Note,Page,reveal} from './Layout';
import geo from './geography.json';

type Kind = 'muda'|'perak'|'districts';
const scenes = {
  muda: ['SUMBER UTAMA','PBA Holdings, 12 Nov 2026'],
  perak: ['PERAK','Penyata Rasmi Dewan Rakyat, 17 Nov 2026'],
  districts: ['PULAU PINANG','PBAPP, 24 Nov 2026'],
};
const mapCredit = 'Esri, Maxar, Earthstar Geographics, © penyumbang OpenStreetMap';
const patch = geo.width*(geo.mudaBox[2]-geo.mudaBox[0])/(geo.box[2]-geo.box[0]);
const left = geo.width*(geo.mudaBox[0]-geo.box[0])/(geo.box[2]-geo.box[0]);
const top = geo.height*(geo.box[3]-geo.mudaBox[3])/(geo.box[3]-geo.box[1]);

export const Maps: React.FC<{t:number; kind:Kind}>=({t,kind})=>{
  const muda = kind==='muda';
  const perak = kind==='perak';
  const k = prog(t,0,muda?3.7:2.7,CAMERA);
  const z = muda ? .61*Math.pow(5.3,k) : perak ? .6+.15*k : .54+.36*k;
  const [cx,cy] = muda ? geo.pins.muda : perak ? [2505,2375] : [1390,1630];
  const dx=540-cx*z;
  const dy=780-cy*z;
  const mark = (p:number[],title:string,start:number,offset:number,color:string,above=true) => {
    const x=dx+p[0]*z,y=dy+p[1]*z;
    const width=title.length>16?405:326;
    const place=Math.max(86,Math.min(932-width,x+offset-width/2));
    return <div key={title} style={{position:'absolute',inset:0,...reveal(t-start)}}>
      <svg width={1080} height={1920} style={{position:'absolute'}}>
        <path d={`M${x} ${y} l0 ${above?-58:58} L${place+width/2} ${y+(above?-101:101)}`} stroke={color} strokeWidth={3} fill="none"/>
        <circle cx={x} cy={y} r={22+3*Math.sin(3*t)} fill="#05141ca0" stroke={color} strokeWidth={3}/>
        <circle cx={x} cy={y} r={9} fill={color}/>
      </svg>
      <div style={{position:'absolute',top:y+(above?-158:99),left:place,width,textAlign:'center',padding:'10px 0',color:'#04121b',background:color,boxShadow:'0 6px 28px #0008',...bold,fontSize:37,letterSpacing:-.6}}>{title}</div>
    </div>;
  };
  return <Page section={scenes[kind][0]} source={scenes[kind][1]}>
    <AbsoluteFill style={{overflow:'hidden',maskImage:'linear-gradient(transparent 120px,black 425px,black 980px,transparent 1360px)'}}>
      <div style={{position:'absolute',width:geo.width,height:geo.height,transformOrigin:'top left',transform:`translate(${dx}px,${dy}px) scale(${z})`}}>
        <Img src={asset('north.jpg')} style={{position:'absolute',width:'100%',filter:'brightness(.79)'}}/>
        {muda && <Img src={asset('muda.jpg')} style={{position:'absolute',left,top,width:patch,opacity:prog(t,.4,1.55),filter:'brightness(.82)'}}/>}
        <svg width={geo.width} height={geo.height} style={{position:'absolute',inset:0}}>
          {muda ? <>
            <path d={geo.river} fill="none" stroke={blue} strokeWidth={6/z} opacity={1-prog(t,2.8,3.2)}/>
            <path transform={`translate(${left} ${top}) scale(${patch/geo.mudaWidth})`} d={geo.mudaRiver} fill="none" stroke={blue} strokeWidth={8*geo.mudaWidth/patch/z} opacity={.86*prog(t,1.25,1.95)}/>
          </> : perak ? <>
            <path d={geo.perakRiver} stroke={blue} strokeWidth={9/z} fill="none" opacity={.86}/>
            <path d={geo.reservoir} fill={amber} stroke={amber} strokeWidth={2} opacity={.8*prog(t,1.5,2)}/>
          </> : (['Tengah','Selatan'] as const).map((key,i)=>
            <path key={key} d={geo.districts[key]} fill={i?amber:blue} fillOpacity={.44} stroke={i?amber:blue} strokeWidth={4/z} opacity={prog(t,.18+i*2,.7+i*2)}/>)}
        </svg>
      </div>
    </AbsoluteFill>
    {!muda && <Img src={staticFile(perak?'shared/assets/emblem_perak_pd.png':'shared/assets/emblem_pulau_pinang_pd.png')} style={{position:'absolute',left:96,top:336,height:118,width:124,objectFit:'contain',filter:'drop-shadow(0 3px 8px #000)'}}/>}
    {muda ? mark(geo.pins.muda,'Sungai Muda',.1,0,blue) : perak ? <>
      {mark(geo.pins.perak,'Sungai Perak',0,-32,blue)}
      {mark(geo.pins.merah,'Empangan Bukit Merah',1.6,0,amber,false)}
    </> : <>
      {mark(geo.districtCenters.Tengah,'Seberang Perai Tengah',.3,88,blue)}
      {mark(geo.districtCenters.Selatan,'Seberang Perai Selatan',2.2,-82,amber,false)}
    </>}
    <Note t={t} top={perak||muda?1160:1200} size={58}>{muda ? (t<4 ? 'Sungai Muda ialah sumber utama air mentah Pulau Pinang.' :
      <span style={{display:'block',...reveal(t-4)}}>Bekalan dari Perak dijangka mengurangkan kebergantungan itu.</span>) :
      perak ? 'Air mentah dari Sungai Perak akan disalurkan ke Empangan Bukit Merah untuk kegunaan di utara Perak.' :
      'PBAPP merancang untuk menambah bekalan air di dua daerah ini.'}</Note>
    <div style={{position:'absolute',left:100,top:1565,width:819,fontSize:23,color:'#bcc7ce'}}>{mapCredit}{!perak&&!muda?', geoBoundaries':''}</div>
  </Page>;
};
