import { useState, useLayoutEffect, useRef } from 'react'
import { Guidance, HowTo } from './RosaryGuide.jsx'
import { Cross, ArrowRight, ChevronLeft, Check } from 'lucide-react'
import { useApp, Sheet, Row, Toggle, Source, Choice, Refs } from './ui.jsx'
import { mysteries, prayers, suggested, sequence, rosaryGuide } from './prayers.js'
import { stepForPosition } from './rosaryModel.js'
import RosaryView from './RosaryView.jsx'

export function Rosary({resume=false}) {
  const {s,update,db}=useApp()
  const [list,show]=useState(!resume || !s.rosary)
  const [set,choose]=useState(s.rosary?.set||suggested())
  const [expanded,expand]=useState(false)
  const active=s.rosary, i=active?.step||0, steps=sequence(s.fatima)
  const at=steps[i],menu=list||!active
  const panel=useRef()
  useLayoutEffect(()=>{
    if(!panel.current)return
    panel.current.scrollTop=0
    panel.current.closest('.scroll').scrollTop=0
  },[i,list,expanded])
  function move(step,group=active?.set||set) {
    update({rosary:{set:group,step}})
    expand(false)
    show(false)
  }
  function jump(n){
    // Preserve a saved prayer when the user opens the Rosary to inspect its beads.
    if(menu&&active&&at&&i>0){
      setPreview(n);expand(false)
      return
    }
    move(stepForPosition(steps,n),menu?set:active.set)
  }
  const [preview,setPreview]=useState(null)
  const language=<Choice label="Prayer language" options={{en:'English',la:'Latin'}} value={s.prayerLatin?'la':'en'} change={v=>update({prayerLatin:v==='la'})}/>
  const main=at?.decade?mysteries[active.set][at.decade-1]:null
  const count=at?.decade?10:3
  const current=menu?(preview??(at&&active?.set===set?rosaryGuide(at,i)[0]:0)):at?rosaryGuide(at,i)[0]:0
  const title=menu?'Holy Rosary':at?active.set+' mysteries':'Rosary complete'
  return <Sheet title={title} wide>
    <div className={'chapel'+(expanded?' expanded':'')}>
      <RosaryView current={current} select={jump} expanded={expanded} expand={expand}/>
      <div className="prayer-panel" ref={panel} hidden={expanded}>
        {menu?<><span className="overline">Five decades · Suggested today · {suggested()}</span>
          <h3>{set} mysteries</h3>
          <p className="start">Start at the crucifix. Choose the mysteries and follow the gold ring for each prayer.</p>
          {active&&at&&<Row active icon={Cross} title={'Resume · '+active.set+' mysteries'} sub={'Step '+(i+1)+' of '+steps.length} onClick={()=>{choose(active.set);setPreview(null);show(false)}}/>}
          {preview!=null&&<button className="pill preview-bead" onClick={()=>{move(stepForPosition(steps,preview),set);setPreview(null)}}>
            Start here · {preview===0?'Crucifix':preview===60?'Center medal':'Bead '+preview}<ArrowRight/>
          </button>}
          <Choice label="Mysteries" options={Object.fromEntries(Object.keys(mysteries).map(k=>[k,k]))} value={set} change={k=>{setPreview(null);choose(k)}}/>
          {language}
          <Toggle checked={s.fatima} change={fatima=>{
            let step=steps.slice(0,i).filter(x=>fatima||x.key!=='fatima').length
            if(fatima&&at)step=sequence(true).findIndex(x=>x.key===at.key&&x.decade===at.decade&&x.bead===at.bead&&!(at.key==='cross'&&i>0&&x.bead===0))
            update({fatima,rosary:active?{...active,step:at?Math.max(0,step):sequence(fatima).length}:null})
          }}>Include the Fatima prayer after each decade</Toggle>
          <button className="primary begin" onClick={()=>{move(0,set);setPreview(null)}}>Begin {set.toLowerCase()} mysteries <ArrowRight/></button>
          <HowTo latin={s.prayerLatin}/>
          <h4>Jump to a decade</h4>
          {mysteries[set].map(([title,id],index)=><Row key={id} title={(index+1)+'. '+title} sub={db.get(id).ref} onClick={()=>{move(steps.findIndex(x=>x.decade===index+1),set);setPreview(null)}}/>)}
          <p className="small">On Sundays in Advent you may prefer Joyful, and in Lent, Sorrowful.</p>
          <div className="sources"><Source href="https://www.usccb.org/how-to-pray-the-rosary">USCCB · Prayer order</Source>
            <Source href="https://www.vatican.va/content/john-paul-ii/en/apost_letters/2002/documents/hf_jp-ii_apl_20021016_rosarium-virginis-mariae.html">John Paul II · §§18–25, 38</Source>
            <Source href="https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_en.html">Compendium · Appendix A</Source></div>
        </>:!at?<div className="finished">
          <Check/><h3>{active.set} mysteries</h3><p>Take a moment in silence.</p>
          <button className="primary" onClick={()=>{show(true);update({rosary:null})}}><Check/>Finish</button></div>:<>
          <div className="bar"><button className="link" onClick={()=>{setPreview(null);show(true)}}>All mysteries</button><small>Step {i+1} of {steps.length}</small></div>
          <progress value={i+1} max={steps.length} aria-label="Rosary progress"/>
          <div className="step" aria-live="polite">
            <span className="overline">{main?'Decade '+at.decade+' · '+main[0]:i<7?'Opening prayers':'Closing prayers'}</span>
            <h3>{at.key==='meditation'?'Contemplate the mystery':prayers[at.key][0]}{at.bead?' · '+at.bead+' of '+count:''}</h3>
            <Guidance key={i+'-'+s.prayerLatin} at={at} i={i} latin={s.prayerLatin}
              words={at.key==='meditation'?db.get(main[1])[s.prayerLatin?'vul':'drc']:prayers[at.key][s.prayerLatin?2:1]}/>
            {main&&at.key==='meditation'?<>
              <p className="quote" lang={s.prayerLatin?'la':'en'}>{db.get(main[1])[s.prayerLatin?'vul':'drc']}</p>
              <Refs ids={[main[1]]}/><p>{main[2]}</p></>:
              <>{!!at.bead&&<div className="beads">{Array.from({length:count},(_,j)=>
                <button key={j} aria-current={j+1===at.bead} aria-label={'Bead '+(j+1)} className={j+1<=at.bead?'filled':''} onClick={()=>move(i-at.bead+j+1)}/>)}</div>}
                <p className="quote" style={{fontSize:Math.max(21,23*s.size)}} lang={s.prayerLatin?'la':'en'}>{prayers[at.key][s.prayerLatin?2:1]}</p></>}
          </div>
          {language}
          <div className="bar pin"><button disabled={!i} className="pill" onClick={()=>move(i-1)}><ChevronLeft/>Back</button>
            <button className="primary" onClick={()=>move(i+1)}>{i+1===steps.length?'Complete':'Next'} <ArrowRight/></button></div>
        </>}
      </div>
    </div>
  </Sheet>
}
