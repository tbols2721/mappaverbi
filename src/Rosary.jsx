import { useState, useLayoutEffect, useRef } from 'react'
import { Cross, ArrowRight, ChevronLeft, Check } from 'lucide-react'
import { useApp, Sheet, Row, Toggle, Source, Choice, Refs } from './ui.jsx'
import { mysteries, prayers, suggested, sequence } from './prayers.js'

export function Rosary({resume=false}) {
  const {s,update,db}=useApp()
  const [list,show]=useState(!resume || !s.rosary)
  const [set,choose]=useState(s.rosary?.set||suggested())
  const active=s.rosary, i=active?.step||0, steps=sequence(s.fatima)
  const at=steps[i]
  const top=useRef()
  useLayoutEffect(()=>{if(top.current)top.current.parentNode.scrollTop=0},[i,list])
  function move(step,group=active.set) {
    update({rosary:{set:group,step}})
    show(false)
  }
  const language=<Choice label="Prayer language" options={{en:'English',la:'Latin'}} value={s.prayerLatin?'la':'en'} change={v=>update({prayerLatin:v==='la'})}/>
  if(list||!active) return <Sheet title="Holy Rosary">
    <div ref={top}/>
    {active&&at&&<Row active icon={Cross} title={'Resume · '+active.set+' mysteries'} sub={'Step '+(i+1)+' of '+steps.length} onClick={()=>{choose(active.set);show(false)}}/>}
    <h3>{suggested()} mysteries today</h3>
    <p className="small">Use the suggested weekday cycle or choose a set. On Sundays in Advent you may prefer Joyful, and in Lent, Sorrowful.</p>
    <Choice label="Mysteries" options={Object.fromEntries(Object.keys(mysteries).map(k=>[k,k]))} value={set} change={choose}/>
    {mysteries[set].map(([title,id],index)=><Row key={id} title={(index+1)+'. '+title} sub={db.get(id).ref} onClick={()=>move(steps.findIndex(x=>x.decade===index+1),set)}/>)}
    {language}
    <Toggle checked={s.fatima} change={fatima=>{
      let step=steps.flatMap((x,j)=>j<i?[x]:[]).filter(x=>fatima||x.key!=='fatima').length
      if(fatima&&at)step=sequence(true).findIndex(x=>x.key===at.key&&x.decade===at.decade&&x.bead===at.bead&&!(at.key==='cross'&&i>0&&x.bead===0))
      update({fatima,rosary:active?{...active,step:at?Math.max(0,step):sequence(fatima).length}:null})
    }}>Include the Fatima prayer after each decade</Toggle>
    <button className="primary" onClick={()=>move(0,set)}>Begin {set.toLowerCase()} mysteries <ArrowRight/></button>
    <div className="sources"><Source href="https://www.usccb.org/how-to-pray-the-rosary">USCCB · Prayer order</Source>
    <Source href="https://www.vatican.va/content/john-paul-ii/en/apost_letters/2002/documents/hf_jp-ii_apl_20021016_rosarium-virginis-mariae.html">John Paul II · §§18–25, 38</Source>
    <Source href="https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_en.html">Compendium · Appendix A</Source></div>
  </Sheet>
  if(!at)return <Sheet title="Rosary complete"><h3>{active.set} mysteries</h3><p>Take a moment in silence.</p>
    <button className="primary" onClick={()=>{show(true);update({rosary:null})}}><Check/>Finish</button></Sheet>
  const main=at.decade?mysteries[active.set][at.decade-1]:null
  const count=at.decade?10:3
  return <Sheet title={active.set+' mysteries'}>
    <div ref={top} className="bar"><button className="link" onClick={()=>show(true)}>All mysteries</button><small>Step {i+1} of {steps.length}</small></div>
    <progress value={i+1} max={steps.length} aria-label="Rosary progress"/>
    <div aria-live="polite">
      <span className="overline">{main?'Decade '+at.decade+' · '+main[0]:i<7?'Opening prayers':'Closing prayers'}</span>
      {main&&at.key==='meditation'?<><h3>Contemplate the mystery</h3>
        <p className="quote" lang={s.prayerLatin?'la':'en'}>{db.get(main[1])[s.prayerLatin?'vul':'drc']}</p>
        <Refs ids={[main[1]]}/><p>{main[2]}</p></>:
        <><h3>{prayers[at.key][0]}{at.bead?' · '+at.bead+' of '+count:''}</h3>
          {!!at.bead&&<div className="beads">{Array.from({length:count},(_,j)=>
            <button key={j} aria-current={j+1===at.bead} aria-label={'Bead '+(j+1)} className={j+1<=at.bead?'filled':''} onClick={()=>move(i-at.bead+j+1)}/>)}</div>}
          <p className="quote" style={{fontSize:Math.max(21,23*s.size)}} lang={s.prayerLatin?'la':'en'}>{prayers[at.key][s.prayerLatin?2:1]}</p></>}
    </div>
    {language}
    <div className="bar pin"><button disabled={!i} className="pill" onClick={()=>move(i-1)}><ChevronLeft/>Back</button>
      <button className="primary" onClick={()=>move(i+1)}>{i+1===steps.length?'Complete':'Next'} <ArrowRight/></button></div>
  </Sheet>
}
