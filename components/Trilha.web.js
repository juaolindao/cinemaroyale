import React, {useRef,useState,useEffect} from 'react';
import jazz from '../assets/audio/jazz.mp3';
export default function Trilha(){
 const audio=useRef(null); const [playing,setPlaying]=useState(false); const [volume,setVolume]=useState(25); const [error,setError]=useState('');
 useEffect(()=>{if(audio.current) audio.current.volume=volume/100;},[volume]);
 async function toggle(){try{setError('');if(audio.current.paused) await audio.current.play();else audio.current.pause();}catch(e){setError('Não foi possível tocar a trilha. Tente novamente.');}}
 return <section style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'center',gap:16,padding:'14px 22px',margin:'16px 12px',border:'1px solid #80663c',borderRadius:10,background:'#17130e',color:'#e5c58a',fontFamily:'Georgia,serif'}}>
 <audio ref={audio} src={jazz} loop preload="metadata" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setError('Áudio indisponível.')}/>
 <span>♫ Jazz Royale · Trilha sonora</span><button onClick={toggle} style={{background:'#d4af67',color:'#17130e',border:0,borderRadius:5,padding:'9px 14px',cursor:'pointer'}}>{playing?'❚❚ Pausar':'▶ Ativar música'}</button>
 <label>Volume <input aria-label="Volume da música" type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))} style={{accentColor:'#d4af67',verticalAlign:'middle',width:100}}/> {volume}%</label>{error&&<span role="alert">{error}</span>}
 </section>;
}
