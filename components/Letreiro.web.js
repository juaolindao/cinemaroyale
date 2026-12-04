import React from 'react';
const css = `
.cr-stage{width:100%;max-width:1500px;background:radial-gradient(ellipse at center,#38291b,#080808 72%);border-bottom:1px solid #594322;}
.cr-stage svg{display:block;width:100%;height:auto}
.cr-reel{transform-box:fill-box;transform-origin:center;animation:cr-spin 12s linear infinite}
.cr-beam{animation:cr-light 5s ease-in-out infinite alternate}
.cr-bulb{animation:cr-light 3s ease-in-out infinite alternate}
@keyframes cr-spin{to{transform:rotate(360deg)}}
@keyframes cr-light{from{opacity:.65}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.cr-reel,.cr-beam,.cr-bulb{animation:none}}
`;
function Reel({x,y}) {
 return <g transform={`translate(${x} ${y})`}><g className="cr-reel">
 <circle r="32" fill="#514b40" stroke="#c3a675" strokeWidth="3"/>
 <circle r="27" fill="none" stroke="#80745f"/>
 {[0,60,120,180,240,300].map(a=><circle key={a} cx={19*Math.cos(a*Math.PI/180)} cy={19*Math.sin(a*Math.PI/180)} r="7" fill="#141310"/>)}
 <circle r="6" fill="#d8bb80"/></g></g>;
}
function Camera({right=false}) {
 return <g transform={right?'translate(1200 0) scale(-1 1)':'translate(0 0)'}>
 <path d="M100 218 L48 322 M100 218 L152 322 M100 218 V322" stroke="#9d855e" strokeWidth="7" strokeLinecap="round"/>
 <rect x="43" y="130" width="115" height="88" rx="9" fill="url(#metal)" stroke="#b69b68" strokeWidth="2"/>
 <rect x="55" y="143" width="83" height="58" rx="5" fill="#191817" stroke="#736344"/>
 <path d="M158 151 L195 137 V205 L158 190Z" fill="url(#metal)" stroke="#c6a76b" strokeWidth="2"/>
 <rect x="191" y="137" width="9" height="68" rx="3" fill="#ffe9ae"/>
 <Reel x={72} y={98}/><Reel x={138} y={98}/>
 <circle cx="67" cy="155" r="4" fill="#c9a65d"/><circle cx="126" cy="189" r="4" fill="#c9a65d"/>
 <path d="M65 170 H128 M65 177 H128" stroke="#5e5544"/>
 </g>;
}
export default function Letreiro(){
 return <header className="cr-stage"><style>{css}</style>
 <svg viewBox="0 0 1200 360" role="img" aria-label="Cinema Royale, letreiro dourado iluminado por duas câmeras antigas">
 <defs>
 <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff4c8"/><stop offset=".45" stopColor="#d8b465"/><stop offset=".72" stopColor="#967039"/><stop offset="1" stopColor="#f8d991"/></linearGradient>
 <linearGradient id="metal" x2="0" y2="1"><stop stopColor="#655c4d"/><stop offset="1" stopColor="#201e1b"/></linearGradient>
 <linearGradient id="beam"><stop stopColor="#ffe6a0" stopOpacity=".75"/><stop offset="1" stopColor="#ffe6a0" stopOpacity=".04"/></linearGradient>
 <radialGradient id="bulb"><stop stopColor="#fff"/><stop offset=".45" stopColor="#fff0b2"/><stop offset="1" stopColor="#b27c30"/></radialGradient>
 <filter id="glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>
 <rect x="220" y="65" width="760" height="225" rx="18" fill="#17130e" stroke="url(#gold)" strokeWidth="5"/>
 <rect x="236" y="81" width="728" height="193" rx="10" fill="none" stroke="#8e6c38"/>
 <g className="cr-beam"><path d="M200 137 L650 78 L650 270 L200 205Z" fill="url(#beam)"/><path d="M200 137 L650 78 L650 270 L200 205Z" fill="url(#beam)" transform="translate(1200 0) scale(-1 1)"/></g>
 <g className="cr-bulb" fill="url(#bulb)" filter="url(#glow)">
 {Array.from({length:30},(_,i)=><g key={i}><circle cx={239+i*24.9} cy="65" r="4.5"/><circle cx={239+i*24.9} cy="290" r="4.5"/></g>)}
 {Array.from({length:8},(_,i)=><g key={i}><circle cx="220" cy={90+i*25} r="4.5"/><circle cx="980" cy={90+i*25} r="4.5"/></g>)}
 </g>
 <text x="600" y="126" textAnchor="middle" fill="#e2c58e" fontSize="15" letterSpacing="6" fontFamily="Georgia">★ THE MOVIE CLUB ★</text>
 <text x="600" y="201" textAnchor="middle" fill="url(#gold)" stroke="#f6d78f" strokeWidth=".5" fontSize="65" fontWeight="bold" fontFamily="Georgia, serif">CINEMA ROYALE</text>
 <text x="600" y="244" textAnchor="middle" fill="#e5cca0" fontSize="14" letterSpacing="5" fontFamily="Georgia">A MAGIA DA SÉTIMA ARTE</text>
 <Camera/><Camera right/>
 </svg></header>;
}
