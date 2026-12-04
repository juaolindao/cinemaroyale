import React from 'react';
import Letreiro from './components/Letreiro';
import Trilha from './components/Trilha';
import Catalogo from './components/Catalogo';
const css = `
html,body,#root{margin:0;min-height:100%;background:#0b0908}
html,body{height:100%;overflow:hidden}
#root{height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.royale-hall{position:relative;isolation:isolate;flex:1;min-height:0;width:100%;overflow-x:hidden;overflow-y:auto;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;background:radial-gradient(ellipse at 50% 20%,#4a332044,transparent 58%),radial-gradient(ellipse at 0% 55%,#65402144,transparent 32%),radial-gradient(ellipse at 100% 55%,#65402144,transparent 32%),linear-gradient(180deg,#100d0b,#211811 55%,#090807);padding-bottom:35px}
.royale-hall > :not(.royale-ornament){flex-shrink:0}
.royale-hall:before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 79px,#d9ad6510 79px 80px),repeating-linear-gradient(135deg,transparent 0 3px,#ffffff04 3px 4px);}
.royale-ornament{position:absolute;top:0;bottom:0;width:48px;z-index:-1;pointer-events:none;border-inline:1px solid #ad854e55;background:repeating-linear-gradient(45deg,transparent 0 16px,#bd96552b 16px 17px,transparent 17px 32px),repeating-linear-gradient(-45deg,transparent 0 16px,#bd96552b 16px 17px,transparent 17px 32px);}
.royale-ornament.left{left:14px}.royale-ornament.right{right:14px}
.royale-hall .cr-stage{background:radial-gradient(ellipse at center,#38291b,transparent 74%);border-bottom:1px solid #b38a484d}
.royale-rule{display:flex;align-items:center;justify-content:center;gap:15px;width:min(75%,850px);color:#c6a66b;margin:18px 0 0;font-size:18px}.royale-rule:before,.royale-rule:after{content:'';height:1px;flex:1;background:linear-gradient(90deg,transparent,#b28a4d,transparent)}
.royale-hall .royale-catalog{padding-inline:clamp(28px,7vw,85px)}
.royale-hall .royale-film{box-shadow:0 12px 35px #0007}
.royale-footer{font:11px Georgia,serif;letter-spacing:4px;color:#bba174;text-align:center;padding:22px 16px}
@media(max-width:760px){.royale-ornament{width:10px}.royale-ornament.left{left:4px}.royale-ornament.right{right:4px}.royale-hall .royale-catalog{padding-inline:24px}}
`;
export default function App(){return <main className="royale-hall"><style>{css}</style><div aria-hidden="true" className="royale-ornament left"/><div aria-hidden="true" className="royale-ornament right"/><Letreiro/><Trilha/><div className="royale-rule" aria-hidden="true">◆</div><Catalogo/><div className="royale-rule" aria-hidden="true">◆</div><footer className="royale-footer">CINEMA ROYALE · THE MOVIE CLUB</footer></main>}
