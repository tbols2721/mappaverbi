import { useState,useEffect,useRef } from 'react'
import { Volume2,Square } from 'lucide-react'
import { prayers,rosaryGuide } from './prayers.js'
import { Source } from './ui.jsx'

export function BeadMap({current=0}){
  const dot=(n,x,y,large=false)=><g key={n}>
    {n===current&&<circle cx={x} cy={y} r="8.3" fill="var(--gold)" opacity=".3"/>}
    <circle cx={x} cy={y} r={n===current?5.4:large?4.5:2.8} fill={n===current?'var(--gold)':n<current?'var(--accent)':'var(--paper)'}
      stroke={n===current?'var(--gold)':'var(--accent)'} strokeWidth="1.4"/></g>
  return <svg className="bead-map" role="img" aria-label={current===0?'At the crucifix':current===60?'At the center medal':'Physical bead '+current+' of 59'} viewBox="0 0 200 296">
    <circle cx="100" cy="97" r="87" stroke="var(--muted)" fill="none"/>
    <path d="M100 184V270" stroke="var(--muted)"/>
    {Array.from({length:54},(_,i)=>{
      const a=(i+1)*Math.PI*2/55
      return dot(6+i,100-87*Math.sin(a),97+87*Math.cos(a),(i+1)%11===0)
    })}
    {[1,2,3,4,5].map(n=>dot(n,100,260-n*12,n===1||n===5))}
    <path d="m100 176 7 8-7 8-7-8Z" stroke="var(--accent)" fill={current===60?'var(--gold)':'var(--paper)'}/>
    <path d="m100 261v26m-10-17h20" fill="none" strokeWidth="5" strokeLinecap="round" stroke={current===0?'var(--gold)':'var(--accent)'}/>
    {current===0&&<circle cx="100" cy="274" r="18" fill="none" stroke="var(--gold)" strokeWidth="1.5"/>}
    <text x="100" y="95" textAnchor="middle" fontSize="13" fill="var(--ink)">{current===0?'Crucifix':current===60?'Medal':'Bead '+current}</text>
    <text x="100" y="112" textAnchor="middle" fontSize="10" fill="var(--muted)">Five decades</text>
  </svg>
}
export function HowTo({latin}){
  return <details className="how-to">
    <summary>How to pray the Rosary</summary>
    <div className="rosary-intro"><BeadMap/>
      <p>A mystery is an event to contemplate. A decade is ten Hail Marys. Choose one group of five mysteries. If you have no beads, follow the highlighted bead on the screen.</p>
    </div>
    <ol>
      <li><strong>At the crucifix</strong> make the Sign of the Cross and pray the Apostles’ Creed.</li>
      <li>Say one Our Father on the first large bead, one Hail Mary on each of the next three small beads and one Glory Be after them.</li>
      <li><strong>At the next large bead</strong> announce the first mystery, pause and say one Our Father.</li>
      <li>Go around the loop. Pray one Hail Mary on each of the ten small beads as you think about the mystery. Say one Glory Be, then the optional Fatima prayer.</li>
      <li>At the next large bead, announce the next mystery. Repeat until you finish five decades.</li>
      <li><strong>At the center medal</strong> say the Hail, Holy Queen, the responses and the closing prayer. Make the Sign of the Cross.</li>
    </ol>
    <small>Usual schedule · Joyful on Monday and Saturday, Sorrowful on Tuesday and Friday, Glorious on Wednesday and Sunday, Luminous on Thursday.</small>
    <h4>Words of the prayers</h4>
    {Object.entries(prayers).map(([k,[name,en,la]])=><details key={k}><summary>{name}</summary><p className="quote" lang={latin?'la':'en'}>{latin?la:en}</p></details>)}
    <div className="sources"><Source href="https://www.usccb.org/how-to-pray-the-rosary">USCCB · Prayer order</Source>
      <Source href="https://www.newadvent.org/cathen/13785a.htm">Sign of the Cross</Source></div>
  </details>
}

export function Guidance({at,i,latin,words}){
  const [,help]=rosaryGuide(at,i)
  const [on,playing]=useState(false),[notice,message]=useState('')
  const voice=useRef(null)
  function stop(){
    if(voice.current){voice.current=null;window.speechSynthesis?.cancel()}
    playing(false)
  }
  useEffect(()=>()=>{if(voice.current){voice.current=null;window.speechSynthesis?.cancel()}},[])
  function listen(){
    if(on)return stop()
    const synth=window.speechSynthesis, lang=latin?'la':'en'
    if(!synth||!window.SpeechSynthesisUtterance){message('This browser cannot read aloud. You can still read the text here.');return}
    const voices=synth.getVoices()
    const installed=voices.find(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===lang)
    if(!installed&&(voices.length||latin)){message('Install a local '+(latin?'Latin':'English')+' voice to hear this step.');return}
    const u=new SpeechSynthesisUtterance(words)
    if(installed)u.voice=installed
    u.lang=installed?.lang||'en-US';u.rate=.85
    u.onend=()=>{if(voice.current===u){voice.current=null;playing(false)}}
    u.onerror=()=>{if(voice.current===u){message('Could not play this voice. You can still read the text here.');playing(false);voice.current=null}}
    message('');voice.current=u;playing(true);synth.speak(u)
  }
  return <div className="rosary-intro"><div>
    <p>{help}</p>
    <button className="pill" onClick={listen}>{on?<Square/>:<Volume2/>}{on?'Stop':at.key==='meditation'?'Hear the verse':'Hear the prayer'}</button>
    {notice&&<small role="status">{notice}</small>}
  </div></div>
}
